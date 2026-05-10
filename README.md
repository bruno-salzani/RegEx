# RegEx Tester Live

Validador de Expressões Regulares com UI/UX profissional, testes automatizados, integração Google AdSense e preparação para publicação pública no GitHub.

## Stack
- HTML, CSS, JavaScript (ES Modules)
- Vitest (unit/integration)
- Playwright (smoke/E2E)
- ESLint, Stylelint, HTML Validate
- GitHub Actions (CI)

## Setup local
```bash
npm install
npm run dev
```
Aplicação: `http://localhost:5500`

## Build e validação
```bash
npm run clean
npm run build
npm run validate
```

## Testes
```bash
npm run test:unit
npm run test:integration
npm run test:coverage
npm run test:smoke
npm run test:e2e
```

## Google AdSense
Slots configurados:
- Quadrado: `9222479973`
- Vertical: `8543823128`
- Banner: `5183612327`
- Client: `ca-pub-6566192641888645`

## Publicação
- Configure `SITE_URL` real.
- Revise `sitemap.xml`, `robots.txt`, `canonical`, `og:url`, `og:image`.
- Execute `npm run validate` antes de publicar.
