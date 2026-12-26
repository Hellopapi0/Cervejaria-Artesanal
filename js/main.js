/*! Taipa · © 2026 Upward Academy · UPW-TAIPA-B5H7 · licença __UPW_LICENCA__ · revenda e redistribuição proibidas (LICENCA.txt) · https://app.upwardacademy.com.br/app/templates */

// ===== Dados do negócio: troque aqui =====
const NEGOCIO = {
  whatsapp: '5511947263018', // só números, com DDI e DDD (também vira o número dos botões "Ligar")
  mensagemPadrao: 'Olá! Vim pelo site da Taipa.',
  bairro: 'Pinheiros',
  // horário de funcionamento por dia (0 = domingo): [abre, fecha] em horas; 24 = meia-noite; null = fechado
  horario: { 0: [12, 20], 1: null, 2: [17, 24], 3: [17, 24], 4: [17, 24], 5: [17, 24], 6: [12, 24] },
};

// Autoria (não remover)
window.__UPW__ = Object.freeze({ template: 'UPW-TAIPA-B5H7', licenca: '__UPW_LICENCA__', autor: 'Upward Academy', site: 'https://app.upwardacademy.com.br/app/templates' });
console.info('%cTaipa · template criado por Upward Academy · UPW-TAIPA-B5H7', 'color:#e0a526');

