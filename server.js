const http = require("node:http");
const fsSync = require("node:fs");
const fs = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");
const crypto = require("node:crypto");
const { execFile } = require("node:child_process");
const { promisify } = require("node:util");

const root = __dirname;
loadLocalEnv();
const isProduction = process.env.NODE_ENV === "production";
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || (isProduction ? "0.0.0.0" : "127.0.0.1");
const execFileAsync = promisify(execFile);
const dataDir = process.env.DATA_DIR || path.join(root, "data");
const tacCachePath = path.join(dataDir, "tac-cache.json");
const tacDbPath = path.join(root, "data", "tacdb.json");
const usersPath = path.join(dataDir, "users.json");
const sessionSecret = process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex");
const sessions = new Map();
const authAttempts = new Map();
const sessionCookieName = "rota_session";
const sessionTtlMs = Number(process.env.SESSION_TTL_HOURS || 8) * 60 * 60 * 1000;
const allowedStaticFiles = new Set(["/index.html", "/app.js", "/styles.css"]);
if (isProduction && !process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET obrigatorio em producao.");
}

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".json": "application/json; charset=utf-8"
};

function loadLocalEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!fsSync.existsSync(envPath)) return;
  const lines = fsSync.readFileSync(envPath, "utf8").split(/\r?\n/);
  lines.forEach(line => {
    const cleaned = line.trim();
    if (!cleaned || cleaned.startsWith("#") || !cleaned.includes("=")) return;
    const [key, ...valueParts] = cleaned.split("=");
    const value = valueParts.join("=").trim().replace(/^["']|["']$/g, "");
    if (key && !process.env[key]) process.env[key.trim()] = value;
  });
}

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (url.pathname === "/api/health") return json(res, { ok: true, service: "rota-telematica" });
    if (url.pathname === "/api/auth/me") return json(res, authUser(req));
    if (url.pathname === "/api/auth/login" && req.method === "POST") return login(req, res);
    if (url.pathname === "/api/auth/register" && req.method === "POST") return register(req, res);
    if (url.pathname === "/api/auth/logout" && req.method === "POST") return logout(req, res);
    if (url.pathname.startsWith("/api/") && !authUser(req).ok) return json(res, { ok: false, error: "Autenticacao necessaria." }, 401);
    if (url.pathname === "/api/rdap") return json(res, await rdapLookup(url.searchParams.get("ip")));
    if (url.pathname === "/api/phone") return json(res, await phoneLookup(url.searchParams.get("number")));
    if (url.pathname === "/api/imei") return json(res, await imeiLookup(url.searchParams.get("imei"), { forceApi: url.searchParams.get("forceApi") === "1" }));
    if (url.pathname === "/api/extract-pdf" && req.method === "POST") return json(res, await extractPdf(req));
    return serveStatic(url.pathname, res);
  } catch (error) {
    json(res, { ok: false, error: error.message }, error.status || 500);
  }
}).listen(port, host, () => {
  console.log(`Rota Telemática em http://127.0.0.1:${port}/`);
});

async function serveStatic(route, res) {
  if (route === "/" || route === "") route = "/index.html";
  const decoded = decodeURIComponent(route);
  if (!isAllowedStaticPath(decoded)) return text(res, "Forbidden", 403);
  const file = path.resolve(root, `.${decoded}`);
  const relative = path.relative(root, file);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return text(res, "Forbidden", 403);
  let data;
  try {
    data = await fs.readFile(file);
  } catch {
    return text(res, "Not found", 404);
  }
  res.writeHead(200, securityHeaders({ "content-type": mime[path.extname(file).toLowerCase()] || "application/octet-stream" }));
  res.end(data);
}

function isAllowedStaticPath(route) {
  const clean = route.split("?")[0];
  const parts = clean.split("/").filter(Boolean);
  if (parts.some(part => part.startsWith("."))) return false;
  if (parts[0] === "data" || parts[0] === "outputs") return false;
  if (parts[0] === "assets") return true;
  return allowedStaticFiles.has(clean);
}

