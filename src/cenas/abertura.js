import { gsap } from 'gsap';
import conteudo from '../../content/cenas/abertura.yaml';
import { dadosTema } from '../temas.js';

export const id = 'abertura';

export function montar(el) {
  el.innerHTML = `
    <div class="pin">
      <div class="pin-foto" aria-hidden="true">
        <img class="js-foto" alt="" fetchpriority="high" />
      </div>
      <div class="pin-topo">
        <span><b class="js-indice"></b> <span class="js-topo-esq"></span></span>
        <span class="js-etiqueta"></span>
      </div>
      <div class="pin-centro">
        <div class="abertura-palco">
          <h1 class="abertura-numero"></h1>
          <p class="abertura-chamada"></p>
          <div class="abertura-trilho" aria-hidden="true">
            <div class="abertura-trilho__barra"></div>
          </div>
          <p class="abertura-dica"></p>
        </div>
      </div>
      <div class="pin-rodape">
        <span class="js-rodape-esq"></span>
        <span class="js-rodape-dir"></span>
      </div>
    </div>`;

  el.querySelector('.js-indice').textContent = conteudo.indice;
  el.querySelector('.js-topo-esq').textContent = conteudo.topo_esq;
  el.querySelector('.abertura-numero').textContent = conteudo.numero;
  el.querySelector('.abertura-chamada').textContent = conteudo.chamada;
  el.querySelector('.abertura-dica').textContent = conteudo.dica_scroll;
  el.querySelector('.js-rodape-esq').textContent = conteudo.rodape_esq;
  el.querySelector('.js-rodape-dir').textContent = conteudo.rodape_dir;

  const foto = el.querySelector('.js-foto');
  const etiqueta = el.querySelector('.js-etiqueta');
  const sincronizar = (tema) => {
    foto.src = tema.imagens.abertura;
    etiqueta.textContent = tema.etiqueta;
  };
  sincronizar(dadosTema());
  window.addEventListener('tema:mudou', (e) => sincronizar(e.detail));
}

export function animar(el, { reduzido }) {
  const q = gsap.utils.selector(el);
  if (reduzido) {
    gsap.set(q('.abertura-trilho__barra'), { scaleX: 1 });
    return;
  }
  return gsap
    .timeline({
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true },
    })
    .to(q('.abertura-numero'), { y: -36, scale: 0.86, opacity: 0.45 }, 0)
    .to(q('.abertura-chamada'), { y: -22, opacity: 0.3 }, 0.3)
    .to(q('.abertura-trilho__barra'), { scaleX: 1 }, 0)
    .to(q('.abertura-dica'), { opacity: 0 }, 0)
    .to(q('.js-foto'), { scale: 1.08 }, 0);
}
