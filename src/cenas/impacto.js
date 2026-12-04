import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import conteudo from '../../content/cenas/impacto.yaml';
import { dadosCaminho } from '../caminhos.js';

export const id = 'impacto';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mapRange = (v, min, max) => clamp((v - min) / (max - min));
const fmt = (n) => Math.round(n).toLocaleString('pt-BR');

export function montar(el) {
  el.classList.add('cena-pov');
  el.innerHTML = `
    <div class="pin">
      <div class="impacto-veu js-veu" aria-hidden="true"></div>
      <svg class="viseira-trinca js-trinca" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
        <path d="M520,260 L410,120 M520,260 L660,150 M520,260 L720,340 M520,260 L340,390 M520,260 L480,520" stroke="rgba(239,236,230,0.45)" stroke-width="1.5" fill="none" />
      </svg>
      <div class="pin-foto" aria-hidden="true">
        <img class="js-foto" alt="" loading="lazy" />
      </div>
      <div class="pin-topo">
        <span><b class="js-indice"></b> <span class="js-topo-esq"></span></span>
        <span class="js-topo-dir"></span>
      </div>
      <div class="pin-centro">
        <div class="impacto-palco js-palco">
          <div class="impacto-pista" aria-label="Frenagem e ponto de impacto acionando o 192">
            <svg class="svg-ajuste" viewBox="0 0 900 180" preserveAspectRatio="xMidYMid meet">
              <line x1="0" y1="90" x2="900" y2="90" stroke="var(--faixa)" stroke-width="3" stroke-dasharray="24 20" />
              <g class="js-obstaculo" transform="translate(560, 12)">
                <rect x="0" y="0" width="136" height="62" rx="10" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
                <rect x="4" y="48" width="12" height="8" fill="var(--ambar)" />
              </g>
              <line class="js-freada" x1="220" y1="92" x2="480" y2="92" stroke="var(--osso)" stroke-width="4" stroke-dasharray="260" stroke-dashoffset="260" opacity="0.55" />
              <circle class="js-anel1" cx="520" cy="90" r="8" fill="none" stroke="var(--sirene)" stroke-width="3" opacity="0" />
              <circle class="js-anel2" cx="520" cy="90" r="8" fill="none" stroke="var(--ambar)" stroke-width="2" opacity="0" />
              <g class="js-moto" transform="translate(120, 90)">
                <rect x="-40" y="-6" width="24" height="12" rx="4" fill="var(--osso)" />
                <rect x="28" y="-6" width="24" height="12" rx="4" fill="var(--osso)" />
                <path d="M-28,-9 L22,-10 L38,-5 L38,5 L22,10 L-28,9 Z" fill="var(--sirene)" stroke="var(--osso)" stroke-width="2" />
                <circle cx="6" cy="0" r="9" fill="var(--fundo)" stroke="var(--osso)" stroke-width="2.5" />
              </g>
            </svg>
          </div>

          <div class="dialogo-caixa" style="border-left-color: var(--sirene)">
            <div class="dialogo-linha ativa">
              <div class="dialogo-voz dialogo-voz--alerta js-radio-voz"></div>
              <div class="dialogo-texto js-radio-fala"></div>
            </div>
          </div>

          <div class="samu-grade js-samu">
            <div>
              <h2 class="samu-numero js-feridos"></h2>
              <p class="samu-resumo js-resumo"></p>
            </div>
            <div class="garupa-bloco">
              <div class="js-sete-rotulo"></div>
              <div class="dez-faixa js-dez" role="img"></div>
              <div class="js-garupa-resumo"></div>
            </div>
          </div>
        </div>
      </div>
      <div class="pin-rodape">
        <span class="js-rodape-esq"></span>
        <span class="js-estado"></span>
      </div>
    </div>`;

  el.querySelector('.js-foto').src = conteudo.foto;
  el.querySelector('.js-indice').textContent = conteudo.indice;
  el.querySelector('.js-topo-dir').textContent = conteudo.topo_dir;
  el.querySelector('.js-radio-voz').textContent = conteudo.radio_voz;
  el.querySelector('.js-radio-fala').textContent = conteudo.radio_fala;
  el.querySelector('.js-feridos').textContent = fmt(conteudo.feridos_total);
  el.querySelector('.js-resumo').textContent = conteudo.resumo;
  el.querySelector('.js-sete-rotulo').textContent = conteudo.sete_rotulo;
  el.querySelector('.js-garupa-resumo').textContent = conteudo.garupa_resumo;
  el.querySelector('.js-rodape-esq').textContent = conteudo.rodape_esq;
  el.querySelector('.js-estado').textContent = conteudo.estados[0];

  const dez = el.querySelector('.js-dez');
  dez.setAttribute('aria-label', conteudo.sete_rotulo);
  for (let i = 1; i <= 10; i += 1) {
    const item = document.createElement('span');
    item.className = 'dez-item';
    item.textContent = String(i);
    dez.append(item);
  }

  const sincronizar = (caminho) => {
    el.querySelector('.js-topo-esq').textContent = caminho.impactoTopo;
  };
  sincronizar(dadosCaminho());
  window.addEventListener('caminho:mudou', (e) => sincronizar(e.detail));
}