function authUser(req) {
  const sessionId = readSignedCookie(req, sessionCookieName);
  if (!sessionId) return { ok: false };
  const session = sessions.get(sessionId);
  if (!session || session.expiresAt < Date.now()) {
    sessions.delete(sessionId);
    return { ok: false };
  }
  session.expiresAt = Date.now() + sessionTtlMs;
  return { ok: true, user: session.user };
}

async function login(req, res) {
  assertJsonRequest(req);
  const body = await readJsonBody(req, 16 * 1024);
  const email = normalizeEmail(body.email);
  throttleAuth(req, email || "invalid-login");
  const user = (await readUsers()).find(item => item.email === email);
  if (!user || !(await verifyPassword(String(body.password || ""), user.password))) {
    return json(res, { ok: false, error: "Email ou senha invalidos." }, 401);
  }
  return createSession(res, user);
}

async function register(req, res) {
  assertJsonRequest(req);
  const body = await readJsonBody(req, 32 * 1024);
  const email = normalizeEmail(body.email);
  throttleAuth(req, email || "invalid-register");
  if (!isGovBrEmail(email)) return json(res, { ok: false, error: "Use um email institucional que termine em gov.br." }, 400);
  const password = String(body.password || "");
  if (password.length < 10) return json(res, { ok: false, error: "A senha precisa ter pelo menos 10 caracteres." }, 400);
  const name = String(body.name || "").trim().slice(0, 120);
  if (!name) return json(res, { ok: false, error: "Informe o nome." }, 400);
  const users = await readUsers();
  if (users.some(item => item.email === email)) return json(res, { ok: false, error: "Ja existe usuario com este email." }, 409);
  const user = {
    id: crypto.randomUUID(),
    name,
    cpf: String(body.cpf || "").replace(/\D/g, "").slice(0, 11),
    birth: String(body.birth || "").slice(0, 10),
    email,
    password: await hashPassword(password),
    createdAt: new Date().toISOString()
  };
  users.push(user);
  await writeUsers(users);
  return createSession(res, user, 201);
}

function logout(req, res) {
  const sessionId = readSignedCookie(req, sessionCookieName);
  if (sessionId) sessions.delete(sessionId);
  res.writeHead(200, securityHeaders({ "content-type": "application/json; charset=utf-8", "set-cookie": clearSessionCookie() }));
  res.end(JSON.stringify({ ok: true }));
}

function createSession(res, user, status = 200) {
  const sessionId = crypto.randomBytes(32).toString("base64url");
  sessions.set(sessionId, { user: publicUser(user), expiresAt: Date.now() + sessionTtlMs });
  res.writeHead(status, securityHeaders({
    "content-type": "application/json; charset=utf-8",
    "set-cookie": signedCookie(sessionCookieName, sessionId, sessionTtlMs)
  }));
  res.end(JSON.stringify({ ok: true, user: publicUser(user) }));
}

async function extractPdf(req) {
  const body = await readRequestBody(req, 25 * 1024 * 1024);
  const file = parseMultipartFile(req.headers["content-type"] || "", body);
  if (!file?.length) return { ok: false, error: "Nenhum PDF recebido." };
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "rota-pdf-"));
  const pdfPath = path.join(dir, "resposta.pdf");
  await fs.writeFile(pdfPath, file);
  const python = process.env.PYTHON_PATH || process.env.PYTHON || "C:\\Users\\delga\\.cache\\codex-runtimes\\codex-primary-runtime\\dependencies\\python\\python.exe";
  const script = [
    "import sys",
    "from pypdf import PdfReader",
    "reader = PdfReader(sys.argv[1])",
    "print('\\n'.join(page.extract_text() or '' for page in reader.pages))"
  ].join("; ");
  try {
    const { stdout } = await execFileAsync(python, ["-c", script, pdfPath], {
      maxBuffer: 20 * 1024 * 1024,
      env: { ...process.env, PYTHONIOENCODING: "utf-8" }
    });
    return { ok: true, text: stdout.trim() };
  } catch (error) {
    return { ok: false, error: `Falha ao extrair PDF: ${error.message}` };
  } finally {
    fs.rm(dir, { recursive: true, force: true }).catch(() => {});
  }
}

