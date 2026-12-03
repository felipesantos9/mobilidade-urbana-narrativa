import { gsap } from 'gsap';
import conteudo from '../../content/cenas/samu.yaml';
import { dadosTema } from '../temas.js';

export const id = 'samu';

export function montar(el) {
  el.innerHTML = `
    <div class="cena-corpo">
      <div class="miolo">
        <figure class="faixa-foto">
          <div class="quadro-midia">
            <img class="js-samu-img" loading="lazy" width="1400" height="788" />
          </div>
          <figcaption class="legenda">
            <span class="js-samu-legenda"></span>
            <span class="js-samu-credito"></span>
          </figcaption>
        </figure>

        <div class="grade-assimetrica">
          <div>
            <div class="indice"><b class="js-indice"></b><span class="js-secao"></span></div>
            <h2 class="titulo js-titulo"></h2>
            <p class="texto js-texto"></p>
          </div>
          <div>
            <table class="tabela-delta">
              <thead><tr class="js-cabecalho"></tr></thead>
              <tbody class="js-linhas"></tbody>
            </table>
            <div class="legenda"><span class="js-tabela-fonte"></span></div>
          </div>
        </div>

        <div class="bloco-sete">
          <div>
            <div class="sete-titulo js-prop-titulo"></div>
            <p class="texto js-prop-texto" style="margin-top: 8px; font-size: 0.98rem"></p>
          </div>
          <div class="dez-unidades js-unidades" role="img"></div>
        </div>
      </div>
    </div>`;

  el.querySelector('.js-indice').textContent = conteudo.indice;
  el.querySelector('.js-secao').textContent = conteudo.secao;
  el.querySelector('.js-titulo').textContent = conteudo.titulo;
  el.querySelector('.js-texto').textContent = conteudo.texto;
  el.querySelector('.js-tabela-fonte').textContent = conteudo.tabela_fonte;
  el.querySelector('.js-prop-titulo').textContent = conteudo.proporcao_titulo;
  el.querySelector('.js-prop-texto').textContent = conteudo.proporcao_texto;

  const cabecalho = el.querySelector('.js-cabecalho');
  conteudo.tabela_colunas.forEach((col, i) => {
    const th = document.createElement('th');
    if (i > 0) th.className = 'num';
    th.textContent = col;
    cabecalho.append(th);
  });

  const corpo = el.querySelector('.js-linhas');
  for (const l of conteudo.linhas) {
    const tr = document.createElement('tr');
    const tdGrupo = document.createElement('td');
    tdGrupo.textContent = l.grupo;
    if (l.destaque) tdGrupo.style.fontWeight = '700';

    const td22 = document.createElement('td');
    td22.className = 'num';
    td22.textContent = l.v2022;

    const td25 = document.createElement('td');
    td25.className = 'num';
    td25.textContent = l.v2025;

    const tdDelta = document.createElement('td');
    tdDelta.className = l.destaque ? 'num delta-quente' : 'num';
    tdDelta.textContent = l.delta;

    tr.append(tdGrupo, td22, td25, tdDelta);
    corpo.append(tr);
  }

  const unidades = el.querySelector('.js-unidades');
  unidades.setAttribute('aria-label', `${conteudo.proporcao_titulo} ${conteudo.proporcao_texto}`);
  for (let i = 1; i <= conteudo.proporcao_total; i += 1) {
    const span = document.createElement('span');
    span.className = i <= conteudo.proporcao_hits ? 'unidade unidade--moto' : 'unidade';
    span.textContent = String(i);
    unidades.append(span);
  }

  const img = el.querySelector('.js-samu-img');
  const legenda = el.querySelector('.js-samu-legenda');
  const credito = el.querySelector('.js-samu-credito');
  img.alt = conteudo.alt;

  const sincronizarMidia = (tema) => {
    img.src = tema.imagens.samu;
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
      scrollTrigger: { trigger: el, start: 'top 65%', end: 'center center', scrub: true },
    })
    .from(q('.unidade--moto'), { opacity: 0.2, y: 12, stagger: 0.05 });
}
