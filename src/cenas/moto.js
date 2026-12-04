import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import conteudo from '../../content/cenas/moto.yaml';
import { dadosCaminho } from '../caminhos.js';

export const id = 'moto';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mapRange = (v, min, max) => clamp((v - min) / (max - min));
const fmt = (n) => Math.round(n).toLocaleString('pt-BR');

export function montar(el) {
  el.classList.add('cena-pov');
  el.innerHTML = `
    <div class="pin">
      <div class="viseira-mascara" aria-hidden="true"></div>
      <div class="pin-topo">
        <span><b class="js-indice"></b> <span class="js-topo-esq"></span></span>
        <span class="js-relogio"></span>
      </div>
      <div class="pin-centro">
        <div class="trajeto-grade">
          <h2 class="titulo-cena js-titulo"></h2>

          <div class="pov-janela">
            <img class="js-pov-foto" loading="lazy" />
            <div class="pov-evento js-evento"></div>
            <div class="painel-hud">
              <div>
                <div style="font-size: 9.5px; color: var(--osso-suave)">PAINEL · VELOCIDADE</div>
                <div class="painel-vel"><span class="js-vel"></span><small>km/h</small></div>
              </div>
              <div class="painel-odo">
                <span style="font-size: 9.5px; color: var(--osso-suave)">FROTA RECIFE (2022–25)</span>
                <strong class="js-frota"></strong>
              </div>
            </div>
          </div>

          <div class="planta-painel" aria-label="Planta viária sincronizada: moto e garupa no corredor">
            <svg class="svg-ajuste" viewBox="0 0 900 220" preserveAspectRatio="xMidYMid meet">
              <g class="js-faixas" stroke="var(--faixa)" stroke-width="3" stroke-dasharray="28 24">
                <line x1="-180" y1="74" x2="1280" y2="74" />
                <line x1="-180" y1="146" x2="1280" y2="146" />
              </g>
              <g class="js-carros-cima">
                <rect x="130" y="16" width="124" height="46" rx="8" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
                <rect x="415" y="16" width="132" height="46" rx="8" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
                <rect x="690" y="16" width="124" height="46" rx="8" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
              </g>
              <g class="js-carros-baixo">
                <rect x="70" y="158" width="126" height="46" rx="8" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
                <rect x="345" y="158" width="130" height="46" rx="8" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
                <rect x="625" y="158" width="132" height="46" rx="8" fill="var(--carro)" stroke="var(--carro-borda)" stroke-width="2" />
              </g>
              <g class="js-moto" transform="translate(95, 110)">
                <polygon points="56,-4 150,-26 150,26 56,4" fill="var(--ambar)" opacity="0.16" />
                <rect x="-40" y="-6" width="24" height="12" rx="4" fill="var(--osso)" />
                <rect x="30" y="-6" width="24" height="12" rx="4" fill="var(--osso)" />
                <path d="M-28,-9 L22,-10 L38,-5 L38,5 L22,10 L-28,9 Z" fill="var(--sirene)" stroke="var(--osso)" stroke-width="2" />
                <circle cx="6" cy="0" r="9" fill="var(--fundo)" stroke="var(--osso)" stroke-width="2.5" />
                <g class="js-garupa" opacity="0">
                  <circle cx="-16" cy="0" r="8.5" fill="var(--ambar)" stroke="var(--osso)" stroke-width="2" />
                </g>
              </g>
            </svg>
          </div>

          <div class="dialogo-caixa js-dialogos" aria-live="polite"></div>
        </div>
      </div>
      <div class="pin-rodape">
        <span class="js-rodape-esq"></span>
        <span class="js-estado"></span>
      </div>
    </div>`;

  el.querySelector('.js-indice').textContent = conteudo.indice;
  el.querySelector('.js-relogio').textContent = conteudo.relogio;
  el.querySelector('.js-titulo').textContent = conteudo.titulo;
  el.querySelector('.js-evento').textContent = conteudo.eventos[0];
  el.querySelector('.js-vel').textContent = String(conteudo.vel_inicio);
  el.querySelector('.js-frota').textContent = fmt(conteudo.frota_inicio);
  el.querySelector('.js-estado').textContent = conteudo.estados[0];

  const img = el.querySelector('.js-pov-foto');
  img.src = conteudo.foto;
  img.alt = conteudo.alt_foto;

  const dialogosEl = el.querySelector('.js-dialogos');
  const dadosEls = [];
  conteudo.dialogos.forEach((d, i) => {
    const wrap = document.createElement('div');
    wrap.className = i === 0 ? 'dialogo-linha ativa' : 'dialogo-linha';

    const voz = document.createElement('div');
    voz.className = d.alerta ? 'dialogo-voz dialogo-voz--alerta' : 'dialogo-voz';
    voz.textContent = d.voz;

    const texto = document.createElement('div');
    texto.className = 'dialogo-texto';
    texto.textContent = d.fala;

    const dado = document.createElement('div');
    dado.className = 'dialogo-dado';
    dado.textContent = d.dado;
    dadosEls.push(dado);

    wrap.append(voz, texto, dado);
    dialogosEl.append(wrap);
  });

  const sincronizar = (caminho) => {
    el.querySelector('.js-topo-esq').textContent = caminho.povTopo;
    el.querySelector('.js-rodape-esq').textContent = caminho.ocultarDadosNoPov
      ? conteudo.rodape_atos
      : conteudo.rodape_padrao;
    dadosEls.forEach((n) => {
      n.style.display = caminho.ocultarDadosNoPov ? 'none' : 'block';
    });
  };
  sincronizar(dadosCaminho());
  window.addEventListener('caminho:mudou', (e) => sincronizar(e.detail));
}