async function readRequestBody(req, maxBytes) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) throw new Error("Arquivo maior que o limite permitido.");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

async function readJsonBody(req, maxBytes) {
  const raw = await readRequestBody(req, maxBytes);
  try {
    return JSON.parse(raw.toString("utf8") || "{}");
  } catch {
    throw new Error("JSON invalido.");
  }
}

function assertJsonRequest(req) {
  if (!String(req.headers["content-type"] || "").toLowerCase().includes("application/json")) {
    const error = new Error("Content-Type application/json obrigatorio.");
    error.status = 415;
    throw error;
  }
}

async function readUsers() {
  try {
    const data = await fs.readFile(usersPath, "utf8");
    const users = JSON.parse(data);
    return Array.isArray(users) ? users : [];
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function writeUsers(users) {
  await fs.mkdir(path.dirname(usersPath), { recursive: true });
  await fs.writeFile(usersPath, `${JSON.stringify(users, null, 2)}\n`, { mode: 0o600 });
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function isGovBrEmail(email) {
  const match = normalizeEmail(email).match(/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@([a-z0-9-]+(?:\.[a-z0-9-]+)+)$/);
  return Boolean(match && match[1].endsWith(".gov.br"));
}

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email };
}

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("base64url");
  const key = await scrypt(password, salt);
  return `scrypt:${salt}:${key}`;
}

async function verifyPassword(password, stored) {
  const [scheme, salt, expected] = String(stored || "").split(":");
  if (scheme !== "scrypt" || !salt || !expected) return false;
  const actual = await scrypt(password, salt);
  return timingSafeEqual(actual, expected);
}

function scrypt(password, salt) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, { N: 16384, r: 8, p: 1 }, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey.toString("base64url"));
    });
  });
}

function timingSafeEqual(left, right) {
  const a = Buffer.from(String(left));
  const b = Buffer.from(String(right));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function throttleAuth(req, key) {
  const now = Date.now();
  const ip = req.socket.remoteAddress || "unknown";
  const id = `${ip}:${key}`;
  const current = authAttempts.get(id) || { count: 0, firstAt: now };
  if (now - current.firstAt > 15 * 60 * 1000) {
    authAttempts.set(id, { count: 1, firstAt: now });
    return;
  }
  current.count += 1;
  authAttempts.set(id, current);
  if (current.count > 20) {
    const error = new Error("Muitas tentativas. Aguarde alguns minutos.");
    error.status = 429;
    throw error;
  }
}

function signedCookie(name, value, maxAgeMs) {
  const encoded = `${value}.${sign(value)}`;
  return `${name}=${encoded}; Max-Age=${Math.floor(maxAgeMs / 1000)}; Path=/; HttpOnly; SameSite=Strict${secureCookieSuffix()}`;
}

function clearSessionCookie() {
  return `${sessionCookieName}=; Max-Age=0; Path=/; HttpOnly; SameSite=Strict${secureCookieSuffix()}`;
}

function readSignedCookie(req, name) {
  const cookies = Object.fromEntries(String(req.headers.cookie || "").split(";").map(item => {
    const [key, ...value] = item.trim().split("=");
    return [key, value.join("=")];
  }).filter(([key]) => key));
  const raw = cookies[name];
  if (!raw) return "";
  const index = raw.lastIndexOf(".");
  if (index === -1) return "";
  const value = raw.slice(0, index);
  const signature = raw.slice(index + 1);
  return timingSafeEqual(signature, sign(value)) ? value : "";
}

function sign(value) {
  return crypto.createHmac("sha256", sessionSecret).update(value).digest("base64url");
}

function secureCookieSuffix() {
  return process.env.COOKIE_SECURE === "1" ? "; Secure" : "";
}

function parseMultipartFile(contentType, body) {
  const boundary = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i)?.[1] || contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i)?.[2];
  if (!boundary) return null;
  const raw = body.toString("latin1");
  const part = raw.split(`--${boundary}`).find(item => /filename=/i.test(item));
  if (!part) return null;
  const index = part.indexOf("\r\n\r\n");
  if (index === -1) return null;
  let payload = part.slice(index + 4);
  payload = payload.replace(/\r\n$/, "");
  return Buffer.from(payload, "latin1");
}

