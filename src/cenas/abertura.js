import { gsap } from 'gsap';
import conteudo from '../../content/cenas/abertura.yaml';
import { dadosCaminho } from '../caminhos.js';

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
          <div class="abertura-pilula js-pilula"></div>
          <h1 class="abertura-numero"></h1>
          <p class="abertura-chamada"></p>
          <p class="abertura-resumo js-resumo"></p>
          <div class="abertura-trilho" aria-hidden="true">
            <div class="abertura-trilho__barra"></div>
          </div>
        </div>
      </div>
      <div class="pin-rodape">
        <span class="js-rodape-esq"></span>
        <span class="js-rodape-dir"></span>
      </div>
    </div>`;

  el.querySelector('.js-foto').src = conteudo.foto;
  el.querySelector('.js-indice').textContent = conteudo.indice;
  el.querySelector('.js-topo-esq').textContent = conteudo.topo_esq;
  el.querySelector('.abertura-numero').textContent = conteudo.numero;
  el.querySelector('.abertura-chamada').textContent = conteudo.chamada;
  el.querySelector('.js-rodape-esq').textContent = conteudo.rodape_esq;
  el.querySelector('.js-rodape-dir').textContent = conteudo.rodape_dir;

  const sincronizar = (caminho) => {
    el.querySelector('.js-etiqueta').textContent = caminho.etiqueta;
    el.querySelector('.js-pilula').textContent = caminho.pilula;
    el.querySelector('.js-resumo').textContent = caminho.resumo;
  };
  sincronizar(dadosCaminho());
  window.addEventListener('caminho:mudou', (e) => sincronizar(e.detail));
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
    .to(q('.abertura-numero'), { y: -32, scale: 0.86, opacity: 0.45 }, 0)
    .to(q('.abertura-chamada'), { opacity: 0.35 }, 0.35)
    .to(q('.abertura-trilho__barra'), { scaleX: 1 }, 0)
    .to(q('.js-foto'), { scale: 1.08 }, 0);
}
