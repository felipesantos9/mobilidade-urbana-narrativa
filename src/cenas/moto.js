import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import conteudo from '../../content/cenas/moto.yaml';
import { dadosTema } from '../temas.js';

export const id = 'moto';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mapRange = (v, min, max) => clamp((v - min) / (max - min));
const fmt = (n) => Math.round(n).toLocaleString('pt-BR');

export function montar(el) {
  el.innerHTML = `
    <div class="pin">
      <div class="pin-foto" aria-hidden="true">
        <img class="js-foto" alt="" loading="lazy" />
      </div>
      <div class="pin-topo">
        <span><b class="js-indice"></b> <span class="js-topo-esq"></span></span>
        <span class="js-topo-dir"></span>
      </div>
      <div class="pin-centro">
        <div class="corredor-grade">
          <div class="corredor-cabeca">
            <h2 class="titulo-cena js-titulo"></h2>
            <div class="odometro">
              <div class="odometro__num js-frota"></div>
              <div class="odometro__sub js-ano"></div>
            </div>
          </div>

          <div class="pista-janela" aria-label="Moto avançando no corredor entre carros conforme o scroll">
            <svg class="pista-svg" viewBox="0 0 900 320" preserveAspectRatio="xMidYMid meet">
              <g class="js-faixas" stroke="var(--faixa)" stroke-width="4" stroke-dasharray="34 28">
                <line x1="-180" y1="108" x2="1280" y2="108" />
                <line x1="-180" y1="212" x2="1280" y2="212" />
              </g>
              <line x1="0" y1="20" x2="900" y2="20" stroke="var(--ambar)" stroke-width="3" opacity="0.7" />
              <line x1="0" y1="300" x2="900" y2="300" stroke="var(--ambar)" stroke-width="3" opacity="0.7" />

              <g class="js-carros-cima">
                <rect x="130" y="34" width="128" height="58" rx="10" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
                <rect x="242" y="42" width="6" height="14" fill="var(--sirene)" opacity="0.85" />
                <rect x="242" y="70" width="6" height="14" fill="var(--sirene)" opacity="0.85" />
                <rect x="410" y="34" width="136" height="58" rx="10" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
                <rect x="530" y="42" width="6" height="14" fill="var(--sirene)" opacity="0.85" />
                <rect x="530" y="70" width="6" height="14" fill="var(--sirene)" opacity="0.85" />
                <rect x="680" y="34" width="128" height="58" rx="10" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
                <rect x="792" y="42" width="6" height="14" fill="var(--sirene)" opacity="0.85" />
                <rect x="792" y="70" width="6" height="14" fill="var(--sirene)" opacity="0.85" />
              </g>

              <g class="js-carros-baixo">
                <rect x="60" y="228" width="132" height="58" rx="10" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
                <rect x="176" y="236" width="6" height="14" fill="var(--sirene)" opacity="0.85" />
                <rect x="176" y="264" width="6" height="14" fill="var(--sirene)" opacity="0.85" />
                <rect x="330" y="228" width="134" height="58" rx="10" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
                <rect x="448" y="236" width="6" height="14" fill="var(--sirene)" opacity="0.85" />
                <rect x="448" y="264" width="6" height="14" fill="var(--sirene)" opacity="0.85" />
                <rect x="615" y="228" width="138" height="58" rx="10" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
                <rect x="737" y="236" width="6" height="14" fill="var(--sirene)" opacity="0.85" />
                <rect x="737" y="264" width="6" height="14" fill="var(--sirene)" opacity="0.85" />
              </g>

              <g class="js-rastro" stroke="var(--sirene)" stroke-width="2.5" stroke-linecap="round" opacity="0">
                <line x1="20" y1="150" x2="90" y2="150" />
                <line x1="0" y1="162" x2="78" y2="162" />
                <line x1="30" y1="174" x2="88" y2="174" />
              </g>

              <g class="js-moto" transform="translate(95, 160)">
                <polygon points="62,-5 170,-34 170,34 62,5" fill="var(--ambar)" opacity="0.16" />
                <rect x="-46" y="-7" width="28" height="14" rx="5" fill="var(--osso)" />
                <rect x="34" y="-7" width="28" height="14" rx="5" fill="var(--osso)" />
                <path d="M-32,-10 L26,-11 L44,-6 L44,6 L26,11 L-32,10 Z" fill="var(--sirene)" stroke="var(--osso)" stroke-width="2" />
                <line x1="32" y1="-22" x2="32" y2="22" stroke="var(--osso)" stroke-width="4" stroke-linecap="round" />
                <rect x="-46" y="-4" width="5" height="8" fill="var(--sirene)" />
                <ellipse cx="4" cy="0" rx="14" ry="16" fill="var(--osso)" />
                <circle cx="9" cy="0" r="10" fill="var(--fundo)" stroke="var(--osso)" stroke-width="2.5" />
                <g class="js-garupa" opacity="0">
                  <ellipse cx="-20" cy="0" rx="12" ry="15" fill="var(--osso)" />
                  <circle cx="-17" cy="0" r="9.5" fill="var(--ambar)" stroke="var(--osso)" stroke-width="2" />
                </g>
              </g>
            </svg>
          </div>

          <div class="corredor-falas js-falas"></div>
        </div>
      </div>
      <div class="pin-rodape">
        <span class="js-rodape-esq"></span>
        <span class="js-estado"></span>
      </div>
    </div>`;

  el.querySelector('.js-indice').textContent = conteudo.indice;
  el.querySelector('.js-topo-esq').textContent = conteudo.topo_esq;
  el.querySelector('.js-topo-dir').textContent = conteudo.topo_dir;
  el.querySelector('.js-titulo').textContent = conteudo.titulo;
  el.querySelector('.js-frota').textContent = fmt(conteudo.frota_inicio);
  el.querySelector('.js-ano').textContent = `${conteudo.rotulo_frota} ${conteudo.anos[0]}`;
  el.querySelector('.js-rodape-esq').textContent = conteudo.rodape_esq;
  el.querySelector('.js-estado').textContent = conteudo.estados[0];

  const falasEl = el.querySelector('.js-falas');
  conteudo.falas.forEach((txt, i) => {
    const p = document.createElement('p');
    p.className = i === 0 ? 'corredor-fala ativa' : 'corredor-fala';
    p.textContent = txt;
    falasEl.append(p);
  });

  const foto = el.querySelector('.js-foto');
  const sincronizar = (tema) => {
    foto.src = tema.imagens.moto;
  };
  sincronizar(dadosTema());
  window.addEventListener('tema:mudou', (e) => sincronizar(e.detail));
}

