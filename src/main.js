import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import historia from '../content/historia.yaml';
import * as abertura from './cenas/abertura.js';
import * as moto from './cenas/moto.js';
import * as impacto from './cenas/impacto.js';
import * as escala from './cenas/escala.js';
import * as onibus from './cenas/onibus.js';
import { CAMINHOS, aplicarCaminho, caminhoAtual } from './caminhos.js';
import './styles/tokens.css';
import './styles/base.css';

gsap.registerPlugin(ScrollTrigger);

const cenas = { abertura, moto, impacto, escala, onibus };
const app = document.querySelector('#app');

const caminhoInicial = new URLSearchParams(window.location.search).get('caminho');
if (caminhoInicial) {
  document.documentElement.dataset.caminho = caminhoInicial;
}

const barra = document.querySelector('#caminhoBarra');
if (barra) {
  const grupo = document.createElement('div');
  grupo.className = 'caminho-barra__grupo';
  const botoes = [];

  const sincronizarBotoes = (ativo) => {
    for (const btn of botoes) {
      btn.setAttribute('aria-pressed', String(btn.dataset.caminho === ativo));
    }
  };

  for (const caminho of CAMINHOS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'caminho-btn';
    btn.dataset.caminho = caminho.id;
    btn.textContent = caminho.rotulo;
    btn.addEventListener('click', () => {
      aplicarCaminho(caminho.id);
      sincronizarBotoes(caminho.id);
    });
    botoes.push(btn);
    grupo.append(btn);
  }

  const ocultar = document.createElement('button');
  ocultar.type = 'button';
  ocultar.className = 'caminho-btn';
  ocultar.textContent = 'Ocultar';

  const reabrir = document.createElement('button');
  reabrir.type = 'button';
  reabrir.className = 'caminho-reabrir';
  reabrir.textContent = 'Caminhos';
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
  sincronizarBotoes(caminhoAtual());
}

for (const { id, altura } of historia.cenas) {
  const el = document.createElement('section');
  el.className = 'cena';
  el.id = id;
  el.style.setProperty('--altura', altura);
  cenas[id].montar(el);
  app.append(el);
}

if (!CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')) {
  const atualizarProgresso = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    document.documentElement.style.setProperty('--scroll-progresso', p.toFixed(4));
  };
  window.addEventListener('scroll', atualizarProgresso, { passive: true });
  atualizarProgresso();
}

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
