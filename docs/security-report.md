# Relatório de Segurança

## Escopo
Aplicação SPA estática (`index.html`, `script.js`, `src/*`) com integração AdSense.

## Resultado executivo
- **Status geral:** Parcialmente pronto
- **Vulnerabilidades de dependências de produção:** 0 (`npm audit --omit=dev`)
- **Bloqueadores críticos abertos:** 0

## Achados priorizados

### P1 (Alta)
1. **Headers HTTP de segurança dependem do host/CDN**  
   Impacto: sem configuração no edge, políticas como HSTS/XCTO/Permissions-Policy podem não ser aplicadas na resposta HTTP final.  
   Correção: configurar no provedor de hospedagem (Nginx/Cloudflare/Vercel/Netlify).

### P2 (Média)
1. **CSP via meta é limitada em relação a header HTTP**  
   Impacto: proteção inferior ao modelo por header e menor controle operacional.  
   Correção: migrar CSP para header no ambiente de produção.
2. **`style-src 'unsafe-inline'` necessário atualmente para blocos de anúncio**  
   Impacto: superfície maior para injeção de estilo.  
   Correção: reduzir inline styles quando possível e manter monitoramento.

## Correções aplicadas nesta execução
- Hardening do CSP no HTML:
  - `base-uri 'self'`
  - `object-src 'none'`
  - `form-action 'self'`
  - `frame-ancestors 'self'`
  - remoção de `'unsafe-inline'` de `script-src`
- Fluxo de validação com cobertura + smoke + e2e no `validate`.
- Proteção de segredos no versionamento (`.env`, `.env.*`, exceção `.env.example`).

## Recomendações de produção (host)
- Aplicar headers HTTP: `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` e CSP por header.
- Monitorar erros de AdSense/third-party em runtime.
- Rodar audit periódico no CI.
