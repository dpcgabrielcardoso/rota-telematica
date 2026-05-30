const app = document.querySelector("#app");

const phoneLogoUrl = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <circle cx="32" cy="32" r="30" fill="#16a34a"/>
  <path fill="#ffffff" d="M22.2 13.8c1.4-.5 2.9.2 3.5 1.5l4 8.9c.5 1.1.2 2.5-.8 3.3l-3.1 2.6c2.2 4.5 5.8 8.2 10.3 10.3l2.6-3.1c.8-1 2.2-1.3 3.3-.8l8.9 4c1.4.6 2 2.1 1.5 3.5l-2 6.1c-.4 1.2-1.5 1.9-2.7 1.9C28 52 12 36 12 16.4c0-1.2.8-2.3 1.9-2.7l8.3.1z"/>
</svg>`)}`

const platformData = {
  instagram: {
    label: "Instagram",
    icon: "IG",
    logoUrl: "https://cdn.simpleicons.org/instagram/E4405F",
    color: "#E4405F",
    prefix: "@",
    placeholder: "@usuario",
    className: "instagram",
    info: "Use o nome de usuário exatamente como aparece no perfil, preservando @, letras, pontos e sublinhados. Quando possível, registre URL do perfil e data/hora da coleta.",
    agency: "Meta Platforms, Inc. - Law Enforcement Online Request System",
    lawUrl: "https://www.facebook.com/records/login/",
    guidelinesUrl: "https://www.facebook.com/help/494561080557017",
    address: "Meta Platforms, Inc., 1 Meta Way, Menlo Park, CA 94025, EUA",
    steps: "Solicite preservação imediata, aguarde protocolo, em seguida submeta pedido de dados cadastrais com referência ao protocolo de preservação."
  },
  facebook: {
    label: "Facebook",
    icon: "f",
    logoUrl: "https://cdn.simpleicons.org/facebook/1877F2",
    color: "#1877F2",
    prefix: "id",
    placeholder: "1000... ou URL do perfil",
    className: "facebook",
    info: "Priorize o ID numérico do perfil/página. Se houver apenas URL, preserve a URL completa e capture data/hora do acesso.",
    agency: "Meta Platforms, Inc. - Law Enforcement Online Request System",
    lawUrl: "https://www.facebook.com/records/login/",
    guidelinesUrl: "https://www.facebook.com/help/494561080557017",
    address: "Meta Platforms, Inc., 1 Meta Way, Menlo Park, CA 94025, EUA",
    steps: "Preserve o perfil/página pelo sistema de law enforcement da Meta e use o protocolo para requisitar dados cadastrais e registros técnicos."
  },
  whatsapp: {
    label: "WhatsApp",
    icon: "WA",
    logoUrl: "https://cdn.simpleicons.org/whatsapp/25D366",
    color: "#25D366",
    prefix: "+55",
    placeholder: "+5599999999999",
    className: "whatsapp",
    info: "Informe o número em formato internacional E.164, sem espaços, parênteses ou hífens. Exemplo: +5585999999999.",
    agency: "WhatsApp LLC - Law Enforcement Online Request System",
    lawUrl: "https://www.whatsapp.com/records/login/",
    guidelinesUrl: "https://faq.whatsapp.com/444002211197967",
    address: "WhatsApp LLC, 1 Meta Way, Menlo Park, CA 94025, EUA",
    steps: "Faça acesso pelo e-mail funcional, solicite preservação com o número internacional, anote o protocolo recebido por e-mail e, depois, protocole a requisição cadastral com ofício assinado."
  },
  phone: {
    label: "Telefone",
    icon: "TEL",
    logoUrl: phoneLogoUrl,
    color: "#16a34a",
    prefix: "+55",
    placeholder: "+5599999999999",
    className: "phone",
    info: "Informe a linha no formato +55DDDnumero, sem separadores. O sistema prepara a checagem da operadora e minuta do ofício.",
    agency: "Operadora indicada pela consulta ABR Telecom",
    lawUrl: "https://consultanumero.abrtelecom.com.br/consultanumero/consulta/consultaSituacaoAtualCtg",
    guidelinesUrl: "https://portabilidade.abrtelecom.com.br/",
    address: "Diretório de atendimento jurídico da operadora vinculada à linha",
    steps: "Consultar operadora, requisitar dados cadastrais, histórico de titularidade e IMEIs vinculados à linha no período de interesse."
  },
  imei: {
    label: "IMEI",
    icon: "IMEI",
    logoUrl: "https://cdn.simpleicons.org/android/3DDC84",
    color: "#3DDC84",
    prefix: "imei",
    placeholder: "14, 15 ou 16 dígitos",
    className: "imei",
    info: "Registre o IMEI sem barras ou espaços. O sistema aceita 14 dígitos sem verificador, 15 dígitos comuns ou 16 dígitos de IMEISV e normaliza automaticamente para consulta.",
    agency: "Operadoras móveis com registros de uso do terminal",
    address: "Canais de atendimento jurídico das operadoras",
    steps: "Requisitar linhas que utilizaram o terminal no período de interesse, com dados cadastrais e registros técnicos."
  },
  gmail: {
    label: "Gmail",
    icon: "G",
    logoUrl: "https://cdn.simpleicons.org/gmail/EA4335",
    color: "#EA4335",
    prefix: "email",
    placeholder: "usuario@gmail.com",
    className: "gmail",
    info: "Use o endereço completo, conferindo pontos, aliases e domínio. Preserve prints e cabeçalhos de mensagens quando existirem.",
    agency: "Google LLC - Law Enforcement Request System",
    lawUrl: "https://lers.google.com/",
    guidelinesUrl: "https://support.google.com/transparencyreport/answer/7381738",
    address: "Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, EUA",
    steps: "Solicite preservação pelo portal legal da Google, depois protocole pedido de dados cadastrais e registros de acesso disponíveis."
  },
  icloud: {
    label: "iCloud",
    icon: "iC",
    logoUrl: "https://cdn.simpleicons.org/icloud/3693F3",
    color: "#3693F3",
    prefix: "email",
    placeholder: "usuario@icloud.com",
    className: "icloud",
    info: "Informe o Apple ID/endereço iCloud completo. Registre contexto de obtenção do dado e período investigado.",
    agency: "Apple Inc. - Law Enforcement Portal",
    lawUrl: "https://lep.apple.com/",
    guidelinesUrl: "https://www.apple.com/legal/transparency/",
    address: "Apple Inc., One Apple Park Way, Cupertino, CA 95014, EUA",
    steps: "Use o portal de law enforcement da Apple para preservação e pedido legal de dados de conta, conforme disponibilidade."
  },
  ip: {
    label: "IPv4 / IPv6",
    icon: "IP",
    logoUrl: "https://cdn.simpleicons.org/internetarchive/2563eb",
    color: "#2563eb",
    prefix: "ip",
    placeholder: "200.160.2.3:443 ou 2804:...:porta",
    className: "ip",
    info: "Informe IP e porta lógica quando disponível. A porta e o fuso horário são decisivos para individualização em CGNAT.",
    agency: "Provedor identificado por Whois/RDAP",
    lawUrl: "https://registro.br/tecnologia/ferramentas/whois/",
    guidelinesUrl: "https://rdap.registro.br/help",
    address: "Contato jurídico indicado em Registro.br/RDAP ou site oficial do provedor",
    steps: "Consultar Whois/RDAP, identificar ASN/provedor, localizar canal jurídico e requisitar dados cadastrais vinculados ao IP, porta e data/hora."
  }
};

const sampleCases = [
  {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "Em preservação",
    bo: "BO-2026-004812",
    owner: { name: "Ana Ribeiro", role: "Investigadora", badge: "58291", unit: "Delegacia de Crimes Cibernéticos" },
    platform: "instagram",
    identifier: "@perfil_alvo",
    protocols: { preservation: "META-PRES-2026-11820", data: "" },
    notes: "Caso demonstrativo criado para visualizar o painel.",
    extracted: {
      "ID da conta": "17841400000000000",
      "Criacao": "14/02/2024",
      "Email associado": "p***@gmail.com",
      "Telefone associado": "+5585*******22",
      "IPs relevantes": "189.40.10.21, 2804:14d:..."
    }
  },
  {
    id: crypto.randomUUID(),
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    status: "Resposta recebida",
    bo: "N/A",
    owner: { name: "Carlos Mota", role: "Escrivão", badge: "74021", unit: "Núcleo de Inteligência" },
    platform: "phone",
    identifier: "+5585999991234",
    protocols: { preservation: "", data: "OP-REQ-2026-092" },
    notes: "Resposta de operadora anexada em texto no protótipo.",
    extracted: {
      "Operadora": "Claro",
      "Titular": "Nome informado na resposta",
      "CPF/CNPJ": "***.***.***-**",
      "Endereco": "Rua informada pela operadora",
      "IMEIs vinculados": "356938035643809"
    }
  }
];

const state = {
  page: "entry",
  authTab: "login",
  authUser: null,
  authMessage: "",
  selectedCases: new Set(),
  activeCaseId: null,
  mindmapEdit: false,
  mindmapSelectedNode: "",
  builder: {
    step: 1,
    owner: {},
    institution: defaultInstitution(),
    bo: "",
    platform: "instagram",
    identifier: "",
    notes: ""
  }
};

function defaultInstitution() {
  return {
    logoUrl: "./assets/pcms-logo.png",
    logoName: "Logo padrão PC/MS",
    headerLines: [
      "ESTADO DE MATO GROSSO DO SUL",
      "SECRETARIA DE ESTADO DE JUSTIÇA E SEGURANÇA PÚBLICA",
      "DELEGACIA GERAL DE POLÍCIA CIVIL",
      "DEPARTAMENTO DE POLÍCIA DO INTERIOR",
      "DELEGACIA REGIONAL DE COXIM",
      "NÚCLEO REGIONAL DE INTELIGÊNCIA (NRI/COXIM)"
    ].join("\n")
  };
}

function loadCases() {
  const saved = localStorage.getItem("rota-cases");
  if (saved) return JSON.parse(saved);
  localStorage.setItem("rota-cases", JSON.stringify(sampleCases));
  return sampleCases;
}

function saveCases(cases) {
  localStorage.setItem("rota-cases", JSON.stringify(cases));
}

function cases() {
  return loadCases();
}

function parseIdentifiers(value) {
  return [...new Set(String(value || "")
    .split(/[\n;,]+/)
    .map(item => item.trim())
    .filter(Boolean))];
}

function caseIdentifiers(item) {
  const list = Array.isArray(item.identifiers) && item.identifiers.length ? item.identifiers : parseIdentifiers(item.identifier);
  return list.length ? list : [item.identifier].filter(Boolean);
}

function identifiersInline(item) {
  const list = caseIdentifiers(item);
  return list.length <= 1 ? (list[0] || "") : `${list[0]} + ${list.length - 1} identificador(es)`;
}

function identifiersForDisplay(item) {
  return caseIdentifiers(item).join(", ");
}

function identifiersForOffice(item) {
  return caseIdentifiers(item).map((value, index) => `${index + 1}. ${value}`).join("\n");
}

function icon(platform) {
  const data = platformData[platform];
  return `<span class="platform-icon ${data.className}"><img class="platform-logo" src="${data.logoUrl}" alt="${data.label}"></span>`;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(new Date(value));
}

function isoDate(value) {
  return new Date(value).toISOString().slice(0, 10);
}

function requestPeriodFor(item) {
  if (item?.requestPeriod?.start && item?.requestPeriod?.end) return item.requestPeriod;
  const end = new Date();
  const start = new Date(end);
  start.setFullYear(start.getFullYear() - 1);
  return { start: isoDate(start), end: isoDate(end) };
}

function formatLongDate(value) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(`${value}T12:00:00`));
}

function requestPeriodText(item) {
  const period = requestPeriodFor(item);
  return `de ${formatLongDate(period.start)} até ${formatLongDate(period.end)}`;
}

function setPage(page, caseId = null) {
  if (page !== "entry" && !state.authUser) {
    state.page = "entry";
    state.authMessage = "Entre com seu email institucional gov.br para acessar o painel.";
    render();
    return;
  }
  state.page = page;
  state.activeCaseId = caseId;
  render();
}

function render() {
  app.innerHTML = `<div class="app-shell">${pageContent()}</div>${modalHost()}`;
  bind();
}

function pageContent() {
  if (!state.authUser) return entryPage();
  if (state.page === "entry") return entryPage();
  return `${topbar()}<main class="main">${mainContent()}</main>`;
}

function topbar() {
  return `
    <header class="topbar">
      <div class="brand-lockup">
        <span class="mark"><img src="./assets/yeti-mascot.png" alt="Mascote Yeti Rota Telemática"></span>
        <div>
          <p class="brand-name">Rota Telemática</p>
          <p class="brand-tagline">Seu assistente em investigações digitais</p>
        </div>
      </div>
      <div class="actions">
        <button class="btn secondary" data-page="dashboard">⌂ Painel</button>
        <button class="btn" data-page="new-case">＋ Novo caso</button>
        <span class="muted">${escapeHtml(state.authUser?.email || "")}</span>
        <button class="btn ghost" data-action="logout">Sair</button>
      </div>
    </header>`;
}

function entryPage() {
  return `
    <section class="entry">
      <aside class="brand-panel">
        <div class="brand-lockup">
          <span class="mark"><img src="./assets/yeti-mascot.png" alt="Yeti com pegada digital"></span>
          <div>
            <p class="brand-name">Rota Telemática</p>
            <p class="brand-tagline">Seu assistente em investigações digitais</p>
          </div>
        </div>
        <div class="brand-copy">
          <h1>Rota Telemática</h1>
          <p>Congele dados, siga pegadas digitais e organize vínculos de investigação em uma trilha clara, auditável e pronta para relatório.</p>
        </div>
        <div class="brand-foot">
          <span class="frost-chip">❄ Preservação orientada</span>
          <span class="frost-chip">⌁ Vínculos por identificador</span>
          <span class="frost-chip">▣ Relatórios integrados</span>
        </div>
      </aside>
      <main class="auth-panel">
        <p class="auth-manifesto">“Atualmente, a investigação ou é tecnológica ou não é investigação.”</p>
        <div class="digital-footprints" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <section class="auth-card">
          <div class="tabs">
            ${["login", "register", "about"].map(tab => `<button class="tab ${state.authTab === tab ? "active" : ""}" data-auth="${tab}">${tabLabel(tab)}</button>`).join("")}
          </div>
          <div class="view ${state.authTab === "login" ? "active" : ""}">
            <h2>Entrar</h2>
            <p class="muted">Acesse o ambiente de análise e gestão de casos.</p>
            <form class="form-grid" data-form="login">
              <label>Email ou matrícula <input required value="demo@rota.local" autocomplete="username"></label>
              <label>Senha <input required type="password" value="demo" autocomplete="current-password"></label>
              <button class="btn full" type="submit">Entrar no painel</button>
            </form>
          </div>
          <div class="view ${state.authTab === "register" ? "active" : ""}">
            <h2>Registre-se</h2>
            <form class="form-grid two" data-form="register">
              <label>Nome <input required name="name"></label>
              <label>CPF <input required name="cpf" placeholder="000.000.000-00"></label>
              <label>Data de nascimento <input required type="date" name="birth"></label>
              <label>Email <input required type="email" name="email"></label>
              <label>Email de confirmação <input required type="email" name="email2"></label>
              <label>Senha <input required type="password" name="password"></label>
              <button class="btn full" type="submit">Criar acesso</button>
            </form>
          </div>
          <div class="view ${state.authTab === "about" ? "active" : ""}">
            <h2>Sobre</h2>
            <p class="about-copy">Ferramenta criada por policiais para policiais, pensada para estruturar pedidos de preservação, requisições cadastrais, análise de respostas e visualização de vínculos em investigações digitais.</p>
            <p class="about-copy">O protótipo organiza a trilha do identificador inicial até os novos dados revelados, mantendo foco em procedimento, documentação e clareza operacional.</p>
          </div>
        </section>
      </main>
    </section>`;
}

function tabLabel(tab) {
  return { login: "Login", register: "Registre-se", about: "Sobre" }[tab];
}

function mainContent() {
  if (state.page === "new-case") return newCasePage();
  if (state.page === "workbench") return workbenchPage();
  if (state.page === "report") return reportPage();
  if (state.page === "mindmap") return mindmapPage();
  return dashboardPage();
}

function dashboardPage() {
  const list = cases();
  const selected = list.filter(item => state.selectedCases.has(item.id));
  const platforms = new Set(list.map(item => item.platform)).size;
  return `
    <section class="toolbar">
      <div>
        <h2>Casos abertos</h2>
        <p class="muted">Selecione um ou mais casos para relatório conjunto ou mapa mental integrado.</p>
      </div>
      <div class="actions">
        <button class="btn secondary" data-action="select-all">Selecionar todos</button>
        <button class="btn secondary" data-action="clear-selection" ${selected.length ? "" : "disabled"}>Limpar seleção</button>
        <button class="btn secondary" data-action="joint-report" ${selected.length ? "" : "disabled"}>▤ Relatório conjunto</button>
        <button class="btn secondary" data-action="joint-map" ${selected.length ? "" : "disabled"}>⌘ Mapa conjunto</button>
        <button class="btn danger" data-action="delete-selected" ${selected.length ? "" : "disabled"}>Excluir selecionados</button>
        <button class="btn" data-page="new-case">＋ Abrir novo caso</button>
      </div>
    </section>
    <section class="stats">
      <div class="stat"><b>${list.length}</b><span class="muted">casos cadastrados</span></div>
      <div class="stat"><b>${selected.length}</b><span class="muted">selecionados</span></div>
      <div class="stat"><b>${platforms}</b><span class="muted">plataformas envolvidas</span></div>
      <div class="stat"><b>${list.filter(c => c.status === "Resposta recebida").length}</b><span class="muted">com resposta juntada</span></div>
    </section>
    ${list.length ? `<section class="case-grid">${list.map(caseCard).join("")}</section>` : `<section class="empty"><h3>Nenhum caso aberto</h3><p class="muted">Crie o primeiro caso para iniciar a trilha digital.</p></section>`}`;
}

