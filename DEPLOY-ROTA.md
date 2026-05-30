# Deploy experimental em rota.investigacaotecnologica.com.br

Este projeto esta preparado para deploy como Web Service Node.js no Render usando o arquivo `render.yaml`.

## 1. Publicar o codigo no GitHub

1. Crie um repositorio privado no GitHub.
2. Envie estes arquivos do projeto para o repositorio.
3. Nao envie `.env`, `data/users.json`, `data/tac-cache.json` nem logs. Eles estao no `.gitignore`.

## 2. Criar o servico no Render

1. Acesse https://dashboard.render.com/.
2. Crie um novo Blueprint apontando para o repositorio, ou crie um Web Service manualmente.
3. Se usar Blueprint, o Render le `render.yaml` e configura:
   - runtime Node;
   - `npm install`;
   - `npm start`;
   - `NODE_ENV=production`;
   - `HOST=0.0.0.0`;
   - `DATA_DIR=/var/data`;
   - `COOKIE_SECURE=1`;
   - disco persistente em `/var/data`;
   - health check em `/api/health`.

## 3. Se configurar manualmente no Render

Use:

```text
Build Command: npm install
Start Command: npm start
Health Check Path: /api/health
```

Variaveis:

```text
NODE_ENV=production
HOST=0.0.0.0
DATA_DIR=/var/data
COOKIE_SECURE=1
SESSION_TTL_HOURS=8
SESSION_SECRET=<gerar valor secreto forte>
```

Gere o segredo localmente com:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Adicione um Persistent Disk:

```text
Name: rota-data
Mount Path: /var/data
Size: 1 GB
```

## 4. Configurar o subdominio

No Render:

1. Abra o servico `rota-telematica`.
2. Settings > Custom Domains.
3. Add Custom Domain.
4. Informe:

```text
rota.investigacaotecnologica.com.br
```

No DNS do dominio, crie o registro indicado pelo Render. Normalmente sera:

```text
Tipo: CNAME
Nome/Host: rota
Valor/Target: <seu-servico>.onrender.com
TTL: Auto ou 300
```

Depois volte ao Render e clique em Verify.

## 5. Validar

Acesse:

```text
https://rota.investigacaotecnologica.com.br/api/health
```

Resposta esperada:

```json
{"ok":true,"service":"rota-telematica"}
```

Depois acesse:

```text
https://rota.investigacaotecnologica.com.br/
```

Crie o primeiro usuario com email institucional `.gov.br`.

## Observacoes de seguranca

- Para uso publico real, prefira cadastro por convite ou aprovacao manual.
- O cadastro atual valida dominio `.gov.br`, mas ainda nao comprova posse do email.
- Para producao sensivel, o ideal e trocar o arquivo `users.json` por banco gerenciado e adicionar verificacao por email ou SSO institucional.
