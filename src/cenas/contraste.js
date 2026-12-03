import { gsap } from 'gsap';
import conteudo from '../../content/cenas/contraste.yaml';

export const id = 'contraste';

export function montar(el) {
  el.innerHTML = `
    <div class="cena-corpo">
      <div class="miolo">
        <div class="indice"><b class="js-indice"></b><span class="js-secao"></span></div>
        <h2 class="titulo js-titulo"></h2>
        <p class="texto js-texto"></p>

        <div class="metricas-abas js-abas" role="group"></div>

        <div class="razao-numeros">
          <div>
            <div class="razao-val razao-val--moto js-moto-val"></div>
            <p class="razao-desc js-moto-desc"></p>
          </div>
          <div class="razao-tag js-razao"></div>
          <div>
            <div class="razao-val razao-val--onibus js-onibus-val"></div>
            <p class="razao-desc js-onibus-desc"></p>
          </div>
        </div>

        <div class="legenda" style="margin-top: 0"><span class="js-escala-nota"></span></div>
        <div class="matriz-escala js-matriz" aria-live="polite"></div>

        <div class="nota-metodo">
          <div class="nota-metodo__titulo js-nota-titulo"></div>
          <div class="js-nota-texto"></div>
        </div>
      </div>
    </div>`;

  el.querySelector('.js-indice').textContent = conteudo.indice;
  el.querySelector('.js-secao').textContent = conteudo.secao;
  el.querySelector('.js-titulo').textContent = conteudo.titulo;
  el.querySelector('.js-texto').textContent = conteudo.texto;
  el.querySelector('.js-nota-titulo').textContent = conteudo.nota_titulo;
  el.querySelector('.js-nota-texto').textContent = conteudo.nota_texto;

  const abas = el.querySelector('.js-abas');
  const botoes = [];

  const renderizarMetrica = (metrica) => {
    el.querySelector('.js-moto-val').textContent = metrica.moto_valor;
    el.querySelector('.js-moto-desc').textContent = metrica.moto_desc;
    el.querySelector('.js-razao').textContent = metrica.razao;
    el.querySelector('.js-onibus-val').textContent = metrica.onibus_valor;
    el.querySelector('.js-onibus-desc').textContent = metrica.onibus_desc;
    el.querySelector('.js-escala-nota').textContent = metrica.escala_nota;

    const frag = document.createDocumentFragment();
    for (let i = 0; i < metrica.moto_n; i += 1) {
      const c = document.createElement('span');
      c.className = 'celula';
      frag.append(c);
    }
    for (let i = 0; i < metrica.onibus_n; i += 1) {
      const c = document.createElement('span');
      c.className = 'celula celula--onibus';
      frag.append(c);
    }
    el.querySelector('.js-matriz').replaceChildren(frag);

    for (const btn of botoes) {
      btn.setAttribute('aria-pressed', String(btn.dataset.id === metrica.id));
    }
  };

  for (const metrica of conteudo.metricas) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'metrica-btn';
    btn.dataset.id = metrica.id;
    btn.textContent = metrica.rotulo;
    btn.addEventListener('click', () => renderizarMetrica(metrica));
    botoes.push(btn);
    abas.append(btn);
  }

  renderizarMetrica(conteudo.metricas[0]);
}

export function animar(el, { reduzido }) {
  if (reduzido) return;
  const q = gsap.utils.selector(el);
  return gsap
    .timeline({
      scrollTrigger: { trigger: el, start: 'top 72%', end: 'top 25%', scrub: true },
    })
    .from(q('.razao-val'), { y: 18, opacity: 0.25 });
}