function caseCard(item) {
  const data = platformData[item.platform];
  return `
    <article class="case-card ${state.selectedCases.has(item.id) ? "selected" : ""}">
      <div class="case-head">
        <label><input type="checkbox" data-select="${item.id}" ${state.selectedCases.has(item.id) ? "checked" : ""}> Selecionar</label>
        <span class="pill">${icon(item.platform)} ${escapeHtml(data.label)}</span>
      </div>
      <div>
        <h3 class="case-title">${escapeHtml(identifiersInline(item))}</h3>
        <div class="meta">
          <span>Criação: ${formatDate(item.createdAt)}</span>
          <span>BO/RO: ${escapeHtml(item.bo || "N/A")}</span>
          <span>Identificador(es): ${escapeHtml(identifiersForDisplay(item))}</span>
          <span>Status: ${escapeHtml(item.status)}</span>
        </div>
      </div>
      <div class="actions">
        <button class="btn secondary" data-open="${item.id}">Abrir</button>
        <button class="btn secondary" data-report="${item.id}">Relatório</button>
        <button class="btn secondary" data-map="${item.id}">Mapa mental</button>
        <button class="btn danger" data-delete="${item.id}">Excluir</button>
      </div>
    </article>`;
}

function newCasePage() {
  const p = platformData[state.builder.platform];
  return `
    <section class="case-builder">
      <aside class="side-panel">
        <h2>Novo caso</h2>
        <p class="muted">Preencha por etapa para manter a trilha consistente.</p>
        <div class="step-list">
          <div class="step ${state.builder.step === 1 ? "active" : ""}"><span class="step-num">1</span>Responsável</div>
          <div class="step ${state.builder.step === 2 ? "active" : ""}"><span class="step-num">2</span>Identificador</div>
          <div class="step ${state.builder.step === 3 ? "active" : ""}"><span class="step-num">3</span>Confirmação</div>
        </div>
      </aside>
      <section class="content-panel">
        ${state.builder.step === 1 ? ownerStep() : ""}
        ${state.builder.step === 2 ? platformStep(p) : ""}
        ${state.builder.step === 3 ? confirmStep(p) : ""}
      </section>
    </section>`;
}

function ownerStep() {
  const owner = state.builder.owner;
  const institution = state.builder.institution || defaultInstitution();
  return `
    <h2>Dados do policial responsável</h2>
    <form class="form-grid two" data-form="owner">
      <label>Nome <input required name="name" value="${escapeHtml(owner.name || "")}"></label>
      <label>Cargo <input required name="role" value="${escapeHtml(owner.role || "")}"></label>
      <label>Matrícula <input required name="badge" value="${escapeHtml(owner.badge || "")}"></label>
      <label>Unidade <input required name="unit" value="${escapeHtml(owner.unit || "")}"></label>
      <label>Número de referência do registro de ocorrência <input name="bo" placeholder="N/A" value="${escapeHtml(state.builder.bo || "")}"></label>
      <section class="institution-box">
        <div>
          <h3>Cabeçalho institucional</h3>
          <p class="muted">Esses dados serão usados no cabeçalho dos ofícios em Word e PDF.</p>
        </div>
        <div class="institution-layout">
          <div class="institution-logo-preview">
            <img src="${escapeHtml(institution.logoUrl || "./assets/pcms-logo.png")}" alt="Logo institucional">
            <span>${escapeHtml(institution.logoName || "Logo padrão PC/MS")}</span>
          </div>
          <div class="institution-fields">
            <label>Linhas do cabeçalho <textarea name="headerLines" rows="6">${escapeHtml(institution.headerLines || defaultInstitution().headerLines)}</textarea></label>
            <label>Logo da instituição <input type="file" name="logoFile" accept="image/png,image/jpeg"></label>
            <small class="muted">Se não escolher arquivo, será usada a logo padrão da Polícia Civil/MS.</small>
          </div>
        </div>
      </section>
      <button class="btn" type="submit">Avançar</button>
    </form>`;
}

function platformStep(p) {
  return `
    <h2>Plataforma de interesse</h2>
    <div class="platform-options">
      ${Object.entries(platformData).map(([key, item]) => `
        <button class="platform-card ${state.builder.platform === key ? "active" : ""}" data-platform="${key}">
          <span class="platform-top">${icon(key)} <span class="info-button" title="${escapeHtml(item.info)}">i</span></span>
          <strong>${escapeHtml(item.label)}</strong>
          <span class="muted">${escapeHtml(item.prefix)}</span>
        </button>`).join("")}
    </div>
    <div class="hint" style="margin-top:14px">${escapeHtml(p.info)}</div>
    <form class="form-grid" data-form="identifier" style="margin-top:16px">
      <label>Identificador(es) correto(s)
        <textarea required name="identifier" rows="4" placeholder="${escapeHtml(p.placeholder)}&#10;Um identificador por linha, ou separados por ponto e vírgula.">${escapeHtml(state.builder.identifier || "")}</textarea>
      </label>
      <small class="muted">O primeiro será usado como identificador principal do caso; todos entram no ofício, relatório e mapa mental.</small>
      <label>Observações iniciais <textarea name="notes" placeholder="Contexto do achado, período investigado, links, prints ou origem da informação.">${escapeHtml(state.builder.notes || "")}</textarea></label>
      <div class="actions">
        <button class="btn secondary" type="button" data-builder-back>Voltar</button>
        <button class="btn" type="submit">Avançar</button>
      </div>
    </form>`;
}

function confirmStep(p) {
  return `
    <h2>Confirmar criação</h2>
    <div class="task">
      <h3>${icon(state.builder.platform)} ${escapeHtml(p.label)}: ${escapeHtml(parseIdentifiers(state.builder.identifier)[0] || state.builder.identifier)}</h3>
      <p>Identificador(es): ${escapeHtml(parseIdentifiers(state.builder.identifier).join(", "))}</p>
      <p>Responsável: ${escapeHtml(state.builder.owner.name)}, ${escapeHtml(state.builder.owner.role)}, matrícula ${escapeHtml(state.builder.owner.badge)}, unidade ${escapeHtml(state.builder.owner.unit)}.</p>
      <p>BO/RO de referência: ${escapeHtml(state.builder.bo || "N/A")}</p>
    </div>
    <div class="hint">Ao clicar em Analisar, o caso será criado e a janela de busca digital será aberta com o fluxo recomendado para ${escapeHtml(p.label)}.</div>
    <div class="actions" style="margin-top:16px">
      <button class="btn secondary" data-builder-back>Voltar</button>
      <button class="btn" data-action="create-case">Analisar</button>
    </div>`;
}

function workbenchPage() {
  const item = currentCases()[0];
  if (!item) return dashboardPage();
  const p = platformData[item.platform];
  return `
    <section class="workbench">
      <aside class="side-panel">
        <span class="pill">${icon(item.platform)} ${escapeHtml(p.label)}</span>
        <h2>${escapeHtml(identifiersInline(item))}</h2>
        ${caseIdentifiers(item).length > 1 ? `<p class="muted">${escapeHtml(identifiersForDisplay(item))}</p>` : ""}
        <div class="meta">
          <span>Criado em ${formatDate(item.createdAt)}</span>
          <span>BO/RO: ${escapeHtml(item.bo)}</span>
          <span>Status: ${escapeHtml(item.status)}</span>
        </div>
        <div class="actions" style="margin-top:16px">
          <button class="btn secondary" data-report="${item.id}">Relatório</button>
          <button class="btn secondary" data-map="${item.id}">Mapa mental</button>
          <button class="btn" data-docx="${item.id}">Baixar ofício Word</button>
        </div>
      </aside>
      <section class="content-panel">
        <h2>Busca digital assistida</h2>
        <div class="workflow">${workflowTasks(item, p)}</div>
      </section>
    </section>`;
}

function workflowTasks(item, p) {
  if (["instagram", "facebook", "whatsapp", "gmail", "icloud"].includes(item.platform)) {
    const metaTutorial = ["instagram", "facebook", "whatsapp"].includes(item.platform);
    return `
      <article class="task">
        <h3>1. Preservação de dados</h3>
        <p>Direcione a solicitação para <b>${p.agency}</b>. ${p.steps}</p>
        <div class="link-row">
          <a class="btn secondary" href="${p.lawUrl}" target="_blank" rel="noreferrer">Abrir portal oficial</a>
          <a class="btn ghost" href="${p.guidelinesUrl}" target="_blank" rel="noreferrer">Ver orientações oficiais</a>
          ${metaTutorial ? `<button class="btn ghost" data-meta-tutorial="preservation" data-case="${item.id}">Tutorial</button>` : ""}
        </div>
        <div class="hint">Passo simples: abra o portal, escolha preservação de conta/registros, informe o identificador abaixo, descreva o BO/RO e salve o protocolo retornado. A preservação não substitui a requisição dos dados; ela congela o que estiver disponível enquanto o ofício é preparado.</div>
        <ol>
          <li>Informe identificador(es): <b>${escapeHtml(identifiersForDisplay(item))}</b>.</li>
          <li>Informe BO/RO: <b>${item.bo}</b>.</li>
          <li>Descreva a urgência, o período de interesse e a necessidade de congelamento dos registros.</li>
        </ol>
        ${protocolInput(item, "preservation", "Protocolo de preservação recebido")}
      </article>
      <article class="task">
        <h3>2. Ofício de dados cadastrais</h3>
        <p>Endereçamento sugerido: ${p.address}. Recomenda-se assinatura digital e submissão pela plataforma de law enforcement.</p>
        <div class="link-row">
          ${metaTutorial ? `<button class="btn ghost" data-meta-tutorial="records" data-case="${item.id}">Tutorial</button>` : ""}
          <button class="btn secondary" data-copy-office="${item.id}">Gerar minuta do ofício</button>
          <button class="btn" data-docx="${item.id}">Baixar ofício Word (.docx)</button>
        </div>
        <p class="muted">Baixe o ofício em Word, confira os dados, assine digitalmente e submeta pelo portal oficial.</p>
        <div class="office-preview">${escapeHtml(buildOfficeDraft(item)).slice(0, 520)}...</div>
        ${protocolInput(item, "data", "Protocolo do pedido cadastral")}
      </article>
      ${responseTask(item, "Junte os arquivos HTML/TXT recebidos da plataforma. A leitura roda localmente no navegador e extrai campos como Internal Ticket Number, Target, Account Identifier, Account Type, Name, Vanity Name, emails registrados, data de registro, IP de registro, telefones e IPs de acesso.")}
    `;
  }
  if (item.platform === "phone" || item.platform === "imei") {
    const isImei = item.platform === "imei";
    return `
      <article class="task">
        <h3>1. ${isImei ? "Consulta de IMEI" : "Consulta de operadora"}</h3>
        <p>${isImei ? "O app valida o IMEI e tenta consultar marca/modelo por API configurada. IMEI.info/IMEICheck exige chave para automação legítima." : "O app normaliza o telefone brasileiro nos formatos +55DDDnumero e DDDnumero e tenta consulta automatizada. A consulta pública da ABR Telecom usa reCAPTCHA; automação completa exige API/credenciamento oficial."}</p>
        <div class="link-row">
          ${isImei ? `<button class="btn secondary" data-imei-lookup="${item.id}">Consultar IMEI automaticamente</button><a class="btn ghost" href="https://www.imei.info/pt/" target="_blank" rel="noreferrer">Abrir IMEI.info</a><button class="btn ghost" data-sinesp-tutorial="${item.id}">Tutorial SINESP+ por telefone</button>` : `<button class="btn secondary" data-phone-lookup="${item.id}">Consultar telefone automaticamente</button><a class="btn ghost" href="${platformData.phone.lawUrl}" target="_blank" rel="noreferrer">Abrir ABR Telecom</a><button class="btn ghost" data-sinesp-tutorial="${item.id}">Tutorial SINESP+ IMEI</button><button class="btn secondary" data-save-carrier="${item.id}">Salvar operadora informada</button>`}
        </div>
        <div class="result-list">
          ${isImei ? `<div class="result-item"><b>IMEI informado</b>${item.imeiLookup?.imei || item.identifier}</div><div class="result-item"><b>IMEI consultado</b>${item.imeiLookup?.queriedImei || item.imeiLookup?.imei || "Ainda não consultado"}</div><div class="result-item"><b>TAC</b>${item.imeiLookup?.tac || "Ainda não consultado"}</div><div class="result-item"><b>Marca</b>${item.imeiLookup?.brand || "Ainda não consultado"}</div><div class="result-item"><b>Modelo</b>${item.imeiLookup?.model || "Ainda não consultado"}</div><div class="result-item"><b>Status</b>${item.imeiLookup?.error || item.imeiLookup?.normalizedBy || item.imeiLookup?.status || "Aguardando consulta"}</div>` : `<div class="result-item"><b>Número normalizado</b>${item.phoneLookup?.normalized?.e164 || "Ainda não consultado"}</div><div class="result-item"><b>Operadora</b>${item.carrier || "Aguardando consulta"}</div><div class="result-item"><b>Status</b>${item.phoneLookup?.error || item.phoneLookup?.status || "Aguardando consulta"}</div>`}
          <div class="result-item"><b>Diretório de envio</b>Canal jurídico da operadora identificada</div>
        </div>
        ${isImei ? `
          <div class="manual-imei-box">
            <b>Preenchimento manual após IMEI.info/IMEICheck</b>
            <p class="muted">Se a API não estiver configurada ou não retornar dados, consulte o IMEI no site e preencha abaixo.</p>
            <div class="hint">Para automatizar, obtenha uma chave em IMEI.info/API ou IMEICheck.net e configure no servidor local: IMEI_INFO_API_KEY + IMEI_INFO_SERVICE_ID, ou IMEICHECK_NET_API_KEY.</div>
            <div class="period-grid">
              <label>Marca <input data-imei-brand="${item.id}" value="${escapeHtml(item.imeiLookup?.brand || "")}" placeholder="Ex.: Samsung, Apple, Motorola"></label>
              <label>Modelo <input data-imei-model="${item.id}" value="${escapeHtml(item.imeiLookup?.model || "")}" placeholder="Ex.: Galaxy A15, iPhone 13"></label>
            </div>
            <button class="btn secondary" data-save-imei-manual="${item.id}">Salvar marca/modelo</button>
          </div>` : `
          <label style="margin-top:12px">Resultado da ABR Telecom <input data-carrier="${item.id}" value="${item.carrier || ""}" placeholder="Ex.: Vivo, Claro, TIM, Algar, Sercomtel"></label>
          <div class="manual-imei-box">
            <b>IMEI identificado manualmente</b>
            <p class="muted">Após SINESP+, IMEI.info/IMEICheck ou resposta da operadora, registre aqui o IMEI e a qualificação do aparelho.</p>
            <div class="period-grid">
              <label>IMEI <input data-manual-imei="${item.id}" value="${escapeHtml(item.imeiLookup?.imei || item.extracted?.["IMEI"] || "")}" placeholder="14, 15 ou 16 dígitos"></label>
              <label>Marca <input data-imei-brand="${item.id}" value="${escapeHtml(item.imeiLookup?.brand || item.extracted?.["Marca"] || "")}" placeholder="Ex.: Samsung, Apple, Motorola"></label>
              <label>Modelo <input data-imei-model="${item.id}" value="${escapeHtml(item.imeiLookup?.model || item.extracted?.["Modelo"] || "")}" placeholder="Ex.: Galaxy A15, iPhone 13"></label>
            </div>
            <button class="btn secondary" data-save-imei-manual="${item.id}">Salvar IMEI/marca/modelo</button>
          </div>`}
      </article>
      ${isImei ? `
      <article class="task">
        <h3>2. Quando o ponto de partida for o telefone</h3>
        <p>Se o usuário ainda não tiver o IMEI e possuir apenas a linha telefônica, use o SINESP+ quando houver acesso institucional autorizado ou elabore ofício à operadora solicitando os IMEIs vinculados à linha no período investigado.</p>
        <div class="link-row">
          <a class="btn secondary" href="https://mais.sinesp.gov.br/" target="_blank" rel="noreferrer">Abrir SINESP+</a>
          <button class="btn ghost" data-sinesp-tutorial="${item.id}">Tutorial SINESP+ por telefone</button>
        </div>
      </article>` : ""}
      ${isImei ? "" : `
      <article class="task">
        <h3>2. Consulta complementar de IMEI via SINESP+</h3>
        <p>Quando houver acesso institucional autorizado ao SINESP+, o usuário pode tentar descobrir IMEI a partir do número de telefone. Não foi identificada API pública para automação dessa consulta; por isso, a Rota apresenta o roteiro e mantém o ofício à operadora como caminho formal.</p>
        <div class="link-row">
          <a class="btn secondary" href="https://mais.sinesp.gov.br/" target="_blank" rel="noreferrer">Abrir SINESP+</a>
          <button class="btn ghost" data-sinesp-tutorial="${item.id}">Tutorial SINESP+ IMEI</button>
        </div>
        <div class="hint">Use o telefone normalizado ${item.phoneLookup?.normalized?.e164 || item.identifier}. Caso o SINESP+ não retorne IMEI, prossiga com a requisição à operadora indicando o período investigado.</div>
      </article>`}
      <article class="task">
        <h3>3. Ofício à operadora</h3>
        <p>Solicite dados cadastrais, qualificação, endereço, histórico de titularidade e IMEIs vinculados à linha ou linhas vinculadas ao terminal no período investigado.</p>
        ${periodInput(item)}
        <button class="btn secondary" data-copy-office="${item.id}">Gerar minuta do ofício</button>
        <button class="btn" data-docx="${item.id}">Baixar ofício Word (.docx)</button>
        <p class="muted">Baixe o ofício em Word, confira os dados, assine digitalmente e encaminhe pelo canal jurídico oficial.</p>
        ${protocolInput(item, "data", "Protocolo da operadora")}
      </article>
      ${responseTask(item, "Junte a resposta da operadora em PDF, planilha ou texto. Cole abaixo o conteúdo relevante para simular a extração assistida.", isImei ? 4 : 4)}
    `;
  }
  return `
    <article class="task">
      <h3>1. Whois/RDAP</h3>
      <p>Consulte Whois/RDAP usando apenas o endereço IPv4 ou IPv6 limpo. Data, horário e porta lógica continuam no ofício, mas não entram como parâmetro da pesquisa.</p>
      <div class="link-row">
        <button class="btn secondary" data-rdap="${item.id}">Consultar RDAP automaticamente</button>
        <a class="btn ghost" href="${p.lawUrl}" target="_blank" rel="noreferrer">Abrir Whois Registro.br</a>
      </div>
      <div class="result-list">
        <div class="result-item"><b>Provedor/RDAP</b>${item.rdap?.provider || "Ainda não consultado"}</div>
        <div class="result-item"><b>Bloco</b>${item.rdap?.range || "Ainda não consultado"}</div>
        <div class="result-item"><b>ASN</b>${item.rdap?.asn || "Ainda não consultado"}</div>
        <div class="result-item"><b>Contato</b>${item.rdap?.contact || "Ainda não consultado"}</div>
        <div class="result-item"><b>Campo crítico</b>Data/hora completa, fuso horário e porta lógica.</div>
      </div>
    </article>
    <article class="task">
      <h3>2. Ofício ao provedor</h3>
      <p>Requisite identificação cadastral do usuário conectado ao IP/porta no instante investigado, preservando logs correlatos.</p>
      <button class="btn secondary" data-copy-office="${item.id}">Gerar minuta do ofício</button>
      <button class="btn" data-docx="${item.id}">Baixar ofício Word (.docx)</button>
      <p class="muted">Baixe o ofício em Word, confira os dados, assine digitalmente e encaminhe ao provedor.</p>
      ${protocolInput(item, "data", "Protocolo do provedor")}
    </article>
    ${responseTask(item, "Junte a resposta do provedor e confira se a data/hora e porta lógica foram usadas na correlação.")}
  `;
}