async function rdapLookup(value) {
  const ip = normalizeIp(value);
  if (!ip) return { ok: false, error: "IP inválido." };
  const endpoints = [`https://rdap.registro.br/ip/${encodeURIComponent(ip)}`, `https://rdap.org/ip/${encodeURIComponent(ip)}`];
  let lastError = "";
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        headers: { accept: "application/rdap+json, application/json" },
        signal: AbortSignal.timeout(Number(process.env.RDAP_TIMEOUT_MS || 6000))
      });
      if (!response.ok) {
        lastError = `HTTP ${response.status}`;
        continue;
      }
      const data = await response.json();
      return { ok: true, source: endpoint, rdap: summarizeRdap(data, endpoint), raw: data };
    } catch (error) {
      lastError = error.message;
    }
  }
  return { ok: false, error: lastError || "Consulta RDAP indisponível." };
}

async function phoneLookup(value) {
  const number = normalizeBrazilPhone(value);
  if (!number) return { ok: false, error: "Número brasileiro inválido. Use +55DDDnumero ou DDDnumero." };
  const configured = await configuredPhoneLookup(number);
  if (configured) return configured;
  const page = await fetch("https://consultanumero.abrtelecom.com.br/consultanumero/consulta/consultaSituacaoAtualCtg");
  const html = await page.text();
  const token = html.match(/name="csrfTokenCN" value="([^"]+)"/)?.[1];
  const action = html.match(/action="([^"]*executaConsultaSituacaoAtual[^"]*)"/)?.[1];
  const hasCaptcha = /g-recaptcha|recaptcha/i.test(html);
  if (!token || !action || hasCaptcha) {
    return {
      ok: false,
      normalized: number,
      automated: false,
      error: "A consulta pública da ABR Telecom exige reCAPTCHA. A automação completa requer API/credenciamento oficial.",
      officialUrl: "https://consultanumero.abrtelecom.com.br/consultanumero/consulta/consultaSituacaoAtualCtg"
    };
  }
  const postUrl = `https://consultanumero.abrtelecom.com.br${action.replace(/;jsessionid=[^"?]+/, "")}`;
  const response = await fetch(postUrl, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ csrfTokenCN: token, telefone: number.national }).toString()
  });
  const output = await response.text();
  return { ok: true, normalized: number, carrier: parseCarrier(output) || "Não identificado automaticamente." };
}

async function configuredPhoneLookup(number) {
  const template = process.env.PHONE_LOOKUP_URL || process.env.BR_PORTABILIDADE_URL;
  if (!template) return null;
  const url = template
    .replaceAll("{e164}", encodeURIComponent(number.e164))
    .replaceAll("{national}", encodeURIComponent(number.national))
    .replaceAll("{number}", encodeURIComponent(`55${number.national}`));
  const headers = {};
  if (process.env.PHONE_LOOKUP_TOKEN) headers.Authorization = `Bearer ${process.env.PHONE_LOOKUP_TOKEN}`;
  if (process.env.PHONE_LOOKUP_KEY) headers["x-api-key"] = process.env.PHONE_LOOKUP_KEY;
  const response = await fetch(url, { headers });
  const contentType = response.headers.get("content-type") || "";
  const body = contentType.includes("json") ? await response.json() : await response.text();
  const text = typeof body === "string" ? body : JSON.stringify(body);
  return {
    ok: response.ok,
    normalized: number,
    carrier: body.operadora || body.carrier || body.operator || parseCarrier(text) || "",
    raw: body,
    status: response.ok ? "Consulta feita via API configurada." : `API configurada retornou HTTP ${response.status}`,
    error: response.ok ? "" : `API configurada retornou HTTP ${response.status}`
  };
}

