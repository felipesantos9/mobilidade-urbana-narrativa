import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import conteudo from '../../content/cenas/onibus.yaml';
import { dadosCaminho } from '../caminhos.js';

export const id = 'onibus';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mapRange = (v, min, max) => clamp((v - min) / (max - min));

export function montar(el) {
  el.innerHTML = `
    <div class="pin">
      <div class="pin-topo">
        <span><b class="js-indice"></b> <span class="js-topo-esq"></span></span>
        <span class="js-topo-dir"></span>
      </div>
      <div class="pin-centro">
        <div class="despertar-palco">
          <div class="faixa-rebobinar js-rebobinar"></div>
          <h2 class="titulo-cena js-titulo"></h2>

          <div class="dialogo-caixa" style="border-left-color: var(--azul)">
            <div class="dialogo-linha ativa">
              <div class="dialogo-voz dialogo-voz--onibus js-voz"></div>
              <div class="dialogo-texto js-fala"></div>
            </div>
          </div>

          <div class="despertar-duplo">
            <div class="despertar-pov">
              <img class="js-foto-final" loading="lazy" />
              <div class="despertar-palpebra js-palpebra" aria-hidden="true"></div>
            </div>

            <div class="onibus-corredor" aria-label="Ônibus urbano entra na faixa exclusiva reunindo passageiros">
              <svg class="svg-ajuste" viewBox="0 0 900 200" preserveAspectRatio="xMidYMid meet">
                <rect x="0" y="34" width="900" height="132" fill="var(--azul)" opacity="0.1" />
                <line x1="0" y1="34" x2="900" y2="34" stroke="var(--azul)" stroke-width="3" />
                <line x1="0" y1="166" x2="900" y2="166" stroke="var(--azul)" stroke-width="3" />
                <g class="js-faixas-bus" stroke="var(--faixa)" stroke-width="2" stroke-dasharray="18 18">
                  <line x1="-180" y1="100" x2="1280" y2="100" />
                </g>
                <g class="js-pontos" fill="var(--sirene)">
                  <circle cx="150" cy="56" r="5" />
                  <circle cx="215" cy="144" r="5" />
                  <circle cx="275" cy="70" r="5" />
                  <circle cx="335" cy="132" r="5" />
                  <circle cx="395" cy="60" r="5" />
                  <circle cx="455" cy="142" r="5" />
                  <circle cx="515" cy="72" r="5" />
                  <circle cx="580" cy="130" r="5" />
                  <circle cx="645" cy="64" r="5" />
                  <circle cx="710" cy="136" r="5" />
                </g>
                <g class="js-bus" transform="translate(-360, 52)">
                  <rect x="0" y="0" width="160" height="96" rx="10" fill="var(--azul)" stroke="var(--osso)" stroke-width="2.5" />
                  <rect x="160" y="10" width="22" height="76" fill="var(--osso)" opacity="0.7" />
                  <rect x="182" y="0" width="196" height="96" rx="12" fill="var(--azul)" stroke="var(--osso)" stroke-width="2.5" />
                  <rect x="0" y="66" width="160" height="10" fill="var(--ambar)" />
                  <rect x="182" y="66" width="196" height="10" fill="var(--ambar)" />
                  <rect x="14" y="14" width="132" height="42" rx="4" fill="var(--fundo)" opacity="0.88" />
                  <rect x="196" y="14" width="150" height="42" rx="4" fill="var(--fundo)" opacity="0.88" />
                  <rect x="354" y="14" width="16" height="48" rx="3" fill="var(--fundo)" opacity="0.88" />
                  <rect x="374" y="70" width="6" height="12" fill="var(--ambar)" />
                  <g fill="var(--osso)" opacity="0.85">
                    <circle cx="34" cy="34" r="6" />
                    <circle cx="58" cy="34" r="6" />
                    <circle cx="82" cy="34" r="6" />
                    <circle cx="106" cy="34" r="6" />
                    <circle cx="130" cy="34" r="6" />
                    <circle cx="216" cy="34" r="6" />
                    <circle cx="242" cy="34" r="6" />
                    <circle cx="268" cy="34" r="6" />
                    <circle cx="294" cy="34" r="6" />
                    <circle cx="320" cy="34" r="6" />
                  </g>
                  <circle cx="48" cy="96" r="13" fill="var(--osso)" />
                  <circle cx="130" cy="96" r="13" fill="var(--osso)" />
                  <circle cx="236" cy="96" r="13" fill="var(--osso)" />
                  <circle cx="332" cy="96" r="13" fill="var(--osso)" />
                </g>
              </svg>
            </div>
          </div>

          <div class="frases-virada">
            <div>
              <div class="frase-tag js-antigo-tag"></div>
              <div class="frase-linha" style="color: var(--osso-suave)">
                <span class="js-antigo-frase"></span>
                <span class="frase-risco js-risco" aria-hidden="true"></span>
              </div>
            </div>
            <div>
              <div class="frase-tag js-novo-tag"></div>
              <div class="frase-linha frase-nova js-novo-frase"></div>
            </div>
          </div>

          <p class="fechamento-fontes js-fontes"></p>
        </div>
      </div>
      <div class="pin-rodape">
        <span class="js-rodape-esq"></span>
        <span class="js-rodape-dir"></span>
      </div>
    </div>`;

  el.querySelector('.js-indice').textContent = conteudo.indice;
  el.querySelector('.js-topo-dir').textContent = conteudo.topo_dir;
  el.querySelector('.js-rebobinar').textContent = conteudo.faixa_rebobinar;
  el.querySelector('.js-titulo').textContent = conteudo.titulo;
  el.querySelector('.js-antigo-tag').textContent = conteudo.antigo_tag;
  el.querySelector('.js-antigo-frase').textContent = conteudo.antigo_frase;
  el.querySelector('.js-novo-tag').textContent = conteudo.novo_tag;
  el.querySelector('.js-novo-frase').textContent = conteudo.novo_frase;
  el.querySelector('.js-fontes').textContent = conteudo.fontes;
  el.querySelector('.js-rodape-esq').textContent = conteudo.rodape_esq;
  el.querySelector('.js-rodape-dir').textContent = conteudo.estados[0];

  const img = el.querySelector('.js-foto-final');
  img.alt = conteudo.alt_imagem;

  const sincronizar = (caminho) => {
    el.querySelector('.js-topo-esq').textContent = caminho.despertarTopo;
    el.querySelector('.js-voz').textContent = caminho.despertarVoz;
    el.querySelector('.js-fala').textContent = caminho.despertarFala;
    img.src = caminho.fotoDespertar;
  };
  sincronizar(dadosCaminho());
  window.addEventListener('caminho:mudou', (e) => sincronizar(e.detail));
}

