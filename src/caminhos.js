export const CAMINHOS = [
  {
    id: 'viseira',
    rotulo: '01 · Viseira & Painel',
    etiqueta: 'Caminho 01 · Viseira & Painel (POV + Telemetria)',
    pilula: 'Caminho 01: Viseira de capacete + painel da moto + trinca no impacto',
    resumo:
      'A tela inteira é a viseira do motociclista. O scroll acelera o painel (km/h e frota 181.507→218.501), dispara diálogos, trinca a viseira no impacto do 192 e abre o olhar ao amanhecer no ônibus.',
    povTopo: 'Viseira · 1ª Pessoa + Painel',
    impactoTopo: 'Impacto na viseira · Chamado ao 192',
    despertarTopo: '06h12 · Você abre os olhos na parada do ônibus',
    despertarVoz: 'Você (despertando no amanhecer)',
    despertarFala:
      '“A chuva passou. O ônibus encosta iluminado no corredor exclusivo — dezenas de pessoas protegidas no mesmo trajeto.”',
    fotoDespertar: '/images/noite/c3-amanhecer-onibus.jpg',
    ocultarDadosNoPov: false,
  },
  {
    id: 'dividida',
    rotulo: '02 · Olho & Mapa',
    etiqueta: 'Caminho 02 · Olho & Mapa (POV em cima + Planta/Dados em baixo)',
    pilula: 'Caminho 02: Dois planos simultâneos no scroll (subjetivo + mapa viário)',
    resumo:
      'Metade superior em 1ª pessoa com diálogos do trajeto; metade inferior mostrando o mesmo instante de cima (moto, garupa, carros se fechando e depois o ônibus).',
    povTopo: 'Olho (1ª Pessoa) + Mapa Viário sincronizado',
    impactoTopo: 'Corte duplo · Impacto e boletim do 192',
    despertarTopo: '06h12 · Despertar duplo: janela + corredor coletivo',
    despertarVoz: 'Você (dentro do coletivo)',
    despertarFala:
      '“Do banco do ônibus, o mesmo trajeto tem outro ritmo: mais gente andando junto, menos corpos expostos no asfalto.”',
    fotoDespertar: '/images/noite/c5-interior-onibus.jpg',
    ocultarDadosNoPov: false,
  },
  {
    id: 'atos',
    rotulo: '03 · Atos de Câmera',
    etiqueta: 'Caminho 03 · Atos de Câmera (Jogo POV → Dados Frios → Despertar)',
    pilula: 'Caminho 03: Ato I POV puro · Ato II Jornalismo de Dados · Ato III Despertar',
    resumo:
      'Estrutura de jogo linear cinematográfico: Cenas 1–2 em 1ª pessoa pura sem gráficos; no impacto, a câmera corta para os dados frios (16.037 e 72:1); no fim, retorna à 1ª pessoa no ônibus.',
    povTopo: 'Ato I · Imersão pura em 1ª pessoa (sem gráficos)',
    impactoTopo: 'Ato II · Corte de câmera para os dados do 192',
    despertarTopo: 'Ato III · Retorno à 1ª pessoa no transporte coletivo',
    despertarVoz: 'Você (olhando pela janela do ônibus)',
    despertarFala:
      '“Você acorda no banco perto da janela. A cidade inteira cabe melhor quando o ônibus tem prioridade de verdade.”',
    fotoDespertar: '/images/noite/c5-interior-onibus.jpg',
    ocultarDadosNoPov: true,
  },
  {
    id: 'rebobinar',
    rotulo: '04 · Rebobinar Trajeto',
    etiqueta: 'Caminho 04 · Rebobinar Trajeto (Mesmo Percurso, Dois Desfechos)',
    pilula: 'Caminho 04: Contrafactual no scroll (Ida de moto → Rebobina → Ida de ônibus)',
    resumo:
      'Você percorre a avenida das 18h40 em 1ª pessoa na moto até o impacto e o 192. Depois da escala 72:1, o scroll rebobina o trajeto e refaz o caminho dentro do ônibus (0 mortes em 2024–25).',
    povTopo: 'Trajeto A (18h40) · De moto no corredor chuvoso',
    impactoTopo: 'Desfecho A · Colisão e registro no 192',
    despertarTopo: 'Trajeto B (Rebobinado) · Mesmo destino, de ônibus',
    despertarVoz: 'Contrafactual · Mesmo trajeto, outro modal',
    despertarFala:
      '“Mesma chuva, mesma avenida. Dentro do ônibus, foram zero mortes de passageiros no Recife em 2024 e 2025.”',
    fotoDespertar: '/images/noite/c3-amanhecer-onibus.jpg',
    ocultarDadosNoPov: false,
  },
];

const porId = Object.fromEntries(CAMINHOS.map((c) => [c.id, c]));

export function caminhoAtual() {
  return document.documentElement.dataset.caminho || 'viseira';
}

export function dadosCaminho(id = caminhoAtual()) {
  return porId[id] || porId.viseira;
}

export function aplicarCaminho(id) {
  const caminho = dadosCaminho(id);
  const executar = () => {
    document.documentElement.dataset.caminho = caminho.id;
    window.dispatchEvent(new CustomEvent('caminho:mudou', { detail: caminho }));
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