export function animar(el, { reduzido }) {
  const q = gsap.utils.selector(el);
  const motoEl = q('.js-moto')[0];
  const garupaEl = q('.js-garupa')[0];
  const rastroEl = q('.js-rastro')[0];
  const faixasEl = q('.js-faixas')[0];
  const cimaEl = q('.js-carros-cima')[0];
  const baixoEl = q('.js-carros-baixo')[0];
  const frotaEl = q('.js-frota')[0];
  const anoEl = q('.js-ano')[0];
  const estadoEl = q('.js-estado')[0];
  const falas = q('.corredor-fala');

  if (reduzido) {
    motoEl.setAttribute('transform', 'translate(540, 160)');
    garupaEl.setAttribute('opacity', '1');
    rastroEl.setAttribute('opacity', '0.7');
    frotaEl.textContent = fmt(conteudo.frota_fim);
    anoEl.textContent = `${conteudo.rotulo_frota} ${conteudo.anos[3]}`;
    estadoEl.textContent = conteudo.estados[2];
    return;
  }

  return ScrollTrigger.create({
    trigger: el,
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    onUpdate: ({ progress: p }) => {
      const motoX = 95 + p * 630;
      const osc = Math.sin(p * Math.PI * 5) * 4 * (1 - p * 0.4);
      motoEl.setAttribute('transform', `translate(${motoX.toFixed(1)}, ${(160 + osc).toFixed(1)})`);

      const dash = -(p * 380) % 62;
      faixasEl.setAttribute('transform', `translate(${dash.toFixed(1)}, 0)`);

      const aperto = p * 14;
      cimaEl.setAttribute('transform', `translate(${(-p * 95).toFixed(1)}, ${aperto.toFixed(1)})`);
      baixoEl.setAttribute(
        'transform',
        `translate(${(-p * 70).toFixed(1)}, ${(-aperto).toFixed(1)})`,
      );

      garupaEl.setAttribute('opacity', mapRange(p, 0.42, 0.62).toFixed(2));
      rastroEl.setAttribute('opacity', mapRange(p, 0.15, 0.7).toFixed(2));
      rastroEl.setAttribute('transform', `translate(${(motoX - 115).toFixed(1)}, 0)`);

      const frota = conteudo.frota_inicio + (conteudo.frota_fim - conteudo.frota_inicio) * p;
      const anoIdx = Math.min(conteudo.anos.length - 1, Math.floor(p * conteudo.anos.length));
      frotaEl.textContent = fmt(frota);
      anoEl.textContent = `${conteudo.rotulo_frota} ${conteudo.anos[anoIdx]}`;

      const idx = p < 0.36 ? 0 : p < 0.7 ? 1 : 2;
      estadoEl.textContent = conteudo.estados[idx];
      falas.forEach((f, i) => f.classList.toggle('ativa', i === idx));
    },
  });
}