async function imeiLookup(value, options = {}) {
  const imei = String(value || "").replace(/\D/g, "");
  const normalized = normalizeImeiForLookup(imei);
  if (!normalized.ok) return normalized;
  const imeiForLookup = normalized.lookupCandidates[0];
  const tac = imei.slice(0, 8);
  const local = options.forceApi ? null : await tacLocalLookup(tac);
  if (local) {
    return {
      ok: true,
      imei,
      queriedImei: imeiForLookup,
      tac,
      brand: local.brand || "",
      model: local.model || "",
      source: local.source || "Base TAC local",
      confidence: local.confidence || "local",
      normalizedBy: normalized.normalizedBy,
      automated: true
    };
  }
  const imeiInfoKey = process.env.IMEI_INFO_API_KEY;
  const imeiInfoServiceId = process.env.IMEI_INFO_SERVICE_ID;
  const apiKey = process.env.IMEICHECK_API_KEY;
  const imeiCheckNetKey = process.env.IMEICHECK_NET_API_KEY;
  if (imeiCheckNetKey) {
    const response = await fetch("https://api.imeicheck.net/checks", {
      method: "POST",
      headers: { Authorization: `Bearer ${imeiCheckNetKey}`, "content-type": "application/json" },
      body: JSON.stringify({ value: { serviceId: Number(process.env.IMEICHECK_NET_SERVICE_ID || 1), deviceId: imeiForLookup } })
    });
    const data = await response.json().catch(async () => ({ raw: await response.text() }));
    const device = data.res?.data || data.data || data;
    const result = {
      ok: response.ok,
      imei,
      tac,
      brand: device.brandname || device.brand || "",
      model: device.marketingname || device.modelname || device.model || "",
      source: "IMEICheck.net",
      checkedAt: new Date().toISOString(),
      raw: data,
      error: response.ok ? "" : `IMEICheck.net retornou HTTP ${response.status}.`
    };
    if (result.ok && (result.brand || result.model)) await saveTacCache(tac, result);
    return result;
  }
  if (!apiKey) {
    if (imeiInfoKey && !imeiInfoServiceId) {
      return {
        ok: false,
        imei,
        tac,
        automated: false,
        error: "IMEI_INFO_API_KEY foi definida, mas falta IMEI_INFO_SERVICE_ID. No painel da IMEI.info, copie o Service ID do serviço de marca/modelo e reinicie o servidor.",
        officialUrl: "https://imei.info/api"
      };
    }
    if (imeiInfoKey && imeiInfoServiceId) {
      const endpoint = `https://dash.imei.info/api-sync/check/${encodeURIComponent(imeiInfoServiceId)}/?API_KEY=${encodeURIComponent(imeiInfoKey)}&imei=${encodeURIComponent(imeiForLookup)}`;
      const response = await fetch(endpoint, {
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout(Number(process.env.IMEI_INFO_TIMEOUT_MS || 20000))
      });
      const text = await response.text();
      let data;
      try { data = JSON.parse(text); } catch { data = { raw: text }; }
      const device = extractImeiDevice(data);
      const result = {
        ok: response.ok && !data.error && !data.detail && Boolean(device.brand || device.model),
        imei,
        queriedImei: imeiForLookup,
        tac,
        normalizedBy: normalized.normalizedBy,
        brand: device.brand || "",
        model: device.model || "",
        source: "IMEI.info API",
        checkedAt: new Date().toISOString(),
        raw: data,
        error: response.ok && !data.error && !data.detail
          ? (device.brand || device.model ? "" : "IMEI.info respondeu, mas nÃ£o trouxe marca/modelo nesse serviÃ§o. Confirme se IMEI_INFO_SERVICE_ID=0 para Basic IMEI Check.")
          : `IMEI.info retornou ${formatApiError(data) || `HTTP ${response.status}`}.`
      };
      if (result.ok && (result.brand || result.model)) await saveTacCache(tac, result);
      return result;
    }
    return {
      ok: false,
      imei,
      tac,
      automated: false,
      error: "IMEI.info/IMEICheck bloqueia consulta automatizada sem chave/API. Defina IMEI_INFO_API_KEY e IMEI_INFO_SERVICE_ID, ou IMEICHECK_NET_API_KEY, para consulta real de marca/modelo.",
      officialUrl: "https://www.imei.info/pt/"
    };
  }
  const endpoint = `https://alpha.imeicheck.com/api/modelBrandName?imei=${encodeURIComponent(imeiForLookup)}`;
  const response = await fetch(endpoint, { headers: { Authorization: `Bearer ${apiKey}`, accept: "application/json" } });
  const text = await response.text();
  let data;
  try { data = JSON.parse(text); } catch { data = { raw: text }; }
  const result = {
    ok: response.ok,
    imei,
    tac,
    brand: data.brand || data.Brand || data.manufacturer || "",
    model: data.model || data.Model || data.name || "",
    source: "alpha.imeicheck.com",
    checkedAt: new Date().toISOString(),
    raw: data,
    error: response.ok ? "" : `Consulta IMEI retornou HTTP ${response.status}.`
  };
  if (result.ok && (result.brand || result.model)) await saveTacCache(tac, result);
  return result;
}

