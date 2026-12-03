export const TEMAS = [
  {
    id: 'fiel',
    rotulo: '01 · Fiel ao Atual',
    imagens: {
      abertura: '/images/propostas/c1-noite-asfalto.jpg',
      samu: '/images/propostas/c2-corredor-noturno.jpg',
      coletivo: '/images/propostas/c3-amanhecer-onibus.jpg',
    },
    credito: 'Direção visual · Série C (Documental)',
  },
  {
    id: 'prontuario',
    rotulo: '02 · Prontuário de Asfalto',
    imagens: {
      abertura: '/images/propostas/a1-abertura-recife.jpg',
      samu: '/images/propostas/a2-garupa-asfalto.jpg',
      coletivo: '/images/propostas/a3-onibus-corredor.jpg',
    },
    credito: 'Direção visual · Série A (35mm)',
  },
  {
    id: 'grafia',
    rotulo: '03 · Grafia do Recife',
    imagens: {
      abertura: '/images/propostas/b1-recife-fluxo.jpg',
      samu: '/images/propostas/b2-piloto-garupa.jpg',
      coletivo: '/images/propostas/b3-espaco-coletivo.jpg',
    },
    credito: 'Direção visual · Série B (Risografia)',
  },
  {
    id: 'plantao',
    rotulo: '04 · Noite de Plantão',
    imagens: {
      abertura: '/images/propostas/c1-noite-asfalto.jpg',
      samu: '/images/propostas/c2-corredor-noturno.jpg',
      coletivo: '/images/propostas/c3-amanhecer-onibus.jpg',
    },
    credito: 'Direção visual · Série C (Noturno)',
  },
];

const porId = Object.fromEntries(TEMAS.map((t) => [t.id, t]));

export function temaAtual() {
  return document.documentElement.dataset.tema || 'fiel';
}

export function dadosTema(id = temaAtual()) {
  return porId[id] || porId.fiel;
}

export function aplicarTema(id) {
  const tema = dadosTema(id);
  const executar = () => {
    document.documentElement.dataset.tema = tema.id;
    window.dispatchEvent(new CustomEvent('tema:mudou', { detail: tema }));
  };

  if (
    document.startViewTransition &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    document.startViewTransition(executar);
  } else {
    executar();
  }
}