function protocolInput(item, key, label) {
  return `<label style="margin-top:12px">${escapeHtml(label)}<input data-protocol="${escapeHtml(key)}" data-case="${escapeHtml(item.id)}" value="${escapeHtml(item.protocols?.[key] || "")}" placeholder="Informe o protocolo recebido"></label>`;
}

function periodInput(item) {
  const period = requestPeriodFor(item);
  return `
    <fieldset class="period-box">
      <legend>Período da requisição</legend>
      <p class="muted">Padrão: 1 ano até a data de elaboração. Ajuste se a investigação exigir outro intervalo.</p>
      <div class="period-grid">
        <label>Data inicial <input type="date" data-period-start="${escapeHtml(item.id)}" value="${escapeHtml(period.start)}"></label>
        <label>Data final <input type="date" data-period-end="${escapeHtml(item.id)}" value="${escapeHtml(period.end)}"></label>
      </div>
    </fieldset>`;
}

function responseTask(item, helper, number = 3) {
  return `
    <article class="task">
      <h3>${number}. Juntada e leitura assistida</h3>
      <div class="upload-zone">
        <p>${helper}</p>
        <input type="file" data-file-response="${item.id}" multiple accept=".html,.htm,.txt,.csv,.json,.xml,.pdf">
        <small class="muted">Arquivos HTML/TXT/CSV/JSON/XML são lidos localmente. PDFs textuais podem ser enviados ao backend local para extração automática.</small>
        <textarea data-response="${escapeHtml(item.id)}" placeholder="Cole aqui o conteúdo da resposta para análise...">${escapeHtml(item.responseText || "")}</textarea>
        <button class="btn" data-analyze="${item.id}">Analisar resposta</button>
      </div>
      ${renderExtracted(item)}
    </article>`;
}

function renderExtracted(item) {
  if (!item.extracted) return "";
  const consolidated = `<div class="result-list">${Object.entries(item.extracted).map(([key, value]) => `<div class="result-item"><b>${escapeHtml(fieldDisplayName(key))}</b>${escapeHtml(value)}</div>`).join("")}</div>`;
  const history = item.analyses?.length ? `
    <details class="analysis-history">
      <summary>Histórico de análises preservadas (${item.analyses.length})</summary>
      ${item.analyses.map((analysis, index) => `
        <div class="analysis-card">
          <b>Análise ${index + 1} - ${escapeHtml(formatDate(analysis.createdAt))}</b>
          <div class="result-list compact">${Object.entries(analysis.fields || {}).map(([key, value]) => `<div class="result-item"><b>${escapeHtml(fieldDisplayName(key))}</b>${escapeHtml(value)}</div>`).join("")}</div>
        </div>`).join("")}
    </details>` : "";
  return consolidated + history;
}

function fieldDisplayName(key) {
  const labels = {
    "Ticket Number": "Ticket Number (Número do Ticket)",
    "Target": "Target (Alvo)",
    "Account Identifier": "Account Identifier (Identificador da Conta)",
    "Account Type": "Account Type (Tipo de Conta)",
    "Generated": "Generated (Gerado em)",
    "Date Range": "Date Range (Período dos Dados)",
    "Name First": "Name First (Primeiro Nome)",
    "Vanity Name": "Vanity Name (Nome de Usuário)",
    "Registered Email Addresses": "Registered Email Addresses (Emails Registrados)",
    "Registration Date": "Registration Date (Data de Criação)",
    "Registration Ip": "Registration Ip (IP de Registro)",
    "Account Still Active": "Account Still Active (Conta Ainda Ativa)",
    "Phone Numbers": "Phone Numbers (Telefones)",
    "Date Of Birth": "Date Of Birth (Data de Nascimento)",
    "Profile Uri": "Profile Uri (URI do Perfil)",
    "IP Address": "IP Address (Último IP de Acesso)",
    "Operadora": "Operadora",
    "Telefone": "Telefone",
    "Cliente": "Cliente",
    "CPF": "CPF",
    "Endereço": "Endereço",
    "Modalidade": "Modalidade",
    "Situação": "Situação",
    "Resultado": "Resultado",
    "IMEIs pesquisados": "IMEIs pesquisados",
    "IMEI": "IMEI",
    "TAC": "TAC",
    "Marca": "Marca",
    "Modelo": "Modelo",
    "Marca/Modelo": "Marca/Modelo",
    "IMEI consultado": "IMEI consultado",
    "Normalização IMEI": "Normalização IMEI"
  };
  return labels[key] || key;
}

function reportPage() {
  const items = currentCases();
  return `
    <section class="toolbar">
      <div>
        <h2>Relatório da trilha digital</h2>
        <p class="muted">${items.length} caso(s) consolidados por identificadores únicos.</p>
      </div>
      <div class="actions">
        <button class="btn secondary" data-page="dashboard">Voltar</button>
        <button class="btn" data-print-report>Imprimir / PDF</button>
      </div>
    </section>
    <article class="report">${escapeHtml(buildReport(items))}</article>`;
}

function mindmapPage() {
  const items = currentCases();
  return `
    <section class="toolbar">
      <div>
        <h2>Mapa mental de vínculos</h2>
        <p class="muted">Visualização horizontal no estilo i2, consolidando apenas identificadores únicos fortes entre os casos selecionados.</p>
      </div>
      <div class="actions">
        <button class="btn secondary" data-page="dashboard">Voltar</button>
        <button class="btn secondary" data-toggle-mindmap-edit>${state.mindmapEdit ? "Visualizar mapa" : "Editar mapa mental"}</button>
        <button class="btn" data-print>Imprimir / PDF</button>
      </div>
    </section>
    <div class="mindmap-wrap">${buildMindmap(items)}</div>
    ${state.mindmapEdit ? mindmapEditor(items) : ""}`;
}

function currentCases() {
  const list = cases();
  if (state.activeCaseId === "selected") return list.filter(item => state.selectedCases.has(item.id));
  if (state.activeCaseId) return list.filter(item => item.id === state.activeCaseId);
  return list.filter(item => state.selectedCases.has(item.id));
}

function buildReport(items) {
  if (!items.length) return "Nenhum caso selecionado.";
  return items.map((item, index) => {
    const p = platformData[item.platform];
    const extracted = reportExtractedFields(item);
    return `CASO ${index + 1} - ${p.label}
Data de criação: ${formatDate(item.createdAt)}
BO/RO de referência: ${item.bo || "N/A"}
Responsável: ${item.owner.name} - ${item.owner.role} - matrícula ${item.owner.badge} - ${item.owner.unit}
Identificador principal usado primeiro na trilha digital: ${item.identifier}
Identificadores vinculados ao caso: ${identifiersForDisplay(item)}
Status: ${item.status}

Procedimento recomendado/realizado:
${p.steps}
Endereçamento de referência: ${p.address}
Protocolo de preservação: ${item.protocols?.preservation || "pendente"}
Protocolo de requisição cadastral: ${item.protocols?.data || "pendente"}

Campos relevantes apontados pela IA:
${extracted}

Observações:
${item.notes || "Sem observações adicionais."}`;
  }).join("\n\n---\n\n");
}

function reportExtractedFields(item) {
  const consolidated = item.extracted ? Object.entries(item.extracted).map(([k, v]) => `- ${k}: ${v}`).join("\n") : "- Sem resposta analisada até o momento.";
  if (!item.analyses?.length) return consolidated;
  const history = item.analyses.map((analysis, index) => {
    const fields = Object.entries(analysis.fields || {}).map(([k, v]) => `  - ${k}: ${v}`).join("\n");
    return `Análise ${index + 1} (${formatDate(analysis.createdAt)}):\n${fields}`;
  }).join("\n");
  return `${consolidated}\n\nHistórico de análises preservadas:\n${history}`;
}