export function animar(el, { reduzido }) {
  const q = gsap.utils.selector(el);
  const motoEl = q('.js-moto')[0];
  const obsEl = q('.js-obstaculo')[0];
  const freadaEl = q('.js-freada')[0];
  const anel1 = q('.js-anel1')[0];
  const anel2 = q('.js-anel2')[0];
  const veu = q('.js-veu')[0];
  const trinca = q('.js-trinca')[0];
  const palco = q('.js-palco')[0];
  const samu = q('.js-samu')[0];
  const feridosEl = q('.js-feridos')[0];
  const estadoEl = q('.js-estado')[0];
  const dezItens = q('.dez-item');

  if (reduzido) {
    motoEl.setAttribute('transform', 'translate(495, 90) rotate(-14)');
    obsEl.setAttribute('transform', 'translate(560, 54)');
    freadaEl.setAttribute('stroke-dashoffset', '0');
    anel1.setAttribute('opacity', '0.8');
    anel1.setAttribute('r', '34');
    trinca.style.opacity = '0.8';
    feridosEl.textContent = fmt(conteudo.feridos_total);
    estadoEl.textContent = conteudo.estados[2];
    dezItens.forEach((item, i) => item.classList.toggle('aceso', i < 7));
    return;
  }

  return ScrollTrigger.create({
    trigger: el,
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    onUpdate: ({ progress: p }) => {
      const aprox = mapRange(p, 0, 0.32);
      const pos = mapRange(p, 0.32, 0.55);
      motoEl.setAttribute(
        'transform',
        `translate(${(110 + aprox * 380 + pos * 14).toFixed(1)}, 90) rotate(${(-pos * 18).toFixed(1)})`,
      );
      obsEl.setAttribute(
        'transform',
        `translate(560, ${(12 + mapRange(p, 0.08, 0.32) * 44).toFixed(1)})`,
      );
      freadaEl.setAttribute('stroke-dashoffset', (260 * (1 - mapRange(p, 0.18, 0.38))).toFixed(1));

      const dist = Math.abs(p - 0.33);
      veu.style.opacity = (dist < 0.07 ? (1 - dist / 0.07) * 0.28 : 0).toFixed(3);
      trinca.style.opacity = mapRange(p, 0.31, 0.45).toFixed(2);

      const anelP = mapRange(p, 0.3, 0.56);
      anel1.setAttribute('r', (8 + anelP * 54).toFixed(1));
      anel1.setAttribute('opacity', (anelP > 0 ? (1 - anelP) * 0.95 : 0).toFixed(2));
      anel2.setAttribute('r', (8 + anelP * 32).toFixed(1));
      anel2.setAttribute('opacity', (anelP > 0 ? (1 - anelP * 0.7) * 0.7 : 0).toFixed(2));

      const abalo = dist < 0.04 ? Math.sin(p * 120) * 4 * (1 - dist / 0.04) : 0;
      palco.style.transform = `translate3d(${abalo.toFixed(1)}px, 0, 0)`;

      const rev = mapRange(p, 0.36, 0.62);
      samu.style.opacity = (0.15 + rev * 0.85).toFixed(3);
      samu.style.transform = `translateY(${((1 - rev) * 18).toFixed(1)}px)`;

      feridosEl.textContent = fmt(conteudo.feridos_total * mapRange(p, 0.36, 0.88));
      const acesos = Math.round(mapRange(p, 0.45, 0.92) * 7);
      dezItens.forEach((item, i) => item.classList.toggle('aceso', i < acesos));

      const estIdx = p < 0.3 ? 0 : p < 0.42 ? 1 : 2;
      estadoEl.textContent = conteudo.estados[estIdx];
    },
  });
}
