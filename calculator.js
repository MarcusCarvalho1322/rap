/* ===========================================
   BIZZ.IA — Calculadora de Pacientes Perdidos
   Aplica metodologia CHOQUE → ESPELHO em código
   =========================================== */

(function() {
  'use strict';

  const inputLeads = document.getElementById('calc-leads');
  const inputTicket = document.getElementById('calc-ticket');
  const inputConversao = document.getElementById('calc-conversao');

  const resultValue = document.getElementById('calc-result-value');
  const resultAnnual = document.getElementById('calc-result-annual');
  const resultROI = document.getElementById('calc-roi');

  if (!inputLeads || !inputTicket || !inputConversao) return;

  // Formatador BRL
  const brl = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });

  const num = new Intl.NumberFormat('pt-BR');

  /**
   * Cálculo da perda mensal:
   *
   * Premissa: a recepção sem treinamento converte X% dos leads.
   * Uma recepção treinada (RAP) eleva conversão em pelo menos +25 pontos
   * percentuais sobre a base (referência conservadora baseada em programas
   * de capacitação comercial em serviços de saúde — Zendesk CX Trends 2025
   * + benchmarks de inside sales).
   *
   * Para a calculadora, usamos uma melhoria conservadora de +20 pontos
   * percentuais sobre a conversão atual (ou seja: se hoje converte 20%,
   * com RAP pode converter 40%). Esse delta vira PERDA não realizada.
   */
  function calcular() {
    const leads = parseFloat(inputLeads.value) || 0;
    const ticket = parseFloat(inputTicket.value) || 0;
    const conversaoAtual = parseFloat(inputConversao.value) || 0;

    // Sanidade: conversão entre 0 e 100
    const convNorm = Math.max(0, Math.min(100, conversaoAtual));

    // Conversão potencial com RAP: +20 pontos percentuais, teto em 75%
    const conversaoPotencial = Math.min(75, convNorm + 20);

    // Pacientes a mais por mês com RAP
    const pacientesPotenciais = leads * (conversaoPotencial / 100);
    const pacientesAtuais = leads * (convNorm / 100);
    const pacientesPerdidos = pacientesPotenciais - pacientesAtuais;

    // Valor mensal perdido
    const perdaMensal = pacientesPerdidos * ticket;

    // Valor anual
    const perdaAnual = perdaMensal * 12;

    // ROI sobre o tier Clínica (R$1.997)
    const investimento = 1997;
    const roi = perdaAnual > 0 ? Math.floor(perdaAnual / investimento) : 0;

    // Render
    resultValue.textContent = brl.format(perdaMensal);
    resultAnnual.textContent = brl.format(perdaAnual);
    resultROI.textContent = roi > 0 ? roi + 'x' : '—';

    // Esconder ROI se valores inválidos
    const roiPill = document.querySelector('.calc-roi');
    if (roiPill) {
      roiPill.style.display = (roi > 0 && perdaMensal > 0) ? 'inline-block' : 'none';
    }
  }

  // Listeners
  [inputLeads, inputTicket, inputConversao].forEach(function(input) {
    input.addEventListener('input', calcular);
    input.addEventListener('change', calcular);
    // Limpar valor 0 ao focar
    input.addEventListener('focus', function() {
      if (this.value === '0') this.value = '';
    });
    input.addEventListener('blur', function() {
      if (this.value === '') this.value = '0';
      calcular();
    });
  });

  // Cálculo inicial
  calcular();

})();