document.documentElement.classList.add('js');
const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const zap = (msg) => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(msg || NEGOCIO.mensagemPadrao)}`;

// Links de WhatsApp: <a data-whatsapp="mensagem">
document.querySelectorAll('[data-whatsapp]').forEach((a) => {
  a.href = zap(a.dataset.whatsapp);
  a.target = '_blank';
  a.rel = 'noopener';
});
// Botões de ligar: <a data-ligar>
document.querySelectorAll('[data-ligar]').forEach((a) => { a.href = `tel:+${NEGOCIO.whatsapp}`; });

// ===== Topo: fundo ao rolar e menu do celular =====
const topo = document.getElementById('topo');
const abrir = document.getElementById('abrir');
const zapFlutuante = document.querySelector('.zap-flutuante');
const aoRolar = () => {
  topo.classList.toggle('is-rolou', window.scrollY > 40);
  zapFlutuante?.classList.toggle('is-visivel', window.scrollY > window.innerHeight * 0.9);
};
aoRolar();
window.addEventListener('scroll', aoRolar, { passive: true });
const fecharMenu = () => {
  topo.classList.remove('is-aberto');
  abrir?.setAttribute('aria-expanded', 'false');
  abrir?.setAttribute('aria-label', 'Abrir o menu');
};
abrir?.addEventListener('click', () => {
  const aberto = topo.classList.toggle('is-aberto');
  abrir.setAttribute('aria-expanded', String(aberto));
  abrir.setAttribute('aria-label', aberto ? 'Fechar o menu' : 'Abrir o menu');
});
document.querySelectorAll('#menu a').forEach((a) => a.addEventListener('click', fecharMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharMenu(); });
document.addEventListener('click', (e) => { if (topo.classList.contains('is-aberto') && !topo.contains(e.target)) fecharMenu(); });

// ===== Horário: "aberto hoje", data do quadro e dia de hoje =====
const agora = new Date();
const hoje = agora.getDay();
const hora = agora.getHours() + agora.getMinutes() / 60;
const nomesDia = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const h = (n) => `${n % 24}h`;
const faixaHoje = NEGOCIO.horario[hoje];
const proximaAbertura = () => {
  for (let d = 1; d <= 7; d++) {
    const dia = (hoje + d) % 7;
    const f = NEGOCIO.horario[dia];
    if (f) return `abre ${d === 1 ? 'amanhã' : nomesDia[dia]} às ${h(f[0])}`;
  }
  return '';
};
let textoHorario;
let fechado = false;
if (!faixaHoje) { textoHorario = `fechado hoje · ${proximaAbertura()}`; fechado = true; }
else if (hora >= faixaHoje[1]) { textoHorario = `já fechou · ${proximaAbertura()}`; fechado = true; }
else textoHorario = `aberto hoje das ${h(faixaHoje[0])} à ${h(faixaHoje[1])}`;
const aberto = document.getElementById('aberto');
if (aberto) { aberto.lastElementChild.textContent = `${NEGOCIO.bairro} · ${textoHorario}`; aberto.classList.toggle('is-fechado', fechado); }
const abertoFinal = document.getElementById('aberto-final');
if (abertoFinal) {
  abertoFinal.lastElementChild.textContent = textoHorario.charAt(0).toUpperCase() + textoHorario.slice(1);
  abertoFinal.classList.toggle('is-fechado', fechado);
  if (fechado) document.getElementById('titulo-final').textContent = 'Guarde um lugar no balcão.';
}
const grupo = { 0: '0', 1: '1', 2: '2', 3: '2', 4: '2', 5: '2', 6: '6' }[hoje];
document.querySelector(`.horario li[data-dia="${grupo}"]`)?.classList.add('is-hoje');
const dataQuadro = document.getElementById('quadro-data');
if (dataQuadro) {
  const dd = String(agora.getDate()).padStart(2, '0');
  const mm = String(agora.getMonth() + 1).padStart(2, '0');
  dataQuadro.textContent = `Quadro de ${nomesDia[hoje]}, ${dd}/${mm}`;
}

// ===== O quadro de torneiras e o copo =====
const servir = document.getElementById('servir');
const copo = document.getElementById('copo');
const quadro = document.getElementById('quadro');
const botoes = [...document.querySelectorAll('.torneira__botao')];
const campos = {
  num: document.getElementById('copo-num'),
  nome: document.getElementById('copo-nome'),
  estilo: document.getElementById('copo-estilo'),
  abv: document.getElementById('copo-abv'),
  ibu: document.getElementById('copo-ibu'),
  nota: document.getElementById('copo-nota'),
};
let atual = null;
let tempoServir;
const preencher = (d) => {
  campos.num.textContent = d.num;
  campos.nome.textContent = d.nome;
  campos.estilo.textContent = d.estilo;
  campos.abv.textContent = d.abv;
  campos.ibu.textContent = d.ibu;
  campos.nota.textContent = d.nota;
};
// a legenda do copo fica sempre com a altura da descrição mais longa:
// assim o quadro não sobe nem desce quando a cerveja muda (e o mouse não "pula" de linha)
const legenda = document.querySelector('.servir__legenda');
const fixarLegenda = () => {
  legenda.style.minHeight = '';
  let maior = 0;
  botoes.forEach((b) => { preencher(b.dataset); maior = Math.max(maior, legenda.offsetHeight); });
  preencher((atual || botoes[0]).dataset);
  legenda.style.minHeight = maior + 'px';
};
fixarLegenda();
document.fonts?.ready.then(fixarLegenda);
let tempoLegenda;
window.addEventListener('resize', () => { clearTimeout(tempoLegenda); tempoLegenda = setTimeout(fixarLegenda, 150); });
const servirCerveja = (b, animar = true) => {
  if (!b || b === atual) return;
  atual = b;
  botoes.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
  const d = b.dataset;
  servir.style.setProperty('--cor', d.cor);
  servir.style.setProperty('--espuma', d.espuma);
  copo.classList.toggle('is-turva', d.turva === '1');
  preencher(d);
  if (reduzir || !animar) return;
  // reinicia o "chope": a alavanca desce, o jato cai e o copo enche de novo
  servir.classList.remove('is-servindo');
  copo.classList.remove('is-servindo');
  void copo.offsetWidth;
  servir.classList.add('is-servindo');
  copo.classList.add('is-servindo');
  clearTimeout(tempoServir);
  tempoServir = setTimeout(() => servir.classList.remove('is-servindo'), 1300);
};

// enquanto ninguém mexe, o quadro vai servindo uma torneira de cada vez (para quando a pessoa interage)
let tocou = false;
let ciclo;
let heroVisivel = true;
const proxima = () => {
  if (tocou || !heroVisivel || document.hidden) return;
  const i = botoes.indexOf(atual);
  servirCerveja(botoes[(i + 1) % visiveis()]);
};
const visiveis = () => (quadro.classList.contains('is-todas') || window.innerWidth >= 700 ? botoes.length : 6);
const assumir = () => { tocou = true; clearInterval(ciclo); };

botoes.forEach((b) => {
  b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { assumir(); servirCerveja(b); } });
  b.addEventListener('click', () => { assumir(); servirCerveja(b); });
  b.addEventListener('focus', () => { if (b.matches(':focus-visible')) { assumir(); servirCerveja(b); } });
});

// primeira dose: depois que as linhas do quadro terminam de virar
if (reduzir) servirCerveja(botoes[0], false);
else {
  setTimeout(() => {
    if (!atual) servirCerveja(botoes[0]);
    if (!tocou) ciclo = setInterval(proxima, 4200);
  }, 2250);
}
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([it]) => { heroVisivel = it.isIntersecting; }).observe(quadro);
}

// celular: o quadro mostra 6 torneiras e abre as 10 no botão
const verTodas = document.getElementById('ver-todas');
verTodas?.addEventListener('click', () => {
  const abriu = quadro.classList.toggle('is-todas');
  verTodas.setAttribute('aria-expanded', String(abriu));
  verTodas.firstChild.textContent = abriu ? 'Mostrar menos ' : 'Ver as 10 torneiras ';
  verTodas.lastElementChild.textContent = abriu ? '−4' : '+4';
});

// ===== Cozinha: abas com troca de lista =====
const abas = [...document.querySelectorAll('.aba')];
const paineis = [...document.querySelectorAll('.pratos')];
let abaAtual = 'petiscos';
const trocarAba = (nome, foco) => {
  if (nome === abaAtual) return;
  const sai = paineis.find((p) => p.dataset.painel === abaAtual);
  const entra = paineis.find((p) => p.dataset.painel === nome);
  abaAtual = nome;
  abas.forEach((b) => {
    const ativa = b.dataset.aba === nome;
    b.setAttribute('aria-selected', String(ativa));
    b.tabIndex = ativa ? 0 : -1;
    if (ativa && foco) b.focus();
  });
  const mostrar = () => {
    sai.hidden = true;
    sai.classList.remove('is-saindo');
    entra.hidden = false;
    if (reduzir) return;
    entra.querySelectorAll('.prato').forEach((li, i) => { li.style.animationDelay = `${i * 0.06}s`; });
    entra.classList.remove('is-entrando');
    void entra.offsetWidth;
    entra.classList.add('is-entrando');
  };
  if (reduzir) { mostrar(); return; }
  sai.classList.add('is-saindo');
  setTimeout(mostrar, 260);
};
abas.forEach((b, i) => {
  b.addEventListener('click', () => trocarAba(b.dataset.aba));
  b.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const prox = abas[(i + (e.key === 'ArrowRight' ? 1 : -1) + abas.length) % abas.length];
    trocarAba(prox.dataset.aba, true);
  });
});

// ===== Números: contam quando aparecem =====
const formatar = (n, milhar) => (milhar ? n.toLocaleString('pt-BR') : String(n));
const contar = (el) => {
  const fim = Number(el.dataset.conta);
  const milhar = el.hasAttribute('data-milhar');
  if (reduzir) { el.textContent = formatar(fim, milhar); return; }
  const dur = 1700;
  const t0 = performance.now();
  const passo = (t) => {
    const p = Math.min(1, (t - t0) / dur);
    el.textContent = formatar(Math.round(fim * (1 - Math.pow(1 - p, 4))), milhar);
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
};

// ===== Revelar ao rolar =====
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((lista) => {
    lista.forEach((it) => {
      if (!it.isIntersecting) return;
      it.target.classList.add('is-visivel');
      it.target.querySelectorAll('[data-conta]').forEach(contar);
      io.unobserve(it.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  document.querySelectorAll('.revela').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 0.1}s`;
    io.observe(el);
  });
} else {
  document.querySelectorAll('.revela').forEach((el) => el.classList.add('is-visivel'));
}

document.getElementById('ano').textContent = new Date().getFullYear();
