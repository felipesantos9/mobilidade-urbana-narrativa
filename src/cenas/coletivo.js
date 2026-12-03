import { gsap } from 'gsap';
import conteudo from '../../content/cenas/coletivo.yaml';
import { dadosTema } from '../temas.js';

export const id = 'coletivo';

export function montar(el) {
  el.innerHTML = `
    <div class="cena-corpo">
      <div class="miolo">
        <div class="indice"><b class="js-indice"></b><span class="js-secao"></span></div>
        <h2 class="titulo js-titulo"></h2>
        <p class="texto js-texto"></p>

        <div class="fechamento-contraste">
          <div class="frase--antiga">
            <div class="frase-tag js-antigo-tag"></div>
            <div class="frase-texto js-antigo-frase"></div>
          </div>
          <div class="frase--nova">
            <div class="frase-tag js-novo-tag"></div>
            <div class="frase-texto js-novo-frase"></div>
          </div>
        </div>

        <figure>
          <div class="quadro-midia">
            <img class="js-coletivo-img" loading="lazy" width="1400" height="788" />
          </div>
          <figcaption class="legenda">
            <span class="js-coletivo-legenda"></span>
            <span class="js-coletivo-credito"></span>
          </figcaption>
        </figure>

        <footer class="colofao">
          <p class="js-colofao-projeto"></p>
          <p class="js-colofao-fontes"></p>
        </footer>
      </div>
    </div>`;

  el.querySelector('.js-indice').textContent = conteudo.indice;
  el.querySelector('.js-secao').textContent = conteudo.secao;
  el.querySelector('.js-titulo').textContent = conteudo.titulo;
  el.querySelector('.js-texto').textContent = conteudo.texto;
  el.querySelector('.js-antigo-tag').textContent = conteudo.contraste_antigo_tag;
  el.querySelector('.js-antigo-frase').textContent = conteudo.contraste_antigo_frase;
  el.querySelector('.js-novo-tag').textContent = conteudo.contraste_novo_tag;
  el.querySelector('.js-novo-frase').textContent = conteudo.contraste_novo_frase;
  el.querySelector('.js-colofao-projeto').textContent = conteudo.colofao_projeto;
  el.querySelector('.js-colofao-fontes').textContent = conteudo.colofao_fontes;

  const img = el.querySelector('.js-coletivo-img');
  const legenda = el.querySelector('.js-coletivo-legenda');
  const credito = el.querySelector('.js-coletivo-credito');
  img.alt = conteudo.alt;

  const sincronizarMidia = (tema) => {
    img.src = tema.imagens.coletivo;
    legenda.textContent = conteudo.legenda[tema.id] || conteudo.legenda.fiel;
    credito.textContent = tema.credito;
  };

  sincronizarMidia(dadosTema());
  window.addEventListener('tema:mudou', (e) => sincronizarMidia(e.detail));
}

export function animar(el, { reduzido }) {
  if (reduzido) return;
  const q = gsap.utils.selector(el);
  return gsap
    .timeline({
      scrollTrigger: { trigger: el, start: 'top 75%', end: 'top 30%', scrub: true },
    })
    .from(q('.frase--nova'), { y: 18, opacity: 0.25 });
}