export function animar(el, { reduzido }) {
  const q = gsap.utils.selector(el);
  const povImg = q('.js-pov-foto')[0];
  const velEl = q('.js-vel')[0];
  const frotaEl = q('.js-frota')[0];
  const eventoEl = q('.js-evento')[0];
  const estadoEl = q('.js-estado')[0];
  const motoEl = q('.js-moto')[0];
  const garupaEl = q('.js-garupa')[0];
  const faixasEl = q('.js-faixas')[0];
  const cimaEl = q('.js-carros-cima')[0];
  const baixoEl = q('.js-carros-baixo')[0];
  const linhas = q('.dialogo-linha');

  if (reduzido) {
    povImg.style.transform = 'scale(1.06)';
    velEl.textContent = String(conteudo.vel_fim);
    frotaEl.textContent = fmt(conteudo.frota_fim);
    motoEl.setAttribute('transform', 'translate(540, 110)');
    garupaEl.setAttribute('opacity', '1');
    estadoEl.textContent = conteudo.estados[2];
    return;
  }

  return ScrollTrigger.create({
    trigger: el,
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    onUpdate: ({ progress: p }) => {
      const zoom = 1 + p * 0.24;
      const swayX = Math.sin(p * Math.PI * 3) * 10;
      const lean = Math.sin(p * Math.PI * 3) * 1.8;
      povImg.style.transform = `scale(${zoom.toFixed(3)}) translateX(${swayX.toFixed(1)}px) rotate(${lean.toFixed(2)}deg)`;

      velEl.textContent = String(
        Math.round(conteudo.vel_inicio + (conteudo.vel_fim - conteudo.vel_inicio) * p),
      );
      frotaEl.textContent = fmt(
        conteudo.frota_inicio + (conteudo.frota_fim - conteudo.frota_inicio) * p,
      );

      const tdX = 95 + p * 620;
      motoEl.setAttribute(
        'transform',
        `translate(${tdX.toFixed(1)}, ${(110 + Math.sin(p * Math.PI * 4) * 3).toFixed(1)})`,
      );
      faixasEl.setAttribute('transform', `translate(${(-(p * 360) % 52).toFixed(1)}, 0)`);
      cimaEl.setAttribute(
        'transform',
        `translate(${(-p * 85).toFixed(1)}, ${(p * 10).toFixed(1)})`,
      );
      baixoEl.setAttribute(
        'transform',
        `translate(${(-p * 65).toFixed(1)}, ${(-p * 10).toFixed(1)})`,
      );
      garupaEl.setAttribute('opacity', mapRange(p, 0.38, 0.58).toFixed(2));

      const idx = p < 0.36 ? 0 : p < 0.72 ? 1 : 2;
      eventoEl.textContent = conteudo.eventos[idx];
      estadoEl.textContent = conteudo.estados[idx];
      linhas.forEach((l, i) => l.classList.toggle('ativa', i === idx));
    },
  });
}
