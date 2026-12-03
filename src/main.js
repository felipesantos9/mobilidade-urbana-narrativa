import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import historia from '../content/historia.yaml';
import * as abertura from './cenas/abertura.js';
import * as escalada from './cenas/escalada.js';
import * as samu from './cenas/samu.js';
import * as contraste from './cenas/contraste.js';
import * as coletivo from './cenas/coletivo.js';
import { TEMAS, aplicarTema, temaAtual } from './temas.js';
import './styles/tokens.css';
import './styles/base.css';

gsap.registerPlugin(ScrollTrigger);

const cenas = { abertura, escalada, samu, contraste, coletivo };
const app = document.querySelector('#app');

// Permite abrir direto em uma direção via ?tema=prontuario|grafia|plantao|fiel
const temaInicial = new URLSearchParams(window.location.search).get('tema');
if (temaInicial) {
  document.documentElement.dataset.tema = temaInicial;
}

// Monta a barra de alternância de direções (exclusiva para revisão na branch dev)
const barra = document.querySelector('#temaBarra');
if (barra) {
  const grupo = document.createElement('div');
  grupo.className = 'tema-barra__grupo';
  const botoes = [];

  const sincronizarBotoes = (ativo) => {
    for (const btn of botoes) {
      btn.setAttribute('aria-pressed', String(btn.dataset.tema === ativo));
    }
  };

  for (const tema of TEMAS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tema-btn';
    btn.dataset.tema = tema.id;
    btn.textContent = tema.rotulo;
    btn.addEventListener('click', () => {
      aplicarTema(tema.id);
      sincronizarBotoes(tema.id);
    });
    botoes.push(btn);
    grupo.append(btn);
  }

  const ocultar = document.createElement('button');
  ocultar.type = 'button';
  ocultar.className = 'tema-btn';
  ocultar.textContent = 'Ocultar barra';

  const reabrir = document.createElement('button');
  reabrir.type = 'button';
  reabrir.className = 'tema-reabrir';
  reabrir.textContent = 'Direções';
  reabrir.hidden = true;

  ocultar.addEventListener('click', () => {
    barra.classList.add('oculta');
    reabrir.hidden = false;
  });
  reabrir.addEventListener('click', () => {
    barra.classList.remove('oculta');
    reabrir.hidden = true;
  });

  barra.append(grupo, ocultar);
  document.body.append(reabrir);
  sincronizarBotoes(temaAtual());
}

for (const { id, altura } of historia.cenas) {
  const el = document.createElement('section');
  el.className = 'cena';
  el.id = id;
  el.style.setProperty('--altura', altura);
  cenas[id].montar(el);
  app.append(el);
}

// Fallback leve para barra de progresso em navegadores sem CSS Scroll-Driven Animations
if (!CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')) {
  const atualizarProgresso = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    document.documentElement.style.setProperty('--scroll-progresso', p.toFixed(4));
  };
  window.addEventListener('scroll', atualizarProgresso, { passive: true });
  atualizarProgresso();
}

// matchMedia desfaz e recria as timelines quando a preferência de movimento muda.
gsap.matchMedia().add(
  {
    reduzido: '(prefers-reduced-motion: reduce)',
    completo: '(prefers-reduced-motion: no-preference)',
  },
  ({ conditions }) => {
    for (const { id } of historia.cenas) {
      cenas[id].animar(document.getElementById(id), { reduzido: conditions.reduzido });
    }
  },
);
