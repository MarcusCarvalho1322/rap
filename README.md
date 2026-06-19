# Recepção de Alta Performance — Landing Page

Landing page de alta conversão para o curso **Recepção de Alta Performance** do Dr. Marcus Carvalho / BIZZ.IA.

## URL publicada

- GitHub Pages: https://marcuscarvalho1322.github.io/rap/

## Estado atual

A estrutura técnica para GitHub Pages está pronta:

- `index.html` na raiz
- CSS em `css/styles.css`
- JavaScript em `js/main.js`, `js/calculator.js`, `js/tracking.js`
- Favicon em `assets/icons/favicon.svg`
- Páginas legais: `politica-privacidade.html` e `termos-uso.html`
- SEO básico: `robots.txt` e `sitemap.xml`

## Pendências de produção

Antes de tráfego pago ou campanha oficial, substituir:

1. URLs reais de checkout:
   - Plano Individual: botão com `data-tier="individual"`
   - Plano Clínica: botão com `data-tier="clinica"`
2. WhatsApp real no rodapé: hoje está como `5566999999999`.
3. Fotos reais do Dr. Marcus:
   - Hero: ideal 1200×1500px
   - Mentor: ideal 800×1000px
4. Pixel/analytics, se aplicável:
   - Meta Pixel
   - GA4/GTM
5. Revisar dados de prova e claims antes de campanha:
   - +R$85 milhões
   - +3.622 secretárias
   - 83% Zendesk
   - CNPJ exibido no rodapé

## Manutenção rápida

- Texto principal: editar `index.html`
- Visual/design: editar `css/styles.css`
- Calculadora: editar `js/calculator.js`
- Interações/FAQ/menu: editar `js/main.js`
- Eventos de checkout: editar `js/tracking.js`

## Deploy

O GitHub Pages está configurado para servir a branch `main` pela raiz do repositório.
Após editar:

```bash
git add .
git commit -m "Update RAP landing page"
git push origin main
```

A publicação costuma atualizar em 1–3 minutos.
