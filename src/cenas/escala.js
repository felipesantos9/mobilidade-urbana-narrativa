import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import conteudo from '../../content/cenas/escala.yaml';

export const id = 'escala';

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
        <div class="escala-palco">
          <div>
            <h2 class="titulo-cena js-titulo"></h2>
            <div class="escala-abas js-abas" role="group"></div>
          </div>
          <div class="escala-topo">
            <div>
              <div class="escala-num escala-num--moto js-moto-val"></div>
              <div class="escala-desc js-moto-desc"></div>
            </div>
            <div class="escala-razao js-razao"></div>
            <div>
              <div class="escala-num escala-num--onibus js-onibus-val"></div>
              <div class="escala-desc js-onibus-desc"></div>
            </div>
          </div>
          <div class="escala-matriz js-matriz" aria-live="polite"></div>
          <p class="escala-nota js-nota"></p>
        </div>
      </div>
      <div class="pin-rodape">
        <span class="js-rodape-esq"></span>
        <span class="js-progresso-escala"></span>
      </div>
    </div>`;

  el.querySelector('.js-indice').textContent = conteudo.indice;
  el.querySelector('.js-topo-esq').textContent = conteudo.topo_esq;
  el.querySelector('.js-topo-dir').textContent = conteudo.topo_dir;
  el.querySelector('.js-titulo').textContent = conteudo.titulo;
  el.querySelector('.js-nota').textContent = conteudo.nota;
  el.querySelector('.js-rodape-esq').textContent = conteudo.rodape_esq;

  const abasEl = el.querySelector('.js-abas');
  const botoes = [];

  const selecionar = (recorte) => {
    el._recorteAtivo = recorte;
    el.querySelector('.js-moto-val').textContent = recorte.moto_val;
    el.querySelector('.js-moto-desc').textContent = recorte.moto_desc;
    el.querySelector('.js-razao').textContent = recorte.razao;
    el.querySelector('.js-onibus-val').textContent = recorte.onibus_val;
    el.querySelector('.js-onibus-desc').textContent = recorte.onibus_desc;

    const frag = document.createDocumentFragment();
    const pontos = [];
    for (let i = 0; i < recorte.moto_n; i += 1) {
      const s = document.createElement('span');
      s.className = 'escala-ponto';
      frag.append(s);
      pontos.push(s);
    }
    for (let i = 0; i < recorte.onibus_n; i += 1) {
      const s = document.createElement('span');
      s.className = 'escala-ponto escala-ponto--onibus';
      frag.append(s);
      pontos.push(s);
    }
    el._pontos = pontos;
    el.querySelector('.js-matriz').replaceChildren(frag);

    for (const btn of botoes) {
      btn.setAttribute('aria-pressed', String(btn.dataset.id === recorte.id));
    }
    if (el._aplicarProgresso) el._aplicarProgresso(el._ultimoProgresso ?? 1);
  };

  for (const r of conteudo.recortes) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'escala-aba';
    btn.dataset.id = r.id;
    btn.textContent = r.rotulo;
    btn.addEventListener('click', () => selecionar(r));
    botoes.push(btn);
    abasEl.append(btn);
  }

  selecionar(conteudo.recortes[0]);
}

export function animar(el, { reduzido }) {
  const q = gsap.utils.selector(el);
  const notaEl = q('.js-nota')[0];
  const statusEl = q('.js-progresso-escala')[0];

  const aplicarProgresso = (p) => {
    el._ultimoProgresso = p;
    const pontos = el._pontos || [];
    const rec = el._recorteAtivo || conteudo.recortes[0];
    const visiveis = reduzido ? pontos.length : Math.round(mapRange(p, 0.04, 0.78) * pontos.length);
    pontos.forEach((pt, i) => pt.classList.toggle('ativo', i < visiveis));
    const motoVis = Math.min(rec.moto_n, visiveis);
    const busVis = visiveis >= pontos.length ? rec.onibus_n : 0;
    statusEl.textContent = `${motoVis} / ${rec.moto_n} motociclistas vs ${busVis} ônibus`;
    notaEl.style.opacity = reduzido ? '1' : (0.35 + mapRange(p, 0.62, 0.92) * 0.65).toFixed(3);
  };

  el._aplicarProgresso = aplicarProgresso;

  if (reduzido) {
    aplicarProgresso(1);
    return;
  }

  aplicarProgresso(0);
  return ScrollTrigger.create({
    trigger: el,
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    onUpdate: ({ progress }) => aplicarProgresso(progress),
  });
}
