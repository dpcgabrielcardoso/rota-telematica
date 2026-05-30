# Rota Telematica

Assistente web para organizar trilhas de investigacao tecnologica, com foco em preservacao de dados, qualificacao de identificadores, relatorios e visualizacao de vinculos.

## O que o sistema faz

- Cadastro e login com sessao segura.
- Restricao inicial para emails institucionais com dominio `.gov.br`.
- Organizacao de casos por identificadores digitais.
- Consultas auxiliares de RDAP, telefone e IMEI quando houver API ou fonte disponivel.
- Geracao de minutas, relatorios e mapas de vinculos.
- Cabecalhos de seguranca e bloqueio de arquivos sensiveis no servidor.

## Rodar localmente

```bash
npm install
npm start
```

Acesse:

```text
http://127.0.0.1:4173
```

## Variaveis de ambiente

Copie `.env.example` para `.env` quando for rodar localmente.

Principais variaveis:

```text
HOST=127.0.0.1
PORT=4173
DATA_DIR=./data
SESSION_SECRET=<segredo forte>
SESSION_TTL_HOURS=8
COOKIE_SECURE=0
```

Em producao:

```text
NODE_ENV=production
HOST=0.0.0.0
DATA_DIR=/var/data
COOKIE_SECURE=1
```

## Deploy

Este repositorio esta preparado para Render usando `render.yaml`.

O subdominio planejado e:

```text
https://rota.investigacaotecnologica.com.br
```

Depois do deploy, valide:

```text
https://rota.investigacaotecnologica.com.br/api/health
```

Resposta esperada:

```json
{"ok":true,"service":"rota-telematica"}
```

## Observacao de seguranca

O cadastro atual valida o dominio `.gov.br`, mas ainda nao comprova posse do email. Para uso publico real, recomenda-se adicionar confirmacao por email, cadastro por convite ou SSO institucional.
