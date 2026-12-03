export const TEMAS = [
  {
    id: 'fiel',
    rotulo: '01 · Fiel Cinético',
    etiqueta: 'Fiel Cinético · Paleta original sem glow',
    imagens: {
      abertura: '/images/propostas/c1-noite-asfalto.jpg',
      moto: '/images/propostas/c2-corredor-noturno.jpg',
      impacto: '/images/propostas/c2-corredor-noturno.jpg',
      onibus: '/images/propostas/c3-amanhecer-onibus.jpg',
    },
  },
  {
    id: 'grafia',
    rotulo: '02 · Grafia em Movimento',
    etiqueta: 'Grafia em Movimento · Risografia PE',
    imagens: {
      abertura: '/images/propostas/b1-recife-fluxo.jpg',
      moto: '/images/propostas/b2-piloto-garupa.jpg',
      impacto: '/images/propostas/b2-piloto-garupa.jpg',
      onibus: '/images/propostas/b3-espaco-coletivo.jpg',
    },
  },
  {
    id: 'prontuario',
    rotulo: '03 · Prontuário & Telemetria',
    etiqueta: 'Prontuário & Telemetria · Editorial Claro',
    imagens: {
      abertura: '/images/propostas/a1-abertura-recife.jpg',
      moto: '/images/propostas/a1-abertura-recife.jpg',
      impacto: '/images/propostas/a2-garupa-asfalto.jpg',
      onibus: '/images/propostas/a3-onibus-corredor.jpg',
    },
  },
  {
    id: 'plantao',
    rotulo: '04 · Noite de Plantão',
    etiqueta: 'Noite de Plantão · Foto-cinema noturno',
    imagens: {
      abertura: '/images/propostas/c1-noite-asfalto.jpg',
      moto: '/images/propostas/c2-corredor-noturno.jpg',
      impacto: '/images/propostas/c2-corredor-noturno.jpg',
      onibus: '/images/propostas/c3-amanhecer-onibus.jpg',
    },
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