function normalizeImeiForLookup(imei) {
  if (!/^\d{14,16}$/.test(imei)) {
    return {
      ok: false,
      imei,
      error: "IMEI inválido. Informe 14 dígitos sem verificador, 15 dígitos com verificador ou 16 dígitos para IMEISV."
    };
  }
  const base14 = imei.slice(0, 14);
  const calculated = `${base14}${calculateLuhnCheckDigit(base14)}`;
  if (imei.length === 14) {
    return {
      ok: true,
      imei,
      lookupCandidates: [calculated],
      normalizedBy: "Dígito verificador calculado automaticamente a partir dos 14 primeiros dígitos."
    };
  }
  if (imei.length === 16) {
    const first15 = imei.slice(0, 15);
    return {
      ok: true,
      imei,
      lookupCandidates: isValidLuhn(first15) ? [first15] : uniqueValues([calculated, first15]),
      normalizedBy: isValidLuhn(first15)
        ? "IMEISV de 16 dígitos recebido; consulta feita com os 15 primeiros dígitos."
        : "IMEISV de 16 dígitos recebido; verificador recalculado a partir dos 14 primeiros dígitos para consulta."
    };
  }
  if (isValidLuhn(imei)) {
    return { ok: true, imei, lookupCandidates: [imei], normalizedBy: "IMEI de 15 dígitos validado pelo algoritmo de Luhn." };
  }
  return {
    ok: true,
    imei,
    lookupCandidates: uniqueValues([calculated, imei]),
    normalizedBy: imei.endsWith("0")
      ? "IMEI de 15 dígitos com verificador inválido terminado em 0; verificador recalculado para consulta, preservando o valor original no caso."
      : "IMEI de 15 dígitos com verificador inválido; verificador recalculado para consulta, preservando o valor original no caso."
  };
}

