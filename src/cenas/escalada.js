import { gsap } from 'gsap';
import conteudo from '../../content/cenas/escalada.yaml';

export const id = 'escalada';

export function montar(el) {
  el.innerHTML = `
    <div class="cena-corpo">
      <div class="miolo grade-assimetrica">
        <div class="js-bloco">
          <div class="indice"><b class="js-indice"></b><span class="js-secao"></span></div>
          <h2 class="titulo js-titulo"></h2>
          <p class="texto js-texto"></p>
          <div class="faixa-numeros js-indicadores"></div>
          <blockquote class="citacao-aberta">
            <span class="js-citacao"></span>
            <cite class="js-citacao-fonte"></cite>
          </blockquote>
        </div>
        <div class="js-bloco">
          <div class="grafico-cabecalho">
            <div class="grafico-titulo js-grafico-titulo"></div>
            <div class="grafico-unidade js-grafico-unidade"></div>
          </div>
          <div class="barras js-barras"></div>
          <div class="legenda">
            <span class="js-grafico-fonte"></span>
            <span class="js-grafico-nota"></span>
          </div>
        </div>
      </div>
    </div>`;

  el.querySelector('.js-indice').textContent = conteudo.indice;
  el.querySelector('.js-secao').textContent = conteudo.secao;
  el.querySelector('.js-titulo').textContent = conteudo.titulo;
  el.querySelector('.js-texto').textContent = conteudo.texto;
  el.querySelector('.js-citacao').textContent = `“${conteudo.citacao}”`;
  el.querySelector('.js-citacao-fonte').textContent = conteudo.citacao_fonte;
  el.querySelector('.js-grafico-titulo').textContent = conteudo.grafico_titulo;
  el.querySelector('.js-grafico-unidade').textContent = conteudo.grafico_unidade;
  el.querySelector('.js-grafico-fonte').textContent = conteudo.grafico_fonte;
  el.querySelector('.js-grafico-nota').textContent = conteudo.grafico_nota;

  const indicadoresEl = el.querySelector('.js-indicadores');
  for (const item of conteudo.indicadores) {
    const bloco = document.createElement('div');
    const val = document.createElement('div');
    val.className = item.destaque
      ? 'numero-bloco__val numero-bloco__val--destaque'
      : 'numero-bloco__val';
    val.textContent = item.valor;
    const rot = document.createElement('div');
    rot.className = 'numero-bloco__rotulo';
    rot.textContent = item.rotulo;
    bloco.append(val, rot);
    indicadoresEl.append(bloco);
  }

  const barrasEl = el.querySelector('.js-barras');
  for (const ponto of conteudo.serie) {
    const linha = document.createElement('div');
    linha.className = ponto.pico ? 'barra-linha barra-linha--pico' : 'barra-linha';

    const ano = document.createElement('span');
    ano.className = 'barra-ano';
    ano.textContent = ponto.ano;

    const trilho = document.createElement('div');
    trilho.className = 'barra-trilho';
    const cheia = document.createElement('div');
    cheia.className = 'barra-cheia';
    cheia.style.setProperty('--pct', `${ponto.pct}%`);
    trilho.append(cheia);

    const valor = document.createElement('span');
    valor.className = 'barra-valor';
    valor.textContent = ponto.valor;

    linha.append(ano, trilho, valor);
    barrasEl.append(linha);
  }
}

export function animar(el, { reduzido }) {
  if (reduzido) return;
  const q = gsap.utils.selector(el);
  return gsap
    .timeline({
      scrollTrigger: { trigger: el, start: 'top 78%', end: 'top 25%', scrub: true },
    })
    .from(q('.barra-cheia'), { scaleX: 0, stagger: 0.08 });
}
