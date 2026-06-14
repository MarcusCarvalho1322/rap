# Recepção de Alta Performance — Landing Page

Landing page de alta conversão para o curso **Recepção de Alta Performance** do Dr. Marcus Carvalho / BIZZ.IA.

Construída no padrão **BIZZ.IA Design System** (preto absoluto, copper, gold, Cinzel + Cormorant Garamond), mobile-first, com calculadora interativa de pacientes perdidos, FAQ blindado e 2 tiers de oferta (Individual + Clínica).

---

## 📁 Estrutura

```
rap-landing/
├── index.html                  # LP principal (12 seções)
├── obrigado.html               # Página pós-compra
├── politica-privacidade.html   # LGPD
├── termos-uso.html             # Termos
├── vercel.json                 # Config de deploy Vercel
├── robots.txt                  # SEO
├── sitemap.xml                 # SEO
├── README.md                   # Este arquivo
├── /assets/
│   ├── /img/                   # Imagens (a preencher)
│   └── /icons/
│       └── favicon.svg
├── /css/
│   └── styles.css              # BIZZ.IA Design System completo
└── /js/
    ├── main.js                 # Nav, scroll reveal, FAQ accordion
    ├── calculator.js           # Calculadora de pacientes perdidos
    └── tracking.js             # Meta Pixel + GA4 (placeholders)
```

---

## ⚙️ ANTES DE FAZER DEPLOY — Substituições obrigatórias

Faça uma busca global no projeto pela palavra **`TROCAR`** e substitua tudo:

### 1. Imagens (em `index.html`)
- `assets/img/dr-marcus.jpg` — foto do Dr. Marcus em alta resolução (1200×1500px)
- `assets/img/dr-marcus-mentor.jpg` — foto do Dr. Marcus seção mentor (800×1000px)
- `assets/img/og-image.jpg` — imagem para redes sociais (1200×630px)

> Salve as imagens em `/assets/img/` e descomente as tags `<img>` no HTML

### 2. URLs de checkout (em `index.html`, seção `#planos`)
Há 2 links que precisam apontar para seus checkouts reais:
- Plano Individual: `data-track="checkout" data-tier="individual" data-value="590"`
- Plano Clínica: `data-track="checkout" data-tier="clinica" data-value="1997"`

Substitua `href="#"` pela URL do Hotmart/Kiwify/Eduzz/Stripe correspondente.

### 3. Tracking pixels (em `js/tracking.js`)
```javascript
const META_PIXEL_ID = 'TROCAR_META_PIXEL_ID';  // ex: '1234567890123456'
const GA4_ID = 'TROCAR_GA4_ID';                // ex: 'G-XXXXXXXXXX'
```

### 4. WhatsApp (em `index.html` e `obrigado.html`)
Substitua `5566999999999` pelo número real (formato internacional sem `+`).

### 5. Domínio (em vários arquivos)
Se for usar outro domínio diferente de `rap.bizzia.com.br`, faça busca global e substitua.

### 6. CNPJ
Verifiquei no PDF que está como `24.896.333/0001-09` — confirme se é o correto.

---

## 🚀 Deploy passo-a-passo

### Passo 1 — Subir no GitHub

```bash
cd rap-landing
git init
git add .
git commit -m "Initial commit — RAP Landing Page v1.0"

# Criar repositório no GitHub (https://github.com/new)
# Nome sugerido: rap-landing

git remote add origin https://github.com/SEU_USUARIO/rap-landing.git
git branch -M main
git push -u origin main
```

### Passo 2 — Deploy no Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login com GitHub
2. Clique em **"Add New Project"**
3. Selecione o repositório `rap-landing`
4. Configurações:
   - Framework Preset: **Other**
   - Root Directory: `./`
   - Build Command: deixar vazio
   - Output Directory: deixar vazio
5. Clique em **Deploy**

Em ~30 segundos a LP estará no ar em `https://rap-landing.vercel.app`

### Passo 3 — Configurar domínio próprio

1. No painel do Vercel, vá em **Settings → Domains**
2. Adicione `rap.bizzia.com.br` (ou outro domínio escolhido)
3. Configure o DNS conforme instruções do Vercel:
   - Tipo: `CNAME`
   - Nome: `rap`
   - Valor: `cname.vercel-dns.com`

---

## 📊 Métricas para acompanhar

Após o deploy e com os pixels configurados, monitore:

| Métrica | Onde ver | Meta |
|---|---|---|
| Visitantes únicos | GA4 | — |
| Taxa de scroll até calculadora | GA4 → Engagement | >50% |
| Calculadora usada (evento) | GA4 → Events | >20% dos visitantes |
| InitiateCheckout (Meta) | Gerenciador de Anúncios | >5% dos visitantes |
| Compras concluídas | Plataforma de checkout | >1,5% dos visitantes |

---

## 🧪 Testes A/B sugeridos (para depois)

Quando tiver volume (>500 visitantes/dia), testar:

1. **Headline do hero** — versão atual (dor financeira) vs versão emocional ("seus pacientes merecem mais")
2. **Preço do plano Clínica** — R$ 1.997 vs R$ 2.497
3. **Ordem das seções** — Calculadora antes da Dor vs Calculadora depois
4. **Tier featured** — Individual vs Clínica como destaque
5. **CTA do hero** — "Quero treinar" vs "Calcular minha perda"

---

## 🛠️ Manutenção

### Para atualizar depoimentos
Edite a seção `#depoimentos` no `index.html`. Estrutura de cada card:
```html
<div class="testi-card reveal">
  <p class="testi-text">"Depoimento aqui."</p>
  <div class="testi-author">
    <div class="testi-avatar">X</div>
    <div class="testi-author-info">
      <span class="testi-author-name">NOME</span>
      <span class="testi-author-role">Cargo · Clínica</span>
    </div>
  </div>
</div>
```

### Para adicionar mais FAQs
Edite a seção `#faq`. Estrutura:
```html
<div class="faq-item">
  <button class="faq-q cinzel">PERGUNTA EM CAIXA ALTA?</button>
  <div class="faq-a">
    <div class="faq-a-inner">
      <p>Resposta aqui. Pode usar <strong>negrito</strong>.</p>
    </div>
  </div>
</div>
```

### Para ajustar o cálculo da calculadora
Edite `js/calculator.js`, função `calcular()`. A premissa atual é **+20 pontos percentuais** de conversão após RAP — ajuste conforme dados reais.

---

## 📞 Suporte técnico

Dúvidas sobre o código: contato@bizzia.com.br

---

**BIZZ.IA Intelligence Ecosystem** · Sinop-MT · 2026
*Construído por Claude em parceria com Dr. Marcus Carvalho*