function calculateLuhnCheckDigit(base) {
  const digits = String(base).split("").map(Number);
  let sum = 0;
  for (let i = digits.length - 1, double = true; i >= 0; i--, double = !double) {
    let n = digits[i];
    if (double) n = n * 2 > 9 ? n * 2 - 9 : n * 2;
    sum += n;
  }
  return (10 - (sum % 10)) % 10;
}

function uniqueValues(values) {
  return [...new Set(values.filter(Boolean))];
}

function extractImeiDevice(data) {
  const brand = findDeepValue(data, [
    "brand",
    "brandname",
    "manufacturer",
    "make",
    "vendor"
  ]);
  const model = findDeepValue(data, [
    "model",
    "modelname",
    "marketingname",
    "marketing_name",
    "device_name",
    "devicename",
    "commercial_name",
    "commercialname",
    "name"
  ]);
  return {
    brand: cleanDeviceValue(brand),
    model: cleanDeviceValue(model)
  };
}

function findDeepValue(input, wantedKeys, depth = 0, seen = new Set()) {
  if (!input || depth > 8) return "";
  if (typeof input === "string") return "";
  if (typeof input !== "object") return "";
  if (seen.has(input)) return "";
  seen.add(input);
  const normalizedWanted = new Set(wantedKeys.map(normalizeFieldName));
  if (Array.isArray(input)) {
    for (const item of input) {
      const value = findDeepValue(item, wantedKeys, depth + 1, seen);
      if (value) return value;
    }
    return "";
  }
  for (const [key, value] of Object.entries(input)) {
    if (normalizedWanted.has(normalizeFieldName(key)) && typeof value !== "object" && value !== null && String(value).trim()) {
      return String(value).trim();
    }
  }
  for (const value of Object.values(input)) {
    const found = findDeepValue(value, wantedKeys, depth + 1, seen);
    if (found) return found;
  }
  return "";
}

function normalizeFieldName(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function cleanDeviceValue(value) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  if (!text || /^(unknown|n\/a|null|undefined)$/i.test(text)) return "";
  return text.length > 120 ? text.slice(0, 120).trim() : text;
}

function formatApiError(data) {
  if (!data || typeof data !== "object") return "";
  const value = data.error || data.detail || data.message || data.status || data.raw;
  return typeof value === "object" ? JSON.stringify(value) : String(value || "").slice(0, 240);
}

async function tacLocalLookup(tac) {
  const [cache, db] = await Promise.all([readTacJson(tacCachePath), readTacJson(tacDbPath)]);
  return cache[tac] || db[tac] || null;
}

async function readTacJson(file) {
  try {
    const text = await fs.readFile(file, "utf8");
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      return Object.fromEntries(parsed.map(row => [String(row.tac || row.TAC || "").trim(), normalizeTacRecord(row)]).filter(([key]) => /^\d{8}$/.test(key)));
    }
    return Object.fromEntries(Object.entries(parsed).map(([key, value]) => [String(key).trim(), normalizeTacRecord(value)]).filter(([key]) => /^\d{8}$/.test(key)));
  } catch {
    return {};
  }
}

function normalizeTacRecord(row) {
  return {
    brand: row.brand || row.Brand || row.manufacturer || row.Manufacturer || row.make || "",
    model: row.model || row.Model || row.marketingName || row.marketing_name || row.name || row.device || "",
    source: row.source || row.Source || "Base TAC local",
    confidence: row.confidence || row.Confidence || "local",
    checkedAt: row.checkedAt || row.date || ""
  };
}

async function saveTacCache(tac, result) {
  try {
    await fs.mkdir(path.dirname(tacCachePath), { recursive: true });
    const cache = await readTacJson(tacCachePath);
    cache[tac] = {
      brand: result.brand || "",
      model: result.model || "",
      source: result.source || "API externa",
      confidence: "api",
      checkedAt: result.checkedAt || new Date().toISOString()
    };
    await fs.writeFile(tacCachePath, `${JSON.stringify(cache, null, 2)}\n`, "utf8");
  } catch {
    // O cache local é oportunístico; a consulta principal não deve falhar por isso.
  }
}

