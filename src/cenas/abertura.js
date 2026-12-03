import { gsap } from 'gsap';
import conteudo from '../../content/cenas/abertura.yaml';
import { dadosTema } from '../temas.js';

export const id = 'abertura';

/** Monta o HTML da cena dentro de el. */
export function montar(el) {
  el.innerHTML = `
    <div class="pin">
      <div class="abertura-fundo" aria-hidden="true">
        <img class="js-abertura-fundo" alt="" fetchpriority="high" />
      </div>
      <div class="miolo">
        <div class="abertura-dateline">
          <span class="js-dateline-esq"></span>
          <span class="js-dateline-dir"></span>
        </div>
        <div class="abertura-grid">
          <div>
            <h1 class="abertura-numero"></h1>
            <p class="abertura-chamada"></p>
            <p class="abertura-resumo"></p>
          </div>
          <figure class="abertura-figura">
            <div class="quadro-midia">
              <img class="js-abertura-img" fetchpriority="high" width="1400" height="788" />
            </div>
            <figcaption class="legenda">
              <span class="js-abertura-legenda"></span>
              <span class="js-abertura-credito"></span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>`;

  el.querySelector('.js-dateline-esq').textContent = conteudo.dateline_esq;
  el.querySelector('.js-dateline-dir').textContent = conteudo.dateline_dir;
  el.querySelector('.abertura-numero').textContent = conteudo.numero;
  el.querySelector('.abertura-chamada').textContent = conteudo.chamada;
  el.querySelector('.abertura-resumo').textContent = conteudo.resumo;

  const imgInline = el.querySelector('.js-abertura-img');
  const imgFundo = el.querySelector('.js-abertura-fundo');
  const legenda = el.querySelector('.js-abertura-legenda');
  const credito = el.querySelector('.js-abertura-credito');
  imgInline.alt = conteudo.alt;

  const sincronizarMidia = (tema) => {
    imgInline.src = tema.imagens.abertura;
    imgFundo.src = tema.imagens.abertura;
    legenda.textContent = conteudo.legenda[tema.id] || conteudo.legenda.fiel;
    credito.textContent = tema.credito;
  };

  sincronizarMidia(dadosTema());
  window.addEventListener('tema:mudou', (e) => sincronizarMidia(e.detail));
}

/** Cria a timeline ligada ao scroll. Com movimento reduzido, a cena fica estática. */
export function animar(el, { reduzido }) {
  if (reduzido) return;
  const q = gsap.utils.selector(el);
  return gsap
    .timeline({
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true },
    })
    .to(q('.abertura-numero'), { y: -28, opacity: 0.55 })
    .to(q('.abertura-chamada'), { y: -18, opacity: 0.7 }, '<');
}