function buildMindmap(items) {
  if (!items.length) return "Nenhum caso selecionado.";
  const nodes = [];
  const links = [];
  const custom = loadMindmapCustom();
  const dataNodes = new Map();
  const linkedPairs = new Set();
  const caseGap = 580;
  const centerY = 340;
  const width = Math.max(1180, 520 + (Math.max(items.length, 1) - 1) * caseGap);
  let height = 820;
  items.forEach((item, itemIndex) => {
    const centerX = 260 + itemIndex * caseGap;
    const centerId = `case-${itemIndex}`;
    const centerLabel = mapCenterLabel(item);
    nodes.push({ id: centerId, x: centerX, y: centerY, label: centerLabel, type: item.platform, width: 170, height: 86, logoUrl: platformData[item.platform].logoUrl, center: true, centerX });
    const entries = collectIdentifiers(item);
    let detailIndex = 0;
    entries.forEach((entry, entryIndex) => {
      const key = mindmapIdentifierKey(entry, item.id, entryIndex);
      const isIdentifier = isCorrelatableIdentifier(entry.kind) && !/^N\/A$/i.test(String(entry.value || "").trim());
      let dataNode = dataNodes.get(key);
      if (!dataNode) {
        const detailColumn = detailIndex % 2 === 0 ? -145 : 145;
        const detailRow = Math.floor(detailIndex / 2);
        const pos = isIdentifier
          ? { x: centerX, y: 125 }
          : { x: centerX + detailColumn, y: 555 + detailRow * 105 };
        if (!isIdentifier) detailIndex += 1;
        const nodeId = `data-${dataNodes.size}`;
        const labelText = `${entry.label}\n${entry.value}`;
        const box = estimateMindmapBox(entry.label, entry.value);
        dataNode = {
          id: nodeId,
          x: pos.x,
          y: pos.y,
          label: labelText,
          type: "data",
          width: box.width,
          height: box.height,
          dataIcon: dataIconFor(entry.label),
          dataIconColor: dataIconColorFor(entry.label),
          actionKind: entry.kind,
          actionValue: entry.value,
          sourceCaseId: item.id,
          occurrences: [],
          centerXs: [],
          identifier: isIdentifier
        };
        dataNodes.set(key, dataNode);
        nodes.push(dataNode);
      }
      dataNode.occurrences.push(item.id);
      dataNode.centerXs.push(centerX);
      if (dataNode.occurrences.length > 1) dataNode.shared = true;
      const pairKey = `${centerId}->${dataNode.id}`;
      if (!linkedPairs.has(pairKey)) {
        linkedPairs.add(pairKey);
        links.push([centerId, dataNode.id]);
      }
    });
  });
  const identifierNodes = nodes.filter(node => node.identifier);
  identifierNodes
    .sort((a, b) => average(a.centerXs) - average(b.centerXs))
    .forEach((node, index, list) => {
      const preferred = average(node.centerXs);
      const lane = index % 2;
      const previous = list[index - 2];
      const minX = previous ? previous.x + 245 : 150;
      node.x = Math.max(preferred, minX);
      node.y = lane === 0 ? 105 : 205;
    });
  applyMindmapCustom(nodes, links, custom);
  height = Math.max(height, ...nodes.map(node => node.y + (node.height || 90) / 2 + 120));
  const finalWidth = Math.max(width, ...nodes.map(node => node.x + (node.width || 190) / 2 + 80));
  const nodeById = Object.fromEntries(nodes.map(n => [n.id, n]));
  lastMindmapModel = { nodes: nodes.map(node => ({ ...node })), links: links.map(link => [...link]) };
  return `<svg class="mindmap" style="height:${height}px;min-width:${finalWidth}px" viewBox="0 0 ${finalWidth} ${height}" role="img" aria-label="Mapa mental dos vínculos">
    <defs>
      <filter id="shadow"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-opacity="0.16"/></filter>
    </defs>
    ${links.map(([a, b]) => {
      const from = nodeById[a], to = nodeById[b];
      if (!from || !to) return "";
      return `<line x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}" stroke="#6f7377" stroke-width="1.5" stroke-opacity="0.72"/>`;
    }).join("")}
    ${nodes.map(n => {
      const fill = n.center ? "#ffffff" : "#ffffff";
      const stroke = n.customColor || (n.center ? (platformData[n.type]?.color || "#f2a541") : (n.dataIconColor || "#f2a541"));
      const text = "#111827";
      const nodeWidth = n.width || 172;
      const nodeHeight = n.height || 58;
      const actionAttrs = `${n.actionKind ? `data-mind-kind="${escapeHtml(n.actionKind)}" data-mind-value="${escapeHtml(n.actionValue)}" data-source-case="${escapeHtml(n.sourceCaseId)}"` : ""} data-mind-node="${escapeHtml(n.id)}" style="cursor:pointer"`;
      return `<g filter="url(#shadow)" ${actionAttrs}>
        ${n.center ? centerNodeSvg(n, stroke) : dataNodeSvg(n, nodeWidth, nodeHeight, fill, stroke)}
        ${n.center ? svgTextLines(n.label, n.x, n.y + 72, text, 190, 4) : svgTextLines(n.label, n.x, n.y + 8, text, nodeWidth, Math.max(3, Math.floor((nodeHeight - 16) / 15)))}
      </g>`;
    }).join("")}
  </svg>`;
}

function estimateMindmapBox(label, value) {
  const text = `${label}\n${value || ""}`;
  const longest = Math.max(...String(text).split(/\n/).map(line => line.length), 0);
  const width = Math.min(360, Math.max(190, longest * 7.2 + 38));
  const charsPerLine = Math.max(18, Math.floor((width - 32) / 6.4));
  const lines = wrapMindmapLines(text, charsPerLine, 8);
  const height = Math.min(138, Math.max(70, 28 + lines.length * 15));
  return { width, height };
}

function applyMindmapCustom(nodes, links, custom) {
  const customNodes = custom.nodes || {};
  nodes.forEach(node => {
    const edit = customNodes[node.id];
    if (!edit) return;
    if (edit.label) node.label = edit.label;
    if (edit.color) {
      node.dataIconColor = edit.color;
      node.customColor = edit.color;
    }
    if (edit.icon) node.dataIcon = edit.icon;
    if (edit.width) node.width = clamp(Number(edit.width), 120, 520);
    if (edit.height) node.height = clamp(Number(edit.height), 56, 240);
    if (edit.x !== undefined && edit.x !== "") node.x = Number(edit.x);
    if (edit.y !== undefined && edit.y !== "") node.y = Number(edit.y);
  });
  (custom.links || []).forEach(link => {
    if (link.from && link.to && !links.some(([from, to]) => from === link.from && to === link.to)) {
      links.push([link.from, link.to]);
    }
  });
}

function mindmapEditor(items) {
  buildMindmap(items);
  const model = lastMindmapModel || { nodes: [], links: [] };
  const custom = loadMindmapCustom();
  const selectedNode = state.mindmapSelectedNode && model.nodes.some(node => node.id === state.mindmapSelectedNode)
    ? state.mindmapSelectedNode
    : model.nodes[0]?.id || "";
  state.mindmapSelectedNode = selectedNode;
  const options = model.nodes.map(node => `<option value="${escapeHtml(node.id)}" ${node.id === selectedNode ? "selected" : ""}>${escapeHtml(node.label.replace(/\n/g, " - ").slice(0, 80))}</option>`).join("");
  return `
    <section class="mindmap-editor">
      <div>
        <h3>Editor rápido do mapa mental</h3>
        <p class="muted">Clique em um marcador no mapa ou selecione abaixo. Ajuste texto, cor, ícone, tamanho e posição. Para criar vínculo manual, selecione origem e destino.</p>
      </div>
      <div class="editor-grid">
        <label>Marcador
          <select data-editor-node>${options}</select>
        </label>
        <label>Texto
          <textarea data-editor-label rows="3" placeholder="Texto do marcador"></textarea>
        </label>
        <label>Cor
          <input type="color" data-editor-color value="#f2a541">
        </label>
        <label>Ícone curto
          <input data-editor-icon maxlength="5" placeholder="TEL, IP, PF...">
        </label>
        <label>Largura
          <input type="number" data-editor-width min="120" max="520" step="10" placeholder="190">
        </label>
        <label>Altura
          <input type="number" data-editor-height min="56" max="240" step="10" placeholder="80">
        </label>
        <label>Posição X
          <input type="number" data-editor-x min="0" step="20" placeholder="260">
        </label>
        <label>Posição Y
          <input type="number" data-editor-y min="0" step="20" placeholder="340">
        </label>
      </div>
      <div class="actions editor-actions">
        <button class="btn secondary" data-nudge-node="-40,0">←</button>
        <button class="btn secondary" data-nudge-node="0,-40">↑</button>
        <button class="btn secondary" data-nudge-node="0,40">↓</button>
        <button class="btn secondary" data-nudge-node="40,0">→</button>
        <button class="btn" data-save-node-edit>Salvar marcador</button>
        <button class="btn secondary" data-reset-node-edit>Limpar customizações</button>
      </div>
      <div class="editor-grid editor-links">
        <label>Origem
          <select data-link-from>${options}</select>
        </label>
        <label>Destino
          <select data-link-to>${options}</select>
        </label>
        <button class="btn secondary" data-add-custom-link>Criar vínculo</button>
      </div>
      ${Object.keys(custom.nodes || {}).length || (custom.links || []).length ? `<p class="muted">Há customizações salvas para este conjunto de casos.</p>` : ""}
    </section>`;
}

let lastMindmapModel = null;

function mindmapCustomKey() {
  const ids = currentCases().map(item => item.id).sort().join("-");
  return `rota-mindmap-custom:${ids || "empty"}`;
}

function loadMindmapCustom() {
  try {
    return JSON.parse(localStorage.getItem(mindmapCustomKey()) || "{\"nodes\":{},\"links\":[]}");
  } catch {
    return { nodes: {}, links: [] };
  }
}

function saveMindmapCustom(custom) {
  localStorage.setItem(mindmapCustomKey(), JSON.stringify(custom));
}

function clamp(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

function wrapMindmapLines(label, charsPerLine = 34, maxLines = 4) {
  const lines = [];
  String(label).split("\n").map(line => line.trim()).filter(Boolean).forEach(raw => {
    if (raw.length <= charsPerLine) {
      lines.push(raw);
      return;
    }
    const words = raw.split(/\s+/);
    let current = "";
    words.forEach(word => {
      if ((current + " " + word).trim().length > charsPerLine && current) {
        lines.push(current);
        current = word;
      } else {
        current = (current + " " + word).trim();
      }
    });
    if (current) lines.push(current);
  });
  return lines.slice(0, maxLines).map(line => line.length > charsPerLine + 6 ? `${line.slice(0, charsPerLine + 3)}...` : line);
}

function average(values) {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}

function dataNodeSvg(n, nodeWidth, nodeHeight, fill, stroke) {
  const left = n.x - nodeWidth / 2;
  const top = n.y - nodeHeight / 2;
  const iconColor = n.dataIconColor || "#f2a541";
  const sharedBadge = n.shared ? `<circle cx="${left + nodeWidth - 16}" cy="${top + 16}" r="11" fill="#0f172a"/><text x="${left + nodeWidth - 16}" y="${top + 20}" fill="#ffffff" font-size="10" font-weight="900" text-anchor="middle">${n.occurrences.length}</text>` : "";
  return `
    <rect x="${left}" y="${top}" width="${nodeWidth}" height="${nodeHeight}" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="1.7"/>
    <circle cx="${left + 22}" cy="${top + 18}" r="13" fill="${iconColor}"/>
    <text x="${left + 22}" y="${top + 22}" fill="#ffffff" font-size="${String(n.dataIcon || "").length > 2 ? 8 : 10}" font-weight="900" text-anchor="middle">${escapeHtml(n.dataIcon || "D")}</text>
    ${sharedBadge}`;
}

function centerNodeSvg(n, stroke) {
  const icon = String(n.dataIcon || "").trim();
  const color = n.customColor || stroke;
  if (icon) {
    return `<rect x="${n.x - 44}" y="${n.y - 44}" width="88" height="88" rx="12" fill="#ffffff" stroke="${color}" stroke-width="2.5"/>
      <circle cx="${n.x}" cy="${n.y}" r="31" fill="${color}"/>
      <text x="${n.x}" y="${n.y + 7}" fill="#ffffff" font-size="${icon.length > 3 ? 14 : 18}" font-weight="900" text-anchor="middle">${escapeHtml(icon)}</text>`;
  }
  return `<rect x="${n.x - 44}" y="${n.y - 44}" width="88" height="88" rx="12" fill="#ffffff" stroke="${color}" stroke-width="2.5"/><image href="${n.logoUrl}" x="${n.x - 34}" y="${n.y - 34}" width="68" height="68"/>`;
}

function mindmapIdentifierKey(entry, caseId, entryIndex) {
  const raw = String(entry.value || "").trim();
  if (!raw || /^N\/A$/i.test(raw)) return `case:${caseId}:${entryIndex}`;
  if (!isCorrelatableIdentifier(entry.kind)) return `case:${caseId}:${entryIndex}:${normalizeIdentifier(raw)}`;
  const parsed = parseMindValue(entry.kind, raw).value || raw;
  const normalized = normalizeIdentifierByKind(entry.kind, parsed);
  return normalized ? `${entry.kind}:${normalized}` : `case:${caseId}:${entryIndex}:${normalizeIdentifier(raw)}`;
}

function isCorrelatableIdentifier(kind) {
  return ["person", "name", "username", "socialAccount", "document", "email", "phone", "imei"].includes(kind);
}

function normalizeIdentifierByKind(kind, value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  if (kind === "phone") {
    const phone = raw.match(/\+?\d[\d\s().-]{8,}\d/)?.[0] || raw;
    return phone.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "");
  }
  if (kind === "imei") return (raw.match(/\b\d{14,16}\b/)?.[0] || raw).replace(/\D/g, "");
  if (kind === "email") return raw.toLowerCase();
  if (kind === "document") return raw.replace(/\D/g, "");
  if (kind === "person") {
    const cpf = raw.match(/\d{3}\.?\d{3}\.?\d{3}-?\d{2}/)?.[0];
    return cpf ? cpf.replace(/\D/g, "") : normalizeIdentifier(raw);
  }
  if (kind === "name" || kind === "username" || kind === "socialAccount") return normalizeIdentifier(raw);
  return "";
}

function dataIconFor(label) {
  const key = label.toLowerCase();
  if (key.includes("cliente")) return "PF";
  if (key.includes("cpf")) return "CPF";
  if (key.includes("endereço")) return "END";
  if (key.includes("situação")) return "RES";
  if (key.includes("endereço") || key.includes("endereco")) return "END";
  if (key.includes("modalidade")) return "MOD";
  if (key.includes("situação") || key.includes("situacao") || key.includes("resultado")) return "RES";
  if (key.includes("email")) return "@";
  if (key.includes("imei")) return "IMEI";
  if (key.includes("phone") || key.includes("telefone")) return "TEL";
  if (key.includes("ip")) return "IP";
  if (key.includes("date") || key.includes("data")) return "DT";
  if (key.includes("birth")) return "DOB";
  if (key.includes("uri") || key.includes("url")) return "URL";
  if (key.includes("ticket")) return "TK";
  if (key.includes("account") || key.includes("conta") || key.includes("id")) return "ID";
  if (key.includes("cliente")) return "NM";
  if (key.includes("name") || key.includes("nome")) return "NM";
  return "D";
}

function dataIconColorFor(label) {
  const key = label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (key.includes("telefone") || key.includes("phone")) return "#16a34a";
  if (key.includes("email")) return "#ea4335";
  if (key.includes("ip")) return "#2563eb";
  if (key.includes("cpf")) return "#7c3aed";
  if (key.includes("endereco")) return "#0f766e";
  if (key.includes("data de nascimento") || key.includes("birth")) return "#db2777";
  if (key.includes("data") || key.includes("date")) return "#f59e0b";
  if (key.includes("name") || key.includes("nome") || key.includes("cliente")) return "#111827";
  if (key.includes("modalidade")) return "#0891b2";
  if (key.includes("situacao") || key.includes("resultado")) return "#dc2626";
  if (key.includes("imei")) return "#3DDC84";
  return "#f2a541";
}

function collectIdentifiers(item) {
  const source = item.extracted || {};
  if (item.platform === "phone" || item.platform === "imei") {
    const person = formatPersonIdentifier(source["Cliente"], source["CPF"] || source["CPF/CNPJ"]);
    const primaryEntries = caseIdentifiers(item).map((value, index) => ({
      label: item.platform === "imei" ? (index === 0 ? "IMEI PESQUISADO" : `IMEI PESQUISADO ${index + 1}`) : (index === 0 ? "TELEFONE" : `TELEFONE ${index + 1}`),
      kind: item.platform,
      value
    }));
    const entries = [
      ...primaryEntries,
      { label: "CLIENTE", kind: "person", value: person },
      { label: "ENDEREÇO", kind: "address", value: source["Endereço"] || source["Endereco"] },
      { label: "MODALIDADE", kind: "carrierData", value: source["Modalidade"] },
      { label: "SITUAÇÃO", kind: "carrierData", value: source["Situação"] || source["Situacao"] },
      { label: "RESULTADO", kind: "carrierData", value: source["Resultado"] },
      { label: "IMEI", kind: "imei", value: source["IMEI"] || source["IMEIs pesquisados"] || source["IMEIs vinculados"] },
      { label: "MARCA/MODELO", kind: "deviceData", value: formatDeviceIdentifier(source["Marca"], source["Modelo"]) }
    ];
    return entries.filter(entry => entry.value && !/não localizado|revisar/i.test(entry.value));
  }
  const informedIdentifiers = caseIdentifiers(item).map((value, index) => ({
    label: index === 0 ? "IDENTIFICADOR INFORMADO" : `IDENTIFICADOR INFORMADO ${index + 1}`,
    kind: item.platform === "ip" ? "lastIp" : item.platform === "whatsapp" ? "phone" : item.platform === "gmail" || item.platform === "icloud" ? "email" : "socialAccount",
    value
  }));
  const entries = [
    ...informedIdentifiers,
    { label: "NAME FIRST", kind: "name", value: source["Name First"] },
    { label: "ACCOUNT IDENTIFIER", kind: "socialAccount", value: source["Account Identifier"] },
    { label: "VANITY NAME", kind: "username", value: source["Vanity Name"] },
    { label: "EMAIL", kind: "email", value: source["Registered Email Addresses"] === "N/A" ? "N/A" : source["Registered Email Addresses"] },
    { label: "TELEFONE", kind: "phone", value: source["Phone Numbers"] },
    { label: "DATA DE CRIAÇÃO\nIP DE REGISTRO", kind: "registration", value: [source["Registration Date"], source["Registration Ip"]].filter(Boolean).join("\n") },
    { label: "DATA DE NASCIMENTO", kind: "birth", value: source["Date Of Birth"] },
    { label: "IP ADDRESS (ÚLTIMO IP) + TIMESTAMP", kind: "lastIp", value: source["IP Address"] }
  ];
  return entries.filter(entry => entry.value && !/não localizado|no responsive|revisar/i.test(entry.value));
}

function formatPersonIdentifier(name, cpf) {
  const cleanName = String(name || "").trim();
  const cleanCpf = onlyDigits(cpf).length === 11 ? formatCpf(cpf) : "";
  if (cleanName && cleanCpf) return `${cleanName} (${cleanCpf})`;
  return cleanName || cleanCpf || "";
}

function formatDeviceIdentifier(brand, model) {
  const cleanBrand = String(brand || "").trim();
  const cleanModel = String(model || "").trim();
  if (cleanBrand && cleanModel) return `${cleanBrand} / ${cleanModel}`;
  return cleanBrand || cleanModel || "";
}

function mapCenterLabel(item) {
  const source = item.extracted || {};
  const platform = platformData[item.platform].label.toUpperCase();
  const list = caseIdentifiers(item);
  const suffix = list.length > 1 ? `\n+ ${list.length - 1} identificador(es)` : "";
  if (item.platform === "phone" || item.platform === "imei" || item.platform === "ip") return `${platform}\n${list[0] || item.identifier}${suffix}`;
  const vanity = source["Vanity Name"] || list[0] || item.identifier;
  return `${platform}\n@${String(vanity).replace(/^@/, "")}`;
}

function splitIdentifierValues(value) {
  return String(value || "")
    .split(/[,;]\s*|\n+/)
    .map(item => item.replace(/\([^)]*\)/g, "").trim())
    .filter(Boolean)
    .slice(0, 10);
}

function normalizeIdentifier(value) {
  return String(value || "").toLowerCase().replace(/\s+/g, "").replace(/[()[\]]/g, "");
}

function openIdentifierTrail(kind, value, sourceCaseId) {
  const source = cases().find(c => c.id === sourceCaseId);
  const parsed = parseMindValue(kind, value);
  const platform = platformFromIdentifier(kind, parsed.value);
  if (!platform) {
    showModal(`
      <h3>Identificador sem consulta automática</h3>
      <p>Este vínculo foi preservado para cruzamento no mapa e relatório, mas ainda não possui uma rotina automática própria: <b>${escapeHtml(value)}</b>.</p>
      <div class="actions" style="margin-top:14px"><button class="btn secondary" data-close-modal>Fechar</button></div>`);
    document.querySelector("[data-close-modal]").addEventListener("click", closeModal);
    return;
  }
  const item = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "Trilha derivada",
    bo: source?.bo || "N/A",
    owner: source?.owner || { name: "N/A", role: "N/A", badge: "N/A", unit: "N/A" },
    institution: source?.institution || defaultInstitution(),
    platform,
    identifier: parsed.value,
    notes: `Trilha derivada do caso ${source?.identifier || "original"}. ${parsed.note || ""}`.trim(),
    protocols: { preservation: "", data: "" },
    derivedFrom: sourceCaseId
  };
  saveCases([item, ...cases()]);
  setPage("workbench", item.id);
  setTimeout(() => {
    if (platform === "ip") runRdapLookup(item.id);
    if (platform === "phone") runPhoneLookup(item.id);
    if (platform === "imei") runImeiLookup(item.id);
  }, 100);
}

function platformFromIdentifier(kind, value) {
  if (kind === "phone") return "phone";
  if (kind === "lastIp" || kind === "registration") return "ip";
  if (kind === "imei") return "imei";
  if (kind === "email") return String(value).toLowerCase().includes("icloud") ? "icloud" : "gmail";
  return "";
}

function parseMindValue(kind, value) {
  const raw = String(value || "");
  if (kind === "phone") return { value: raw.match(/\+?\d{10,15}/)?.[0] || raw };
  if (kind === "lastIp") {
    const ip = extractIpAddress(raw);
    const time = raw.match(/\d{4}-\d{2}-\d{2} [0-9:]+ UTC/)?.[0] || "";
    return { value: ip, note: time ? `Data/hora associada: ${time}` : "" };
  }
  if (kind === "registration") {
    const ip = extractIpAddress(raw);
    const time = raw.match(/\d{4}-\d{2}-\d{2} [0-9:]+ UTC/)?.[0] || "";
    return { value: ip, note: time ? `Data de criação associada: ${time}` : "" };
  }
  return { value: raw };
}

function svgTextLines(label, x, y, fill, nodeWidth = 190, maxLines = 4) {
  const charsPerLine = Math.max(18, Math.floor((nodeWidth - 32) / 6.4));
  const visible = wrapMindmapLines(label, charsPerLine, maxLines);
  const start = y - ((visible.length - 1) * 7);
  return `<text x="${x}" y="${start}" fill="${fill}" font-size="12" font-weight="800" text-anchor="middle">
    ${visible.map((line, index) => `<tspan x="${x}" dy="${index === 0 ? 0 : 15}">${escapeXml(line)}</tspan>`).join("")}
  </text>`;
}

function simulateCarrier(identifier) {
  const digits = identifier.replace(/\D/g, "");
  const carriers = ["Claro", "Vivo", "TIM", "Algar Telecom"];
  return carriers[digits.length ? Number(digits.at(-1)) % carriers.length : 0];
}

function simulateIpProvider(identifier) {
  if (identifier.includes(":")) return "Bloco IPv6/porta informado; provedor a confirmar via RDAP.";
  return "Provedor estimado: operadora regional/ISP conforme bloco consultado.";
}

function modalHost() {
  return `<div id="modal-host" class="hidden"></div>`;
}

function showModal(html) {
  document.querySelector("#modal-host").className = "modal-backdrop";
  document.querySelector("#modal-host").innerHTML = `<section class="modal">${html}</section>`;
}

function closeModal() {
  document.querySelector("#modal-host").className = "hidden";
  document.querySelector("#modal-host").innerHTML = "";
}

async function login(form) {
  const inputs = form.querySelectorAll("input");
  const payload = {
    email: form.querySelector("[name='email']")?.value || inputs[0]?.value || "",
    password: form.querySelector("[name='password']")?.value || inputs[1]?.value || ""
  };
  const data = await authRequest("/api/auth/login", payload);
  if (!data.ok) return showAuthError(data.error || "Nao foi possivel entrar.");
  state.authUser = data.user;
  state.authMessage = "";
  setPage("dashboard");
}

async function register(form) {
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());
  const data = await authRequest("/api/auth/register", payload);
  if (!data.ok) return showAuthError(data.error || "Nao foi possivel criar o acesso.");
  state.authUser = data.user;
  state.authMessage = "";
  setPage("dashboard");
}

async function logout() {
  await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
  state.authUser = null;
  state.authMessage = "";
  state.page = "entry";
  render();
}

async function authRequest(url, payload) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    return response.ok ? data : { ok: false, error: data.error || `HTTP ${response.status}` };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}

function showAuthError(message) {
  state.authMessage = message;
  alert(message);
  render();
}

function bind() {
  document.querySelectorAll("[data-auth]").forEach(btn => btn.addEventListener("click", () => {
    state.authTab = btn.dataset.auth;
    render();
  }));
  document.querySelectorAll("[data-page]").forEach(btn => btn.addEventListener("click", () => setPage(btn.dataset.page === "dashboard" ? "dashboard" : btn.dataset.page)));
  document.querySelectorAll("[data-action='logout']").forEach(btn => btn.addEventListener("click", logout));
  document.querySelectorAll("[data-form='login']").forEach(form => {
    const inputs = form.querySelectorAll("input");
    if (inputs[0]?.value === "demo@rota.local") inputs[0].value = "";
    if (inputs[1]?.value === "demo") inputs[1].value = "";
    form.addEventListener("submit", event => {
      event.preventDefault();
      login(form);
    });
  });
  document.querySelectorAll("[data-form='register']").forEach(form => form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    if (data.get("email") !== data.get("email2")) {
      alert("Os emails informados precisam ser iguais.");
      return;
    }
    register(form);
  }));
  document.querySelectorAll("[data-select]").forEach(input => input.addEventListener("change", () => {
    input.checked ? state.selectedCases.add(input.dataset.select) : state.selectedCases.delete(input.dataset.select);
    render();
  }));
  document.querySelectorAll("[data-open]").forEach(btn => btn.addEventListener("click", () => setPage("workbench", btn.dataset.open)));
  document.querySelectorAll("[data-report]").forEach(btn => btn.addEventListener("click", () => setPage("report", btn.dataset.report)));
  document.querySelectorAll("[data-map]").forEach(btn => btn.addEventListener("click", () => setPage("mindmap", btn.dataset.map)));
  document.querySelectorAll("[data-delete]").forEach(btn => btn.addEventListener("click", () => confirmDelete(btn.dataset.delete)));
  document.querySelectorAll("[data-action='joint-report']").forEach(btn => btn.addEventListener("click", () => setPage("report", "selected")));
  document.querySelectorAll("[data-action='joint-map']").forEach(btn => btn.addEventListener("click", () => setPage("mindmap", "selected")));
  document.querySelectorAll("[data-action='select-all']").forEach(btn => btn.addEventListener("click", () => {
    cases().forEach(item => state.selectedCases.add(item.id));
    render();
  }));
  document.querySelectorAll("[data-action='clear-selection']").forEach(btn => btn.addEventListener("click", () => {
    state.selectedCases.clear();
    render();
  }));
  document.querySelectorAll("[data-action='delete-selected']").forEach(btn => btn.addEventListener("click", confirmDeleteSelected));
  document.querySelectorAll("[data-toggle-mindmap-edit]").forEach(btn => btn.addEventListener("click", () => {
    state.mindmapEdit = !state.mindmapEdit;
    render();
  }));
  document.querySelectorAll("[data-mind-kind]").forEach(node => node.addEventListener("click", () => {
    if (!state.mindmapEdit) openIdentifierTrail(node.dataset.mindKind, node.dataset.mindValue, node.dataset.sourceCase);
  }));
  bindMindmapEditor();
  bindBuilder();
  bindWorkbench();
}

function bindMindmapEditor() {
  const nodeSelect = document.querySelector("[data-editor-node]");
  if (!nodeSelect || !lastMindmapModel?.nodes?.length) return;
  const syncForm = () => {
    const node = lastMindmapModel.nodes.find(item => item.id === nodeSelect.value);
    const edit = loadMindmapCustom().nodes?.[nodeSelect.value] || {};
    document.querySelector("[data-editor-label]").value = edit.label || node?.label || "";
    document.querySelector("[data-editor-color]").value = edit.color || node?.dataIconColor || platformData[node?.type]?.color || "#f2a541";
    document.querySelector("[data-editor-icon]").value = edit.icon || node?.dataIcon || "";
    document.querySelector("[data-editor-width]").value = edit.width || node?.width || "";
    document.querySelector("[data-editor-height]").value = edit.height || node?.height || "";
    document.querySelector("[data-editor-x]").value = edit.x || node?.x || "";
    document.querySelector("[data-editor-y]").value = edit.y || node?.y || "";
  };
  nodeSelect.addEventListener("change", () => {
    state.mindmapSelectedNode = nodeSelect.value;
    syncForm();
  });
  syncForm();
  document.querySelector("[data-save-node-edit]")?.addEventListener("click", () => {
    state.mindmapSelectedNode = nodeSelect.value;
    const custom = loadMindmapCustom();
    custom.nodes = custom.nodes || {};
    custom.nodes[nodeSelect.value] = {
      label: document.querySelector("[data-editor-label]").value.trim(),
      color: document.querySelector("[data-editor-color]").value,
      icon: document.querySelector("[data-editor-icon]").value.trim(),
      width: document.querySelector("[data-editor-width]").value,
      height: document.querySelector("[data-editor-height]").value,
      x: document.querySelector("[data-editor-x]").value,
      y: document.querySelector("[data-editor-y]").value
    };
    saveMindmapCustom(custom);
    render();
  });
  document.querySelector("[data-add-custom-link]")?.addEventListener("click", () => {
    const from = document.querySelector("[data-link-from]").value;
    const to = document.querySelector("[data-link-to]").value;
    if (!from || !to || from === to) return alert("Selecione dois marcadores diferentes.");
    const custom = loadMindmapCustom();
    custom.links = custom.links || [];
    if (!custom.links.some(link => link.from === from && link.to === to)) custom.links.push({ from, to });
    saveMindmapCustom(custom);
    render();
  });
  document.querySelectorAll("[data-nudge-node]").forEach(btn => btn.addEventListener("click", () => {
    const [dx, dy] = btn.dataset.nudgeNode.split(",").map(Number);
    const xInput = document.querySelector("[data-editor-x]");
    const yInput = document.querySelector("[data-editor-y]");
    xInput.value = Math.max(0, Number(xInput.value || 0) + dx);
    yInput.value = Math.max(0, Number(yInput.value || 0) + dy);
    document.querySelector("[data-save-node-edit]").click();
  }));
  document.querySelectorAll("[data-mind-node]").forEach(node => node.addEventListener("click", event => {
    if (!state.mindmapEdit) return;
    event.stopPropagation();
    state.mindmapSelectedNode = node.dataset.mindNode;
    nodeSelect.value = node.dataset.mindNode;
    nodeSelect.dispatchEvent(new Event("change"));
    document.querySelector(".mindmap-editor")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }));
  document.querySelector("[data-reset-node-edit]")?.addEventListener("click", () => {
    if (!confirm("Limpar customizações deste mapa mental?")) return;
    saveMindmapCustom({ nodes: {}, links: [] });
    render();
  });
}

function bindBuilder() {
  document.querySelectorAll("[data-form='owner']").forEach(form => form.addEventListener("submit", async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    state.builder.owner = { name: data.name, role: data.role, badge: data.badge, unit: data.unit };
    const file = form.querySelector("input[name='logoFile']")?.files?.[0];
    const currentInstitution = state.builder.institution || defaultInstitution();
    state.builder.institution = {
      logoUrl: file ? await readImageAsDataUrl(file) : currentInstitution.logoUrl || defaultInstitution().logoUrl,
      logoName: file?.name || currentInstitution.logoName || defaultInstitution().logoName,
      headerLines: String(data.headerLines || defaultInstitution().headerLines).trim() || defaultInstitution().headerLines
    };
    state.builder.bo = data.bo || "N/A";
    state.builder.step = 2;
    render();
  }));
  document.querySelectorAll("[data-platform]").forEach(btn => btn.addEventListener("click", event => {
    event.preventDefault();
    state.builder.platform = btn.dataset.platform;
    state.builder.identifier = "";
    render();
  }));
  document.querySelectorAll("[data-form='identifier']").forEach(form => form.addEventListener("submit", event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const identifiers = parseIdentifiers(data.identifier);
    if (!identifiers.length) return alert("Informe pelo menos um identificador.");
    state.builder.identifier = identifiers.join("\n");
    state.builder.notes = data.notes;
    state.builder.step = 3;
    render();
  }));
  document.querySelectorAll("[data-builder-back]").forEach(btn => btn.addEventListener("click", () => {
    state.builder.step = Math.max(1, state.builder.step - 1);
    render();
  }));
  document.querySelectorAll("[data-action='create-case']").forEach(btn => btn.addEventListener("click", createCase));
}

function readImageAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function bindWorkbench() {
  document.querySelectorAll("[data-protocol]").forEach(input => input.addEventListener("change", () => {
    updateCase(input.dataset.case, item => {
      item.protocols = item.protocols || {};
      item.protocols[input.dataset.protocol] = input.value;
      item.status = "Em andamento";
    });
  }));  
  document.querySelectorAll("[data-period-start], [data-period-end]").forEach(input => input.addEventListener("change", () => {
    const id = input.dataset.periodStart || input.dataset.periodEnd;
    updateCase(id, item => {
      const current = requestPeriodFor(item);
      item.requestPeriod = {
        start: document.querySelector(`[data-period-start="${id}"]`)?.value || current.start,
        end: document.querySelector(`[data-period-end="${id}"]`)?.value || current.end
      };
    });
  }));
  document.querySelectorAll("[data-analyze]").forEach(btn => btn.addEventListener("click", () => analyzeResponse(btn.dataset.analyze)));
  document.querySelectorAll("[data-file-response]").forEach(input => input.addEventListener("change", () => loadResponseFiles(input)));
  document.querySelectorAll("[data-rdap]").forEach(btn => btn.addEventListener("click", () => runRdapLookup(btn.dataset.rdap)));
  document.querySelectorAll("[data-phone-lookup]").forEach(btn => btn.addEventListener("click", () => runPhoneLookup(btn.dataset.phoneLookup)));
  document.querySelectorAll("[data-imei-lookup]").forEach(btn => btn.addEventListener("click", () => runImeiLookup(btn.dataset.imeiLookup)));
  document.querySelectorAll("[data-save-carrier]").forEach(btn => btn.addEventListener("click", () => saveCarrier(btn.dataset.saveCarrier)));
  document.querySelectorAll("[data-save-imei-manual]").forEach(btn => btn.addEventListener("click", () => saveImeiManual(btn.dataset.saveImeiManual)));
  document.querySelectorAll("[data-meta-tutorial]").forEach(btn => btn.addEventListener("click", () => metaTutorial(btn.dataset.case, btn.dataset.metaTutorial)));
  document.querySelectorAll("[data-sinesp-tutorial]").forEach(btn => btn.addEventListener("click", () => sinespImeiTutorial(btn.dataset.sinespTutorial)));
  document.querySelectorAll("[data-copy-office]").forEach(btn => btn.addEventListener("click", () => officeDraft(btn.dataset.copyOffice)));
  document.querySelectorAll("[data-docx]").forEach(btn => btn.addEventListener("click", () => downloadOfficeDocx(btn.dataset.docx)));
  document.querySelectorAll("[data-print-report]").forEach(btn => btn.addEventListener("click", printReportPdf));
  document.querySelectorAll("[data-print]").forEach(btn => btn.addEventListener("click", () => window.print()));
}

async function loadResponseFiles(input) {
  const id = input.dataset.fileResponse;
  const textarea = document.querySelector(`[data-response="${id}"]`);
  const chunks = [];
  for (const file of input.files) {
    let clean = "";
    if (file.name.match(/\.pdf$/i)) {
      clean = await extractPdfText(file);
    } else {
      const text = await file.text();
      clean = file.name.match(/\.html?$/i) ? htmlToText(text) : text;
    }
    chunks.push(`\n\n--- ${file.name} ---\n${clean}`);
  }
  textarea.value = `${textarea.value || ""}${chunks.join("")}`.trim();
  updateCase(id, item => {
    item.responseText = textarea.value;
    item.status = "Resposta juntada";
  });
}

async function extractPdfText(file) {
  const form = new FormData();
  form.append("file", file, file.name);
  const response = await fetch("/api/extract-pdf", { method: "POST", body: form });
  const data = await response.json();
  if (!data.ok) return `PDF anexado, mas a extração automática falhou: ${data.error || "erro não informado"}`;
  return data.text || "";
}

function htmlToText(html) {
  const prepared = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<(br|\/div|\/p|\/tr|\/td|\/th|\/li|\/h[1-6])\b[^>]*>/gi, "\n")
    .replace(/<(div|p|tr|td|th|li|h[1-6])\b[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  const doc = new DOMParser().parseFromString(`<textarea>${prepared}</textarea>`, "text/html");
  return normalizeMetaText(doc.querySelector("textarea")?.value || prepared);
}

function saveCarrier(id) {
  const input = document.querySelector(`[data-carrier="${id}"]`);
  updateCase(id, item => {
    item.carrier = input?.value?.trim() || "";
    item.status = item.carrier ? "Operadora identificada" : item.status;
  });
  render();
}

function saveImeiManual(id) {
  const manualImei = document.querySelector(`[data-manual-imei="${id}"]`)?.value?.replace(/\D/g, "") || "";
  const brand = document.querySelector(`[data-imei-brand="${id}"]`)?.value?.trim() || "";
  const model = document.querySelector(`[data-imei-model="${id}"]`)?.value?.trim() || "";
  updateCase(id, item => {
    const imeiValue = manualImei || item.imeiLookup?.imei || item.identifier;
    const tac = String(imeiValue || "").replace(/\D/g, "").slice(0, 8);
    item.imeiLookup = {
      ...(item.imeiLookup || {}),
      imei: imeiValue,
      tac: item.imeiLookup?.tac || tac,
      brand,
      model,
      status: manualImei || brand || model ? "IMEI/marca/modelo inseridos manualmente após consulta externa." : item.imeiLookup?.status || ""
    };
    item.extracted = {
      ...(item.extracted || {}),
      "IMEI": item.imeiLookup.imei,
      "TAC": item.imeiLookup.tac || "N/A",
      "Marca": brand || "N/A",
      "Modelo": model || "N/A",
      "Marca/Modelo": formatDeviceIdentifier(brand, model) || "N/A"
    };
    if (manualImei || brand || model) item.status = item.platform === "phone" ? "IMEI vinculado manualmente" : "IMEI qualificado manualmente";
  });
  render();
}

async function runRdapLookup(id) {
  const item = cases().find(c => c.id === id);
  const ip = normalizeIp(item.identifier);
  if (!ip) {
    alert("Informe um IPv4 ou IPv6 válido antes da consulta RDAP.");
    return;
  }
  try {
    const response = await fetch(`/api/rdap?ip=${encodeURIComponent(ip)}`);
    const data = await response.json();
    if (!data.ok) throw new Error(data.error || `RDAP retornou HTTP ${response.status}`);
    updateCase(id, current => {
      current.rdap = data.rdap;
      current.status = "RDAP consultado";
      current.extracted = { ...(current.extracted || {}), ...rdapExtracted(current.rdap) };
    });
    render();
  } catch (error) {
    alert(`Não foi possível consultar RDAP automaticamente: ${error.message}`);
  }
}

async function runPhoneLookup(id) {
  const item = cases().find(c => c.id === id);
  try {
    const response = await fetch(`/api/phone?number=${encodeURIComponent(item.identifier)}`);
    const data = await response.json();
    updateCase(id, current => {
      current.phoneLookup = data;
      current.carrier = data.carrier || current.carrier || "";
      current.status = data.ok ? "Operadora consultada" : "Consulta ABR exige credencial";
    });
    render();
  } catch (error) {
    alert(`Não foi possível consultar telefone: ${error.message}`);
  }
}

async function runImeiLookup(id) {
  const item = cases().find(c => c.id === id);
  try {
    const response = await fetch(`/api/imei?imei=${encodeURIComponent(item.identifier)}`);
    const data = await response.json();
    updateCase(id, current => {
      current.imeiLookup = data;
      current.status = data.ok ? "IMEI consultado" : "Consulta IMEI requer API";
      current.extracted = {
        ...(current.extracted || {}),
        "IMEI": data.imei || item.identifier,
        "IMEI consultado": data.queriedImei || data.imei || item.identifier,
        "TAC": data.tac || "N/A",
        "Marca": data.brand || "N/A",
        "Modelo": data.model || "N/A",
        "Marca/Modelo": formatDeviceIdentifier(data.brand, data.model) || "N/A",
        "Normalização IMEI": data.normalizedBy || "N/A"
      };
    });
    render();
  } catch (error) {
    alert(`Não foi possível consultar IMEI: ${error.message}`);
  }
}

function normalizeIp(value) {
  return extractIpAddress(value);
}

function extractIpAddress(value) {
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
  const fn = entity.vcardArray?.[1]?.find(row => row[0] === "fn")?.[3];
  const org = entity.vcardArray?.[1]?.find(row => row[0] === "org")?.[3];
  return org || fn || entity.handle || "Não informado";
}

function entityEmails(entity) {
  return (entity.vcardArray?.[1] || []).filter(row => row[0] === "email").map(row => row[3]).filter(Boolean);
}

function rdapExtracted(rdap) {
  return {
    "Provedor RDAP": rdap.provider,
    "Bloco IP": rdap.range,
    "ASN/Handle": rdap.asn,
    "Contato RDAP": rdap.contact
  };
}

function createCase() {
  const identifiers = parseIdentifiers(state.builder.identifier);
  const item = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "Criado",
    bo: state.builder.bo || "N/A",
    owner: state.builder.owner,
    institution: state.builder.institution || defaultInstitution(),
    platform: state.builder.platform,
    identifier: identifiers[0] || state.builder.identifier,
    identifiers,
    notes: state.builder.notes,
    protocols: { preservation: "", data: "" }
  };
  const next = [item, ...cases()];
  saveCases(next);
  state.builder = { step: 1, owner: {}, institution: defaultInstitution(), bo: "", platform: "instagram", identifier: "", notes: "" };
  setPage("workbench", item.id);
}

function updateCase(id, mutate) {
  const next = cases();
  const item = next.find(c => c.id === id);
  if (item) {
    mutate(item);
    saveCases(next);
  }
}

function analyzeResponse(id) {
  const textarea = document.querySelector(`[data-response="${id}"]`);
  const text = textarea?.value || "";
  updateCase(id, item => {
    const fields = extractFields(text, item);
    item.responseText = text;
    item.status = "Resposta recebida";
    item.analyses = [...(item.analyses || []), { createdAt: new Date().toISOString(), fields }];
    item.extracted = {
      ...(item.extracted || {}),
      ...fields
    };
  });
  render();
}

function extractFields(text, item) {
  const email = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || "Não localizado no texto colado";
  const phone = text.match(/\+?55\d{10,11}/)?.[0] || "Não localizado no texto colado";
  const ip = text.match(/\b(?:\d{1,3}\.){3}\d{1,3}(?::\d{1,5})?\b/)?.[0] || "Não localizado no texto colado";
  if (item.platform === "phone" || item.platform === "imei") {
    return carrierInvestigationFields(text, item);
  }
  if (item.platform === "ip") {
    return {
      "Provedor": item.rdap?.provider || simulateIpProvider(item.identifier),
      "Assinante": text.match(/(?:assinante|cliente|nome)[:\s-]+([^\n\r]+)/i)?.[1] || "Revisar resposta anexada",
      "CPF/CNPJ": text.match(/\d{3}\.?\d{3}\.?\d{3}-?\d{2}|\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}/)?.[0] || "Não localizado",
      "Endereco": text.match(/(?:endereco|endereço)[:\s-]+([^\n\r]+)/i)?.[1] || "Não localizado",
      "IP confirmado": ip
    };
  }
  return metaInvestigationFields(text, item);
}

function carrierInvestigationFields(text, item) {
  const normalized = normalizeCarrierText(text);
  const block = selectCarrierBlock(normalized, item.identifier);
  const negative = /não\s+foi\s+constatado\s+registro\s+de\s+utilização/i.test(normalized);
  const operator = detectCarrierName(normalized, item);
  if (negative && !block) {
    const imeis = uniqueMatches(normalized, /\b\d{15}\b/g).join(", ") || "Não localizado";
    return compactFields({
      "Operadora": operator,
      "Resultado": "Não foi constatado registro de utilização",
      "IMEIs pesquisados": imeis
    });
  }
  if (block) {
    const address = composeCarrierAddress(block);
    return compactFields({
      "Operadora": operator,
      "Telefone": block["NÚMERO DA LINHA"] || block["NUMERO DA LINHA"] || normalizePhoneForDisplay(item.identifier),
      "Cliente": block["CLIENTE"],
      "CPF": block["CPF"],
      "Endereço": address,
      "Modalidade": normalizeModality(block["MODALIDADE"]),
      "Situação": block["SITUAÇÃO"] || block["SITUACAO"] || (block["DATA DE ATIVAÇÃO"] ? "ATIVO" : "")
    });
  }
  return compactFields({
    "Operadora": operator,
    "Cliente": labelValue(normalized, "CLIENTE") || labelValue(normalized, "TITULAR") || "Revisar resposta anexada",
    "CPF": normalized.match(/\d{3}\.?\d{3}\.?\d{3}-?\d{2}/)?.[0] || "Não localizado",
    "Endereço": labelValue(normalized, "ENDEREÇO") || labelValue(normalized, "ENDERECO") || "Não localizado",
    "Modalidade": labelValue(normalized, "MODALIDADE"),
    "Situação": labelValue(normalized, "SITUAÇÃO") || labelValue(normalized, "SITUACAO")
  });
}

function normalizeCarrierText(text) {
  return String(text || "")
    .replace(/\r/g, "\n")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function selectCarrierBlock(text, identifier) {
  const starts = [...text.matchAll(/^\*\s*N[ÚU]MERO DA LINHA:\.*\s*([^\n*]+)/gmi)].map(match => ({ index: match.index, line: cleanCarrierValue(match[1]) }));
  const vivoBlocks = starts.map((start, index) => {
    const next = starts[index + 1]?.index ?? text.length;
    const chunk = text.slice(start.index, next);
    const block = {
      "NÚMERO DA LINHA": start.line,
      "CLIENTE": labelValue(chunk, "CLIENTE"),
      "CPF": labelValue(chunk, "CPF"),
      "ENDEREÇO": labelValue(chunk, "ENDEREÇO") || labelValue(chunk, "ENDERECO"),
      "BAIRRO": labelValue(chunk, "BAIRRO"),
      "CEP": labelValue(chunk, "CEP"),
      "MUNICÍPIO": labelValue(chunk, "MUNICÍPIO") || labelValue(chunk, "MUNICIPIO"),
      "ESTADO": labelValue(chunk, "ESTADO"),
      "MODALIDADE": labelValue(chunk, "MODALIDADE"),
      "SITUAÇÃO": labelValue(chunk, "SITUAÇÃO") || labelValue(chunk, "SITUACAO")
    };
    return block;
  }).filter(block => block["CLIENTE"] || block["CPF"] || block["ENDEREÇO"]);
  const claroBlocks = [...text.matchAll(/Linha\s+(\d{10,13})\s+Tipo\s+(.+?)\s+Data de Ativa[çc][ãa]o\s+([^\n]+)/gi)].map((match, index, matches) => {
    const next = matches[index + 1]?.index ?? text.length;
    const chunk = text.slice(match.index, next);
    return {
      "NÚMERO DA LINHA": match[1],
      "CLIENTE": labelValue(chunk, "Nome") || labelValue(chunk, "CLIENTE"),
      "CPF": formatCpf(labelValue(chunk, "CPF")),
      "ENDEREÇO": labelValue(chunk, "Endereço") || labelValue(chunk, "ENDERECO"),
      "NÚMERO": labelValue(chunk, "Número") || labelValue(chunk, "NUMERO"),
      "COMPLEMENTO": labelValue(chunk, "Complemento"),
      "BAIRRO": labelValue(chunk, "Bairro"),
      "CEP": labelValue(chunk, "CEP"),
      "MUNICÍPIO": labelValue(chunk, "Cidade") || labelValue(chunk, "Município") || labelValue(chunk, "MUNICIPIO"),
      "ESTADO": labelValue(chunk, "Estado"),
      "MODALIDADE": match[2],
      "DATA DE ATIVAÇÃO": cleanCarrierValue(match[3]),
      "SITUAÇÃO": labelValue(chunk, "Situação") || "ATIVO"
    };
  }).filter(block => block["CLIENTE"] || block["CPF"] || block["ENDEREÇO"]);
  const blocks = [...vivoBlocks, ...claroBlocks];
  if (!blocks.length) return null;
  const target = onlyDigits(identifier);
  return blocks.find(block => {
    const line = onlyDigits(block["NÚMERO DA LINHA"]);
    return target && (line.endsWith(target.slice(-10)) || target.endsWith(line.slice(-10)));
  }) || blocks[0];
}

function labelValue(text, label) {
  const plain = label.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const variants = [...new Set([label, plain])].map(item => item.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`\\*?\\s*(?:${variants.join("|")})\\s*:\\.*\\s*([^\\n*]+)`, "i");
  return cleanCarrierValue(text.match(pattern)?.[1] || "");
}

function cleanCarrierValue(value) {
  return String(value || "").replace(/\s+/g, " ").replace(/\s+\*$/, "").trim();
}

function composeCarrierAddress(block) {
  const street = block["ENDEREÇO"] || "";
  const number = block["NÚMERO"] || "";
  const complement = block["COMPLEMENTO"] || "";
  const bairro = block["BAIRRO"] || "";
  const cityState = [block["MUNICÍPIO"], block["ESTADO"]].filter(Boolean).join("/");
  const cep = block["CEP"] ? `CEP ${block["CEP"]}` : "";
  return [street, number, complement, bairro, cityState, cep].filter(Boolean).join(", ") || "";
}

function detectCarrierName(text, item) {
  if (/TELEFÔNICA BRASIL|VIVO/i.test(text)) return "Vivo";
  if (/CLARO|EMBRATEL|NET/i.test(text)) return "Claro";
  return item.carrier || item.phoneLookup?.carrier || simulateCarrier(item.identifier);
}

function normalizeModality(value) {
  if (!value) return "";
  if (/^pos$/i.test(value)) return "PÓS";
  if (/^pre$/i.test(value)) return "PRÉ";
  if (/pre[-\s]?pago/i.test(value)) return "PRÉ-PAGO";
  if (/pos|p[oó]s[-\s]?pago/i.test(value)) return "PÓS";
  return value;
}

function formatCpf(value) {
  const digits = onlyDigits(value);
  if (digits.length !== 11) return cleanCarrierValue(value);
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

function normalizePhoneForDisplay(value) {
  const digits = onlyDigits(value);
  if (!digits) return "";
  const national = digits.startsWith("55") ? digits.slice(2) : digits;
  return national.length >= 10 ? `+55${national}` : digits;
}

function onlyDigits(value) {
  return String(value || "").replace(/\D/g, "");
}

function uniqueMatches(text, regex) {
  return [...new Set([...String(text || "").matchAll(regex)].map(match => match[0]))];
}

function compactFields(fields) {
  return Object.fromEntries(Object.entries(fields).filter(([, value]) => value && !/^não localizado$/i.test(String(value))));
}

function metaInvestigationFields(text, item) {
  const missing = "N/A";
  return {
    "Ticket Number": metaField(text, "Internal Ticket Number") || fieldValue(text, "Ticket") || missing,
    "Target": metaField(text, "Target") || item.identifier,
    "Account Identifier": metaField(text, "Account Identifier") || fieldValue(text, "Account ID") || missing,
    "Account Type": metaField(text, "Account Type") || platformData[item.platform].label,
    "Generated": metaField(text, "Generated") || missing,
    "Date Range": metaField(text, "Date Range") || missing,
    "Name First": metaName(text) || missing,
    "Vanity Name": metaField(text, "Vanity Name") || metaField(text, "Vanity") || fieldValue(text, "Username") || missing,
    "Registered Email Addresses": normalizeMetaEmpty(metaEmail(text)) || missing,
    "Registration Date": metaField(text, "Registration Date") || text.match(/\b\d{4}-\d{2}-\d{2} [0-9:]+ UTC\b/)?.[0] || missing,
    "Registration Ip": metaField(text, "Registration Ip") || metaField(text, "Registration IP") || missing,
    "Account Still Active": metaField(text, "Account Still Active") || missing,
    "Phone Numbers": metaField(text, "Phone Numbers") || missing,
    "Date Of Birth": metaField(text, "Date Of Birth") || missing,
    "Profile Uri": metaField(text, "Profile Uri") || missing,
    "IP Address": metaLatestIpAddress(text) || missing
  };
}

function fieldValue(text, label) {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.match(new RegExp(`${escaped}\\s*[:\\t-]+\\s*([^\\n\\r]+)`, "i"))?.[1]?.trim();
}

function metaField(text, label) {
  const labels = [
    "Internal Ticket Number", "Target", "Account Identifier", "Account Type", "Generated", "Date Range",
    "Name", "First", "Last", "Vanity Name", "Vanity", "Registered Email Addresses", "Emails",
    "Registration Date", "Registration Ip", "Registration IP", "Account End Date Definition",
    "Account Closure Date", "Account Still Active", "Phone Numbers", "Ip Addresses", "IP Addresses",
    "IP Adresses", "Date Of Birth", "Profile Uri", "Linked Accounts", "Encrypted Connection Info"
  ];
  const lines = metaLines(text);
  const normalized = label.toLowerCase();
  const stop = new Set(labels.map(item => item.toLowerCase()).filter(item => item !== normalized));
  for (let index = 0; index < lines.length; index++) {
    if (lines[index].toLowerCase() !== normalized) continue;
    const values = [];
    for (let cursor = index + 1; cursor < lines.length; cursor++) {
      const current = lines[cursor];
      const lower = current.toLowerCase();
      if (lower.endsWith(" definition")) break;
      if (lower === normalized) continue;
      if (stop.has(lower) && values.length) break;
      if (stop.has(lower) && !values.length) continue;
      if (isMetaNoise(current)) continue;
      const clean = cleanMetaValue(current);
      if (clean) values.push(clean);
      if (!["phone numbers", "ip addresses", "ip adresses", "registered email addresses"].includes(normalized)) break;
      if (values.length >= 8) break;
    }
    const joined = values.filter(value => !/definition$/i.test(value)).join(", ").trim();
    if (joined) return joined;
  }
  return fieldValue(text, label);
}

function metaName(text) {
  const lines = metaLines(text);
  const nameIndex = lines.findIndex(line => line.toLowerCase() === "name");
  if (nameIndex === -1) return fieldValue(text, "Name");
  const firstIndex = lines.findIndex((line, index) => index > nameIndex && line.toLowerCase() === "first");
  if (firstIndex !== -1 && lines[firstIndex + 1]) return lines[firstIndex + 1];
  return metaField(text, "Name");
}

function metaEmail(text) {
  const emails = [...new Set(text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || [])];
  const explicit = metaField(text, "Registered Email Addresses");
  if (explicit && !/definition|verified|primary|displays a list/i.test(explicit)) return explicit;
  return emails.join(", ");
}

function normalizeMetaEmpty(value) {
  if (!value || /no responsive records/i.test(value)) return "";
  return value;
}

function metaIpAddresses(text) {
  const lines = metaLines(text);
  const start = lines.findIndex(line => line.toLowerCase() === "ip addresses" || line.toLowerCase() === "ip adresses" || line.toLowerCase() === "ip addresses");
  if (start === -1) return "";
  const values = [];
  for (let index = start + 1; index < lines.length; index++) {
    const line = lines[index];
    const lower = line.toLowerCase();
    if (["date of birth definition", "date of birth", "last location definition", "profile uri definition", "linked accounts definition"].includes(lower)) break;
    if (lower === "ip address" || lower === "time" || isMetaNoise(line)) continue;
    if (line.match(/\b(?:\d{1,3}\.){3}\d{1,3}(?::\d{1,5})?\b|\[[a-f0-9:]+\]:\d{1,5}|(?:[a-f0-9]{1,4}:){2,}[a-f0-9:]{2,}/i)) {
      const time = lines[index + 2]?.match(/\d{4}-\d{2}-\d{2} [0-9:]+ UTC/) ? ` (${lines[index + 2]})` : "";
      values.push(`${line}${time}`);
    }
    if (values.length >= 12) break;
  }
  return [...new Set(values)].join("; ");
}

function metaLatestIpAddress(text) {
  const lines = metaLines(text);
  const start = lines.findIndex(line => line.toLowerCase() === "ip addresses" || line.toLowerCase() === "ip adresses");
  if (start === -1) return "";
  for (let index = start + 1; index < lines.length; index++) {
    const line = lines[index];
    const lower = line.toLowerCase();
    if (["date of birth definition", "date of birth", "last location definition", "profile uri definition", "linked accounts definition"].includes(lower)) break;
    if (!line.match(/\b(?:\d{1,3}\.){3}\d{1,3}(?::\d{1,5})?\b|\[[a-f0-9:]+\]:\d{1,5}|(?:[a-f0-9]{1,4}:){2,}[a-f0-9:]{2,}/i)) continue;
    const time = lines[index + 2]?.match(/\d{4}-\d{2}-\d{2} [0-9:]+ UTC/)?.[0] || "";
    return time ? `${line} Time ${time}` : line;
  }
  return "";
}

function metaLines(text) {
  const raw = normalizeMetaText(text).split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const firstRecord = raw.findIndex(line => /^Meta Platforms Business Record Page 1$/i.test(line));
  return (firstRecord >= 0 ? raw.slice(firstRecord) : raw).filter(line => !isMetaNoise(line));
}

function isMetaNoise(line) {
  return /^(Categories|Print Options|By Category|All|By Page:|Page Range|Page Number|Print|Shared Access|Account Owner Shared Access)$/i.test(line) ||
    /^Meta Platforms Business Record Page \d+$/i.test(line) ||
    /^[-–] /.test(line);
}

function normalizeMetaText(text) {
  return String(text || "")
    .replace(/\r/g, "\n")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/[ \t]+/g, " ")
    .replace(/[ \t]*\n[ \t]*/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function cleanMetaValue(value) {
  return String(value || "")
    .replace(/^(Definition|Displays?|Date and timestamp|IP address associated|Username associated).*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function sinespImeiTutorial(id) {
  const item = cases().find(c => c.id === id);
  if (!item) return;
  const isImeiCase = item.platform === "imei";
  const phone = isImeiCase ? "telefone relacionado ao alvo (+55DDDnumero)" : (item.phoneLookup?.normalized?.e164 || item.identifier || "+55DDDnumero");
  showModal(`
    <h3>Tutorial SINESP+ - IMEI por número de telefone</h3>
    <div class="modal-scroll">
      <div class="tutorial-head">
        <span class="tutorial-logo">${icon("phone")}</span>
        <div>
          <b>Consulta complementar autorizada</b>
          <p class="muted">${isImeiCase ? `IMEI do caso: ${escapeHtml(item.identifier)}` : `Telefone do caso: ${escapeHtml(phone)}`} · BO/RO: ${escapeHtml(item.bo || "N/A")}</p>
        </div>
      </div>
      <div class="tutorial-alert">O SINESP+ depende de acesso institucional e perfil autorizado. Não foi identificada API pública para automatizar essa busca; use este roteiro como apoio operacional e mantenha o ofício à operadora como caminho formal para obter IMEIs no período investigado.</div>
      <div class="tutorial-visual two">
        <div class="mock-browser">
          <div class="mock-top">mais.sinesp.gov.br</div>
          <h4>Consulta manual</h4>
          <div class="mock-row highlight"><b>Entrada</b><span>${escapeHtml(phone)}</span></div>
          <div class="mock-row"><b>Objetivo</b><span>verificar IMEI relacionado ao número</span></div>
          <div class="mock-note">Registre o resultado no caso e, se houver IMEI, crie uma trilha derivada para consultar marca/modelo.</div>
        </div>
        <div class="mock-browser">
          <div class="mock-top">Caminho formal paralelo</div>
          <h4>Ofício à operadora</h4>
          <div class="mock-row highlight"><b>Período</b><span>${escapeHtml(requestPeriodText(item))}</span></div>
          <div class="mock-row"><b>Pedido</b><span>dados cadastrais, titularidade e IMEIs vinculados</span></div>
          <div class="mock-note">Use quando não houver retorno no SINESP+ ou quando for necessário documentar a requisição.</div>
        </div>
      </div>
      <div class="tutorial-steps">
        ${[
          ["Acesse o SINESP+", "Entre em https://mais.sinesp.gov.br/ com credencial institucional autorizada. Se o acesso exigir habilitação, regularize o perfil antes da consulta."],
          ["Vincule/autorize o dispositivo", "No SINESP+, gere a autorização necessária para vincular o dispositivo utilizado na consulta, conforme o fluxo interno da plataforma."],
          ["Pesquise pelo telefone", `Use a opção de verificação de IMEI a partir do número do telefone. Informe a linha em formato brasileiro completo, preferencialmente ${escapeHtml(phone)}.`],
          ["Registre o resultado", "Anote IMEI localizado, data/hora da consulta, usuário responsável e observações exibidas. Esses dados podem alimentar o mapa mental como novo identificador."],
          ["Prossiga com a operadora", "Independentemente da consulta manual, mantenha a opção de ofício à operadora para requisitar IMEIs vinculados à linha dentro do período de interesse."]
        ].map((step, index) => `
          <article class="tutorial-step">
            <span>${index + 1}</span>
            <div>
              <h4>${step[0]}</h4>
              <p>${step[1]}</p>
            </div>
          </article>`).join("")}
      </div>
      <div class="tutorial-summary">
        <b>Dados que devem voltar para a trilha</b>
        <ul>
          <li>IMEI localizado, se houver.</li>
          <li>Número de telefone consultado e formato usado.</li>
          <li>Data/hora da consulta e responsável.</li>
          <li>Observação de ausência de resultado, quando não houver vínculo encontrado.</li>
        </ul>
      </div>
    </div>
    <div class="modal-actions">
      <a class="btn ghost" href="https://mais.sinesp.gov.br/" target="_blank" rel="noreferrer">Abrir SINESP+</a>
      <button class="btn secondary" data-close-modal>Fechar</button>
    </div>`);
  document.querySelector("[data-close-modal]").addEventListener("click", closeModal);
}

function metaTutorial(id, mode) {
  const item = cases().find(c => c.id === id);
  if (!item) return;
  const p = platformData[item.platform];
  const isPreservation = mode === "preservation";
  const steps = isPreservation ? metaPreservationSteps(item, p) : metaRecordsSteps(item, p);
  showModal(`
    <h3>Tutorial ${item.platform === "whatsapp" ? "WhatsApp" : "Meta Records"} - ${isPreservation ? "Preservação" : "Requisição cadastral"}</h3>
    <div class="modal-scroll">
      <div class="tutorial-head">
        <span class="tutorial-logo">${icon(item.platform)}</span>
        <div>
          <b>${p.label}</b>
          <p class="muted">Identificador do caso: ${escapeHtml(item.identifier)} · BO/RO: ${escapeHtml(item.bo || "N/A")}</p>
        </div>
      </div>
      <div class="tutorial-alert">${isPreservation
        ? "A preservação apenas congela registros disponíveis por prazo temporário. Ela não entrega dados do usuário."
        : "A requisição cadastral é a etapa em que o ofício assinado é submetido para obtenção dos dados disponíveis."}</div>
      ${metaTutorialVisual(item, isPreservation)}
      <div class="tutorial-steps">
        ${steps.map((step, index) => `
          <article class="tutorial-step">
            <span>${index + 1}</span>
            <div>
              <h4>${step.title}</h4>
              <p>${step.text}</p>
            </div>
          </article>`).join("")}
      </div>
      <div class="tutorial-summary">
        <b>Checklist rápido</b>
        <ul>
          <li>Use o identificador correto da plataforma e registre a data em que ele foi observado.</li>
          <li>Guarde o número do caso/protocolo retornado pelo portal.</li>
          <li>Baixe o ofício, confira, assine digitalmente e submeta no portal quando for pedir os dados.</li>
        </ul>
      </div>
    </div>
    <div class="modal-actions">
      <a class="btn ghost" href="${p.lawUrl}" target="_blank" rel="noreferrer">Abrir Meta Records</a>
      <button class="btn secondary" data-close-modal>Fechar</button>
    </div>`);
  document.querySelector("[data-close-modal]").addEventListener("click", closeModal);
}

function metaTutorialVisual(item, isPreservation) {
  const label = platformData[item.platform].label;
  if (item.platform === "whatsapp") return whatsappTutorialVisual(isPreservation);
  if (isPreservation) {
    return `
      <div class="tutorial-visual">
        <div class="mock-browser">
          <div class="mock-top">facebook.com/records</div>
          <h4>Solicitação de preservação</h4>
          <div class="mock-row"><b>Conta</b><span>${label}</span></div>
          <div class="mock-row highlight"><b>Identificador</b><span>${escapeHtml(item.identifier)}</span></div>
          <div class="mock-row"><b>Data observada</b><span>informar a data do fato ou da visualização</span></div>
          <div class="mock-note">Preserva registros por prazo temporário. Salve o número do caso gerado.</div>
        </div>
      </div>`;
  }
  return `
    <div class="tutorial-visual two">
      <div class="mock-browser">
        <div class="mock-top">Solicitação de registros</div>
        <h4>Requisição cadastral</h4>
        <div class="mock-row highlight"><b>Natureza</b><span>Solicitação policial</span></div>
        <div class="mock-row"><b>Conta</b><span>${label} · ${escapeHtml(item.identifier)}</span></div>
        <div class="mock-row"><b>Anexo</b><span>ofício assinado digitalmente</span></div>
      </div>
      <div class="mock-browser">
        <div class="mock-top">Resposta recebida</div>
        <h4>Juntada na Rota</h4>
        <div class="mock-row highlight"><b>Arquivo</b><span>HTML/PDF da Meta</span></div>
        <div class="mock-row"><b>Campos</b><span>email, telefone, criação, IPs</span></div>
        <div class="mock-note">Anexe na leitura assistida para extrair os identificadores e atualizar o mapa.</div>
      </div>
    </div>`;
}

function whatsappTutorialVisual(isPreservation) {
  const images = isPreservation ? [
    ["assets/tutorial-whatsapp/whatsapp-02.png", "Solicite acesso com e-mail funcional"],
    ["assets/tutorial-whatsapp/whatsapp-05.png", "Preencha a preservação com o número +55DDD..."],
    ["assets/tutorial-whatsapp/whatsapp-06.png", "Anote o protocolo recebido"]
  ] : [
    ["assets/tutorial-whatsapp/whatsapp-09.png", "Abra requisição de registros"],
    ["assets/tutorial-whatsapp/whatsapp-11.png", "Use natureza Solicitação policial"],
    ["assets/tutorial-whatsapp/whatsapp-13.png", "Informe o WhatsApp no formato +55DDD..."],
    ["assets/tutorial-whatsapp/whatsapp-15.png", "Anexe o ofício assinado"],
    ["assets/tutorial-whatsapp/whatsapp-19.png", "Junte a resposta na Rota Telemática"]
  ];
  return `
    <div class="tutorial-image-grid">
      ${images.map(([src, caption]) => `
        <figure>
          <img src="${src}" alt="${caption}">
          <figcaption>${caption}</figcaption>
        </figure>`).join("")}
    </div>`;
}

function metaPreservationSteps(item, p) {
  if (item.platform === "whatsapp") {
    return [
      {
        title: "Acesse o portal do WhatsApp",
        text: "Abra o portal de law enforcement do WhatsApp e informe o e-mail funcional/institucional. O acesso chega por link no próprio e-mail."
      },
      {
        title: "Entre pelo link recebido",
        text: "Após receber o e-mail, clique no link de acesso e confira a página principal do portal. O histórico de solicitações fica disponível nessa área."
      },
      {
        title: "Preencha a preservação",
        text: `Informe a linha investigada em formato internacional, como ${escapeHtml(item.identifier || "+55DDDnumero")}. Use o número completo, sem espaços, parênteses ou hífens.`
      },
      {
        title: "Submeta e anote o protocolo",
        text: "Depois do envio, o portal gera um protocolo de preservação. Anote esse número na Rota Telemática; ele também costuma chegar no e-mail funcional."
      },
      {
        title: "Siga para a requisição cadastral",
        text: "A preservação não entrega dados cadastrais. Ela apenas resguarda registros para que a requisição formal, com ofício assinado, seja encaminhada em seguida."
      }
    ];
  }
  return [
    {
      title: "Acesse o portal correto",
      text: "Abra o Meta Records/Facebook Records e entre com a conta institucional ou credenciada para solicitações de autoridade pública."
    },
    {
      title: "Escolha preservação",
      text: "Procure a opção de solicitação de preservação de registros. Essa etapa serve para impedir alteração ou exclusão dos registros enquanto o pedido formal é preparado."
    },
    {
      title: `Selecione a plataforma ${p.label}`,
      text: `${item.platform === "whatsapp" ? "Use o número em formato internacional, como +55DDDnumero." : "Use o identificador próprio da conta, como username, vanity, ID numérico ou URL do perfil."} O portal só preserva se localizar corretamente a conta.`
    },
    {
      title: "Informe referência e período",
      text: `Use o BO/RO ${escapeHtml(item.bo || "N/A")} como referência interna, indique a data em que a atividade foi observada e descreva brevemente a urgência investigativa.`
    },
    {
      title: "Envie e salve o protocolo",
      text: "Após o envio, copie o número do caso gerado pela Meta e cadastre no campo de protocolo da Rota Telemática. Esse número será usado na requisição de dados."
    }
  ];
}

function metaRecordsSteps(item, p) {
  if (item.platform === "whatsapp") {
    return [
      {
        title: "Baixe e assine o ofício",
        text: "Na Rota Telemática, gere o ofício com a linha WhatsApp investigada, confira os dados do policial e assine digitalmente antes de anexar."
      },
      {
        title: "Abra a requisição de dados",
        text: "No portal do WhatsApp, escolha requisição/solicitação de registros. Se houver protocolo de preservação anterior, mantenha a referência para vincular as etapas."
      },
      {
        title: "Escolha Solicitação policial",
        text: "No campo de natureza/processo, selecione Solicitação policial. Depois escolha a natureza do caso conforme o contexto investigativo."
      },
      {
        title: "Informe datas e número",
        text: `Use o formato internacional ${escapeHtml(item.identifier || "+55DDDnumero")}. Preencha a data de assinatura do ofício e a data/prazo pretendido para resposta.`
      },
      {
        title: "Anexe, contextualize e envie",
        text: "Anexe o ofício assinado, escreva breve contexto do pedido, marque as caixas de confirmação e submeta. Anote o protocolo gerado e cadastre na Rota Telemática."
      },
      {
        title: "Junte a resposta recebida",
        text: "Quando a resposta chegar por e-mail ou pelo portal, anexe o HTML/PDF na etapa de leitura assistida. O sistema extrai dados úteis e alimenta o relatório e o mapa mental."
      }
    ];
  }
  return [
    {
      title: "Gere o ofício antes",
      text: "Na Rota Telemática, clique em gerar minuta ou baixar ofício Word, confira os dados do policial, identificador e BO/RO, depois assine digitalmente."
    },
    {
      title: "Abra nova solicitação no Meta Records",
      text: "No portal, escolha a opção de solicitação de registros/dados. Se houver protocolo de preservação, informe o número do caso anterior para vincular as etapas."
    },
    {
      title: "Preencha o tipo e a plataforma",
      text: `${item.platform === "whatsapp" ? "Informe a linha WhatsApp no formato internacional." : "Informe o identificador de conta correto, preferencialmente ID, username/vanity ou URL completa."} Indique o período de interesse da investigação.`
    },
    {
      title: "Anexe o documento assinado",
      text: "Submeta o ofício assinado digitalmente. O pedido deve solicitar dados cadastrais, emails, telefones, data de criação, IP de criação/acesso e demais registros técnicos disponíveis."
    },
    {
      title: "Junte a resposta na Rota",
      text: "Quando a Meta responder, baixe os arquivos recebidos, preferencialmente HTML, e anexe na etapa de juntada. A Rota Telemática extrai os campos relevantes e atualiza o mapa mental."
    }
  ];
}

function officeDraft(id) {
  const item = cases().find(c => c.id === id);
  showModal(`
    <h3>Minuta de ofício</h3>
    <div class="modal-scroll">
      <div class="report" style="min-height:260px">${officeHeaderHtml(item)}${formatOfficePreview(buildOfficeDraft(item))}</div>
    </div>
    <div class="modal-actions">
      <button class="btn secondary" data-pdf="${item.id}">Gerar PDF</button>
      <button class="btn" data-docx="${item.id}">Baixar Word</button>
      <button class="btn secondary" data-close-modal>Fechar</button>
    </div>`);
  const modal = document.querySelector("#modal-host .modal");
  modal.querySelector("[data-close-modal]").addEventListener("click", closeModal);
  modal.querySelector("[data-pdf]").addEventListener("click", () => downloadOfficePdf(item.id));
  modal.querySelector("[data-docx]").addEventListener("click", () => downloadOfficeDocx(item.id));
}

function formatOfficePreview(text) {
  const escaped = escapeHtml(text);
  const marker = "Atenciosamente,";
  const index = escaped.lastIndexOf(marker);
  if (index === -1) return escaped;
  return `${escaped.slice(0, index)}<div class="signature-block">${escaped.slice(index)}</div>`;
}

function institutionFor(item) {
  return item?.institution || defaultInstitution();
}

function institutionLines(item) {
  return String(institutionFor(item).headerLines || defaultInstitution().headerLines)
    .split(/\n+/)
    .map(line => line.trim())
    .filter(Boolean);
}

function officeHeaderHtml(item) {
  const institution = institutionFor(item);
  return `
    <div class="institution-header">
      <div class="institution-logo-box"><img src="${escapeHtml(institution.logoUrl || defaultInstitution().logoUrl)}" alt="Logo institucional"></div>
      <div class="institution-lines">${institutionLines(item).map(line => `<div>${escapeHtml(line)}</div>`).join("")}</div>
      <div></div>
    </div>`;
}

async function downloadOfficeDocx(id) {
  const item = cases().find(c => c.id === id);
  if (!item) return;
  const logoPart = await logoPartForDocx(item);
  const files = {
    "[Content_Types].xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Default Extension="png" ContentType="image/png"/>
<Default Extension="jpg" ContentType="image/jpeg"/>
<Default Extension="jpeg" ContentType="image/jpeg"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`,
    "_rels/.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`,
    "word/_rels/document.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${logoPart ? `<Relationship Id="rIdLogo" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${logoPart.name}"/>` : ""}</Relationships>`,
    "word/styles.xml": docxStyles(),
    "word/document.xml": docxDocumentXml(buildOfficeDraft(item), item, logoPart ? "rIdLogo" : "")
  };
  if (logoPart) files[`word/media/${logoPart.name}`] = logoPart.bytes;
  const blob = makeZipBlob(files, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `oficio-${platformData[item.platform].label.replace(/\W+/g, "-")}-${item.identifier.replace(/[^\w.-]+/g, "-")}.docx`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function downloadOfficePdf(id) {
  const item = cases().find(c => c.id === id);
  if (!item) return;
  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Ofício</title>
        <style>
          @page { size: A4; margin: 2.2cm; }
          body { font-family: Arial, sans-serif; font-size: 12pt; line-height: 1.45; color: #111; }
          .institution-header { display: grid; grid-template-columns: 27mm 1fr 27mm; align-items: center; gap: 5mm; min-height: 28mm; margin-bottom: 10mm; }
          .institution-logo-box { width: 24mm; height: 24mm; display: grid; place-items: center; justify-self: start; overflow: hidden; }
          .institution-logo-box img { max-width: 24mm; max-height: 24mm; width: auto; height: auto; object-fit: contain; }
          .institution-lines { text-align: center; font-weight: 700; font-size: 10.2pt; line-height: 1.08; text-transform: uppercase; }
          .doc { white-space: pre-wrap; text-align: justify; }
          .signature { text-align: center; white-space: pre-wrap; margin-top: 18px; }
        </style>
      </head>
      <body>${officeHtmlForPrint(item, buildOfficeDraft(item))}</body>
    </html>`;
  const win = window.open("", "_blank");
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 250);
}

function printMindmapPdf() {
  const svg = document.querySelector(".mindmap");
  if (!svg) return;
  const title = document.querySelector(".toolbar h2")?.textContent || "Mapa mental de vínculos";
  const subtitle = document.querySelector(".toolbar .muted")?.textContent || "";
  const printableSvg = svg.cloneNode(true);
  printableSvg.removeAttribute("style");
  printableSvg.setAttribute("width", "100%");
  printableSvg.setAttribute("height", "100%");
  printableSvg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  const html = `<!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${escapeHtml(title)}</title>
        <style>
          @page { size: A4 landscape; margin: 4mm; }
          html, body { margin: 0; background: #fff; font-family: Arial, sans-serif; color: #0d1b2a; }
          h1 { margin: 0 0 2mm; font-size: 15px; }
          p { margin: 0 0 4mm; font-size: 9px; color: #456; }
          .sheet { width: 289mm; height: 202mm; box-sizing: border-box; overflow: hidden; }
          .map-box { width: 289mm; height: 190mm; display: flex; align-items: center; justify-content: center; overflow: hidden; }
          svg { display: block; width: 289mm; height: 190mm; max-width: 100%; max-height: 100%; overflow: hidden; }
        </style>
      </head>
      <body>
        <main class="sheet">
          <h1>${escapeHtml(title)}</h1>
          <p>${escapeHtml(subtitle)}</p>
          <div class="map-box">${printableSvg.outerHTML}</div>
        </main>
      </body>
    </html>`;
  const win = window.open("", "_blank");
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 300);
}

function printReportPdf() {
  const items = currentCases();
  const title = "Relatório da trilha digital";
  const subtitle = `${items.length} caso(s) consolidados por identificadores únicos.`;
  const sourceItem = items.find(item => item.institution) || items[0] || { institution: defaultInstitution() };
  const html = `<!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${escapeHtml(title)}</title>
        <style>
          @page { size: A4; margin: 2cm; }
          body { font-family: Arial, sans-serif; font-size: 11.5pt; line-height: 1.45; color: #111; }
          .institution-header { display: grid; grid-template-columns: 27mm 1fr 27mm; align-items: center; gap: 5mm; min-height: 28mm; margin-bottom: 9mm; }
          .institution-logo-box { width: 24mm; height: 24mm; display: grid; place-items: center; justify-self: start; overflow: hidden; }
          .institution-logo-box img { max-width: 24mm; max-height: 24mm; width: auto; height: auto; object-fit: contain; }
          .institution-lines { text-align: center; font-weight: 700; font-size: 10.2pt; line-height: 1.08; text-transform: uppercase; }
          h1 { margin: 0 0 4px; text-align: center; font-size: 16pt; }
          .subtitle { margin: 0 0 18px; text-align: center; color: #555; font-size: 10pt; }
          .report-print { white-space: pre-wrap; text-align: justify; }
        </style>
      </head>
      <body>
        ${officeHeaderHtml(sourceItem)}
        <h1>${escapeHtml(title)}</h1>
        <p class="subtitle">${escapeHtml(subtitle)}</p>
        <div class="report-print">${escapeHtml(buildReport(items))}</div>
      </body>
    </html>`;
  const win = window.open("", "_blank");
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 250);
}

function officeHtmlForPrint(item, text) {
  const escaped = escapeHtml(text);
  const marker = "Atenciosamente,";
  const index = escaped.lastIndexOf(marker);
  const body = index === -1 ? `<div class="doc">${escaped}</div>` : `<div class="doc">${escaped.slice(0, index)}</div><div class="signature">${escaped.slice(index)}</div>`;
  return `${officeHeaderHtml(item)}${body}`;
}

function makeZipBlob(files, mimeType) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const [name, content] of Object.entries(files)) {
    const nameBytes = encoder.encode(name);
    const data = content instanceof Uint8Array ? content : encoder.encode(content);
    const crc = crc32(data);
    const local = zipHeader(0x04034b50, [
      [20, 2], [0, 2], [0, 2], [0, 2], [0, 2], [crc, 4], [data.length, 4], [data.length, 4],
      [nameBytes.length, 2], [0, 2]
    ]);
    localParts.push(local, nameBytes, data);
    const central = zipHeader(0x02014b50, [
      [20, 2], [20, 2], [0, 2], [0, 2], [0, 2], [0, 2], [crc, 4], [data.length, 4], [data.length, 4],
      [nameBytes.length, 2], [0, 2], [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]
    ]);
    centralParts.push(central, nameBytes);
    offset += local.length + nameBytes.length + data.length;
  }
  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const end = zipHeader(0x06054b50, [[0, 2], [0, 2], [Object.keys(files).length, 2], [Object.keys(files).length, 2], [centralSize, 4], [offset, 4], [0, 2]]);
  return new Blob([...localParts, ...centralParts, end], { type: mimeType });
}

function zipHeader(signature, fields) {
  const size = 4 + fields.reduce((sum, [, bytes]) => sum + bytes, 0);
  const buffer = new ArrayBuffer(size);
  const view = new DataView(buffer);
  view.setUint32(0, signature, true);
  let pointer = 4;
  fields.forEach(([value, bytes]) => {
    if (bytes === 2) view.setUint16(pointer, value, true);
    if (bytes === 4) view.setUint32(pointer, value >>> 0, true);
    pointer += bytes;
  });
  return new Uint8Array(buffer);
}

function crc32(data) {
  let crc = -1;
  for (let i = 0; i < data.length; i++) {
    crc ^= data[i];
    for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ -1) >>> 0;
}

async function logoPartForDocx(item) {
  const logoUrl = institutionFor(item).logoUrl || defaultInstitution().logoUrl;
  try {
    if (logoUrl.startsWith("data:")) {
      const match = logoUrl.match(/^data:([^;,]+)(;base64)?,(.*)$/);
      if (!match) return null;
      const mime = match[1] || "image/png";
      const raw = match[2] ? atob(match[3]) : decodeURIComponent(match[3]);
      const bytes = new Uint8Array([...raw].map(char => char.charCodeAt(0)));
      const ext = mime.includes("jpeg") ? "jpg" : "png";
      return { name: `institution-logo.${ext}`, bytes };
    }
    const response = await fetch(logoUrl);
    if (!response.ok) return null;
    const contentType = response.headers.get("content-type") || "";
    const bytes = new Uint8Array(await response.arrayBuffer());
    const ext = contentType.includes("jpeg") || logoUrl.match(/\.jpe?g($|\?)/i) ? "jpg" : "png";
    return { name: `institution-logo.${ext}`, bytes };
  } catch {
    return null;
  }
}

function docxDocumentXml(text, item, imageRelId = "") {
  const paragraphs = text.split(/\n/).map(line => {
    const style = line.match(/^(Referência:|Aos cuidados|Senhor|Assunto:)/) ? "Heading2" : "Normal";
    const align = isSignatureLine(line, text) ? "center" : "both";
    return `<w:p><w:pPr><w:pStyle w:val="${style}"/><w:spacing w:after="120" w:line="276" w:lineRule="auto"/><w:jc w:val="${align}"/></w:pPr><w:r><w:t xml:space="preserve">${escapeXml(line)}</w:t></w:r></w:p>`;
  }).join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
<w:body>${docxInstitutionHeader(item, imageRelId)}${paragraphs}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1701" w:right="1701" w:bottom="1701" w:left="1701" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body>
</w:document>`;
}

function docxInstitutionHeader(item, imageRelId) {
  const lines = institutionLines(item).map(line => `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:after="0"/></w:pPr><w:r><w:rPr><w:b/><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="21"/></w:rPr><w:t>${escapeXml(line)}</w:t></w:r></w:p>`).join("");
  return `<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/><w:insideH w:val="nil"/><w:insideV w:val="nil"/></w:tblBorders></w:tblPr><w:tblGrid><w:gridCol w:w="1700"/><w:gridCol w:w="6800"/><w:gridCol w:w="1700"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:w="1700" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr><w:p><w:pPr><w:jc w:val="center"/></w:pPr>${imageRelId ? docxImageRun(imageRelId) : ""}</w:p></w:tc><w:tc><w:tcPr><w:tcW w:w="6800" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr>${lines}</w:tc><w:tc><w:tcPr><w:tcW w:w="1700" w:type="dxa"/></w:tcPr><w:p/></w:tc></w:tr></w:tbl><w:p><w:pPr><w:spacing w:after="240"/></w:pPr></w:p>`;
}

function docxImageRun(relId) {
  return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="914400" cy="914400"/><wp:docPr id="1" name="Logo institucional"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="1" name="Logo institucional"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${relId}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="914400" cy="914400"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
}

function isSignatureLine(line, fullText) {
  const signatureStart = fullText.lastIndexOf("Atenciosamente,");
  if (signatureStart === -1) return false;
  return fullText.indexOf(line) >= signatureStart || line.trim() === "";
}

function docxStyles() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="24"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:rPr><w:b/><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="24"/></w:rPr></w:style>
</w:styles>`;
}

function buildOfficeDraft(item) {
  const p = platformData[item.platform];
  const protocol = item.protocols?.preservation ? `\nProtocolo de preservação já obtido: ${item.protocols.preservation}.` : "";
  const carrier = item.carrier ? `\nOperadora identificada na consulta ABR Telecom: ${item.carrier}.` : "";
  const carrierPeriod = requestPeriodText(item);
  const rdap = item.rdap ? `\nDados RDAP: provedor ${item.rdap.provider}; bloco ${item.rdap.range}; ASN/handle ${item.rdap.asn}; contato ${item.rdap.contact}.` : "";
  const identifiers = identifiersForOffice(item);
  const header = `Referência:\nInquérito Policial nº \nBoletim de ocorrência nº ${item.bo || "N/A"}\n`;
  const legal = `A Polícia Civil, por intermédio da unidade ${item.owner.unit}, representada, neste ato, pela Autoridade Policial subscritora, com fundamento no art. 144, § 4º, da Constituição Federal de 1988, art. 4º e seguintes do Código de Processo Penal, Lei nº 12.830, de 2013, art. 10, § 3º, da Lei nº 12.965, de 23 de abril de 2014, art. 15 da Lei nº 12.850, de 2013 e demais dispositivos legais cabíveis, promove a presente REQUISIÇÃO EXTRAJUDICIAL para fornecimento de DADOS CADASTRAIS e registros técnicos relacionados ao identificador abaixo indicado, no período de interesse da investigação até a presente data.`;
  const closing = `Em virtude da gravidade do delito investigado e da necessidade de celeridade, solicita-se que os dados requisitados sejam enviados, no prazo de 5 dias, pela respectiva plataforma de law enforcement ou canal jurídico oficial do destinatário.\n\nAdemais, eventual negativa ou desídia no fornecimento das informações requisitadas poderá configurar o crime de desobediência, tipificado no artigo 330 do Código Penal Brasileiro, sem prejuízo das demais medidas legais cabíveis.\n\nPor fim, renovo votos de elevada estima e distinta consideração.\n\nAtenciosamente,\n\n${item.owner.name}\n${item.owner.role}\nMatrícula ${item.owner.badge}\n${item.owner.unit}`;
  if (item.platform === "instagram" || item.platform === "facebook") {
    return `${header}\nAos cuidados da META INC,\nSenhor Representante e/ou analista do Facebook/Instagram,\n\n${legal}\n\n${p.label} - perfis/identificadores:\n${identifiers}${protocol}\n\nConsiderando a complexidade da investigação de delitos cujas evidências estão contidas no ambiente virtual devido à volatilidade dos dados, requisita-se o fornecimento de dados do usuário, incluindo nome, e-mail(s), data de nascimento, telefone(s), demais informações identificativas do titular da conta e endereço IP usado para cadastro inicial e acessos, com indicação de data, horário, timezone e porta lógica, se houver.\n\n${closing}`;
  }
  if (item.platform === "whatsapp") {
    return `${header}\nAos cuidados da META INC,\nSenhor Representante e/ou analista do WhatsApp,\n\n${legal}\n\nContas/linhas telefônicas WhatsApp:\n${identifiers}${protocol}\n\nRequisita-se o fornecimento de dados do usuário, incluindo nome, e-mail(s), data de nascimento, telefone(s), demais informações identificativas do titular da conta e endereço IP usado para cadastro inicial e acessos, com indicação de data, horário, timezone e porta lógica, se houver.\n\n${closing}`;
  }
  if (item.platform === "gmail") {
    return `${header}\nAos cuidados da Google LLC,\nSenhor Representante e/ou analista da Google LLC,\n\n${legal}\n\nContas Google associadas:\n${identifiers}${protocol}\n\nRequisita-se o fornecimento de dados cadastrais da conta Google, e-mails vinculados, telefones, data de criação, IPs de criação/acesso, logs técnicos e demais informações identificativas disponíveis.\n\n${closing}`;
  }
  if (item.platform === "icloud") {
    return `${header}\nAos cuidados da Apple Computer Brasil LTDA / Apple Inc.,\nSenhor Representante e/ou analista da Apple,\n\n${legal}\n\nApple IDs ou contas Apple associadas:\n${identifiers}${protocol}\n\nRequisita-se o fornecimento de dados do usuário, incluindo nome, e-mail(s), data de nascimento, telefone(s), Apple ID, DS ID, dispositivos associados, IP de cadastro/acesso e demais informações identificativas disponíveis.\n\n${closing}`;
  }
  if (item.platform === "ip") {
    return `${header}\nSenhor Responsável pelo Provedor de Serviço de Internet (ISP)\n${item.rdap?.provider || "Empresa identificada por RDAP/Whois"}\n\n${legal}\n\nProtocolos de internet investigados:\n${identifiers}${rdap}\n\nRequisita-se o fornecimento dos dados cadastrais, incluindo nome completo, data de nascimento, CPF, RG, endereço, e-mail(s), linhas telefônicas vinculadas e demais informações identificativas do cliente que utilizou o endereço IP indicado, observando data, horário, timezone e porta lógica, quando disponíveis.\n\nReitera-se a necessidade das informações mesmo diante de eventual ausência de porta lógica, sendo de interesse da investigação a relação de usuários no endereço IP mencionado, inclusive em cenário de CGNAT.\n\n${closing}`;
  }
  return `${header}\nSenhor Responsável pela operadora ${item.carrier || ""},\n\n${legal}\n\nIdentificadores investigados:\n${identifiers}${carrier}\n\nPeríodo de referência da requisição: ${carrierPeriod}.\n\nRequisita-se o fornecimento de dados cadastrais, histórico de titularidade, linhas vinculadas, IMEIs vinculados, registros de uso da linha/terminal no período acima delimitado e demais informações aptas à individualização do usuário.\n\n${closing}`;
}

function confirmDelete(id) {
  const item = cases().find(c => c.id === id);
  showModal(`
    <h3>Excluir caso?</h3>
    <p>Esta ação não poderá ser revertida. O caso <b>${escapeHtml(item.identifier)}</b> e seus dados locais serão removidos.</p>
    <div class="actions">
      <button class="btn secondary" data-close-modal>Cancelar</button>
      <button class="btn danger" data-confirm-delete="${id}">Excluir definitivamente</button>
    </div>`);
  document.querySelector("[data-close-modal]").addEventListener("click", closeModal);
  document.querySelector("[data-confirm-delete]").addEventListener("click", () => {
    saveCases(cases().filter(c => c.id !== id));
    state.selectedCases.delete(id);
    closeModal();
    render();
  });
}

function confirmDeleteSelected() {
  const ids = [...state.selectedCases];
  if (!ids.length) return;
  showModal(`
    <h3>Excluir casos selecionados?</h3>
    <p>Esta ação não poderá ser revertida. ${ids.length} caso(s) serão removidos definitivamente do armazenamento local.</p>
    <div class="actions">
      <button class="btn secondary" data-close-modal>Cancelar</button>
      <button class="btn danger" data-confirm-delete-selected>Excluir definitivamente</button>
    </div>`);
  document.querySelector("[data-close-modal]").addEventListener("click", closeModal);
  document.querySelector("[data-confirm-delete-selected]").addEventListener("click", () => {
    saveCases(cases().filter(c => !state.selectedCases.has(c.id)));
    state.selectedCases.clear();
    closeModal();
    render();
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function escapeXml(value) {
  return escapeHtml(value);
}

initAuth();

async function initAuth() {
  try {
    const response = await fetch("/api/auth/me");
    const data = await response.json();
    if (data.ok) {
      state.authUser = data.user;
      state.page = "dashboard";
    }
  } catch {
    state.authUser = null;
  }
  render();
}