function normalizeIp(value) {
  const raw = String(value || "").trim();
  const bracketed = raw.match(/\[([0-9a-f:]+)\](?::\d{1,5})?/i)?.[1];
  if (bracketed && bracketed.includes(":")) return bracketed;
  const ipv4 = raw.match(/\b(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){3}\b/)?.[0];
  if (ipv4) return ipv4;
  const candidates = raw.match(/\b(?:[0-9a-f]{1,4}:){2,}[0-9a-f:]{1,}\b/gi) || [];
  return candidates
    .map(candidate => candidate.replace(/:\d{1,5}$/, ""))
    .find(isLikelyIpv6) || "";
}

function isLikelyIpv6(value) {
  const candidate = String(value || "");
  const colonCount = (candidate.match(/:/g) || []).length;
  return candidate.includes(":") && (candidate.includes("::") || colonCount >= 3);
}

function normalizeBrazilPhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  const national = digits.startsWith("55") ? digits.slice(2) : digits;
  if (!/^\d{10,11}$/.test(national)) return null;
  return { e164: `+55${national}`, national, ddd: national.slice(0, 2), subscriber: national.slice(2) };
}

function parseCarrier(html) {
  return html.match(/(?:Operadora|Prestadora)[^A-Za-z0-9]{1,20}([A-Za-zÀ-ÿ0-9 .-]{2,40})/i)?.[1]?.trim();
}

function summarizeRdap(data, sourceUrl) {
  const entities = data.entities || [];
  const emails = [...new Set(entities.flatMap(entityEmails))].join(", ");
  const providerEntity = entities.find(entity => entity.roles?.includes("registrant")) || entities[0];
  return {
    provider: providerEntity ? entityName(providerEntity) : data.name || data.handle || "Não informado",
    range: `${data.startAddress || ""} - ${data.endAddress || ""}`.trim() || data.handle || "Não informado",
    asn: data.nicbr_autnum || data.port43 || data.handle || "Não informado",
    country: data.country || "Não informado",
    contact: emails || "Não informado no RDAP",
    sourceUrl,
    rawName: data.name || "",
    handle: data.handle || ""
  };
}

function entityName(entity) {
  const rows = entity.vcardArray?.[1] || [];
  const fn = rows.find(row => row[0] === "fn")?.[3];
  const org = rows.find(row => row[0] === "org")?.[3];
  return org || fn || entity.handle || "Não informado";
}

function entityEmails(entity) {
  return (entity.vcardArray?.[1] || []).filter(row => row[0] === "email").map(row => row[3]).filter(Boolean);
}

function isValidLuhn(value) {
  const digits = String(value).split("").map(Number);
  let sum = 0;
  for (let i = digits.length - 1, double = false; i >= 0; i--, double = !double) {
    let n = digits[i];
    if (double) n = n * 2 > 9 ? n * 2 - 9 : n * 2;
    sum += n;
  }
  return sum % 10 === 0;
}

function json(res, payload, status = 200) {
  res.writeHead(status, securityHeaders({ "content-type": "application/json; charset=utf-8" }));
  res.end(JSON.stringify(payload));
}

function text(res, payload, status = 200) {
  res.writeHead(status, securityHeaders({ "content-type": "text/plain; charset=utf-8" }));
  res.end(payload);
}

function securityHeaders(extra = {}) {
  return {
    "x-content-type-options": "nosniff",
    "referrer-policy": "no-referrer",
    "cross-origin-opener-policy": "same-origin",
    "content-security-policy": [
      "default-src 'self'",
      "img-src 'self' data: https://cdn.simpleicons.org",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "connect-src 'self' https://rdap.registro.br https://rdap.org https://consultanumero.abrtelecom.com.br https://api.imeicheck.net https://dash.imei.info https://alpha.imeicheck.com",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'"
    ].join("; "),
    ...extra
  };
}