export function animar(el, { reduzido }) {
  const q = gsap.utils.selector(el);
  const busEl = q('.js-bus')[0];
  const faixasEl = q('.js-faixas-bus')[0];
  const riscoEl = q('.js-risco')[0];
  const novaEl = q('.js-novo-frase')[0];
  const palpebraEl = q('.js-palpebra')[0];
  const fotoEl = q('.js-foto-final')[0];
  const rodapeEl = q('.js-rodape-dir')[0];
  const pontos = q('.js-pontos circle');
  const origens = pontos.map((c) => ({
    x: Number(c.getAttribute('cx')),
    y: Number(c.getAttribute('cy')),
  }));

  if (reduzido) {
    busEl.setAttribute('transform', 'translate(260, 52)');
    pontos.forEach((c) => c.setAttribute('opacity', '0'));
    riscoEl.style.transform = 'scaleX(1)';
    novaEl.style.opacity = '1';
    palpebraEl.style.opacity = '0';
    rodapeEl.textContent = conteudo.estados[1];
    return;
  }

  return ScrollTrigger.create({
    trigger: el,
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    onUpdate: ({ progress: p }) => {
      const acordar = mapRange(p, 0, 0.4);
      palpebraEl.style.opacity = (1 - acordar).toFixed(3);
      fotoEl.style.filter = `blur(${((1 - acordar) * 5).toFixed(1)}px)`;
      fotoEl.style.transform = `scale(${(1.08 - acordar * 0.08).toFixed(3)})`;

      const entrada = mapRange(p, 0.05, 0.58);
      const suavizado = 1 - Math.pow(1 - entrada, 3);
      const busX = -360 + suavizado * 620;
      busEl.setAttribute('transform', `translate(${busX.toFixed(1)}, 52)`);
      faixasEl.setAttribute('transform', `translate(${(-(p * 220) % 36).toFixed(1)}, 0)`);

      const reunir = mapRange(p, 0.1, 0.55);
      pontos.forEach((c, i) => {
        const o = origens[i];
        c.setAttribute('cx', (o.x + (busX + 200 - o.x) * reunir).toFixed(1));
        c.setAttribute('cy', (o.y + (100 - o.y) * reunir).toFixed(1));
        c.setAttribute('opacity', (1 - reunir).toFixed(2));
      });

      riscoEl.style.transform = `scaleX(${mapRange(p, 0.45, 0.7).toFixed(3)})`;
      novaEl.style.opacity = (0.25 + mapRange(p, 0.52, 0.78) * 0.75).toFixed(3);
      rodapeEl.textContent = p < 0.35 ? conteudo.estados[0] : conteudo.estados[1];
    },
  });
}
