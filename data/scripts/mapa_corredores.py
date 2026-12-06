"""Dados do mapa dos 15 corredores com mais feridos no Recife, cruzados com radares e câmeras da CTTU.

Fontes
- Ranking de feridos por via: FF, p. 14 ("FERIDOS E FATAIS RECIFE 2021-2025.pdf", base SAMU,
  todas as vítimas feridas, jan/2025 a abr/2026), na raiz de "Dados brutos" da pasta Dados do Drive:
  https://drive.google.com/drive/folders/1ODdvFTNUjfKIcPkX-EIvWSQftWTSh44a
  Os números foram copiados do PDF para RANKING_CORREDORES, abaixo.
- Radares fixos: CTTU, "Lista de Equipamentos de fiscalização de trânsito", dados abertos do Recife.
  https://dados.recife.pe.gov.br/dataset/9acffb30-ed06-4b16-84ff-710478f18760/resource/36c2b47b-f439-4895-8b65-3f3dda36a4a7/download/lista-de-equipamentos-de-fiscalizacao-de-transito.csv
- Câmeras: CTTU, "Lista de Equipamentos de Monitoramento CTTU", dados abertos do Recife.
  https://dados.recife.pe.gov.br/dataset/9acffb30-ed06-4b16-84ff-710478f18760/resource/3d9a7f0d-cb38-48ee-9e10-d9b83284ae28/download/lista-de-equipamentos-de-monitoramento-cttu.csv
- Contorno do município, traçado das vias e Rio Capibaribe: OpenStreetMap (licença ODbL),
  consultado pela Overpass API (https://overpass-api.de/api/interpreter). A resposta usada está em
  data/raw/osm_cache/overpass_ac185ca50d73.json (o nome vem do hash do texto de CONSULTA_OVERPASS;
  se a consulta mudar, o nome muda e o script baixa de novo).
Data do download: 2026-12-05, horário do Recife (os dois CSVs e a consulta ao Overpass). A base do
OSM tem carimbo 2026-12-06T02:17:47Z, em UTC, que no Recife (UTC-3) ainda é 2026-12-05, 23h17.

O que calcula
- Casa cada radar e cada câmera com um dos 15 corredores pelo endereço e conta quantos há em cada um.
- Desenha o contorno do Recife, o traçado de cada corredor e o Rio Capibaribe como caminhos SVG
  num viewBox de largura 400 (projeção equiretangular local, linhas simplificadas por
  Douglas-Peucker) e põe os equipamentos na mesma projeção.
- Grava tudo num JSON pronto para desenhar o mapa inline (formato descrito em montar_saida).

Como rodar (da raiz do repositório; só biblioteca padrão do Python 3.10+)
    python data/scripts/mapa_corredores.py data/raw/cttu_equipamentos data/raw/mapa_corredores.json
    python data/scripts/mapa_corredores.py data/raw/cttu_equipamentos data/raw/mapa_corredores.json --cache outra/pasta
A pasta de entrada precisa ter os dois CSVs da CTTU com o nome original. O exemplo grava o JSON em
data/raw/, que fica fora do Git. A resposta do Overpass fica guardada no cache (padrão:
data/raw/osm_cache); com o mesmo cache e os mesmos CSVs, o JSON sai igual, byte a byte, em qualquer
sistema. Sem o arquivo de cache, o script consulta o Overpass de novo e o OSM pode ter mudado.
"""

from __future__ import annotations

import argparse
import csv
import hashlib
import json
import math
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import dataclass
from pathlib import Path

Ponto = tuple[float, float]
Linha = list[Ponto]
No = tuple[int, float, float]  # (id do nó no OSM, longitude, latitude)

DATA_DOWNLOAD = "2026-12-05"
PASTA_CACHE_PADRAO = Path(__file__).resolve().parent.parent / "raw" / "osm_cache"

# --- Overpass ---------------------------------------------------------------------------------

URL_OVERPASS = "https://overpass-api.de/api/interpreter"
USER_AGENT = "mobilidade-urbana-narrativa/1.0 (projeto academico)"
TIMEOUT_HTTP_S = 360
ESPERAS_ENTRE_TENTATIVAS_S = (20, 40, 80, 160, 320)
CODIGOS_HTTP_TEMPORARIOS = {429, 502, 503, 504}

# Filtro largo, só para trazer as candidatas numa consulta. A escolha fina é feita aqui no script.
NOMES_OSM_CANDIDATOS = (
    "Agamenon|Avenida Recife|Caxang|Avenida Norte|Mascarenhas|Abdias|Rufino|"
    "Beberibe|Dois Rios|Domingos Ferreira|Miguel|Cabug|Avenida Sul"
)
REFS_OSM_FEDERAIS = "BR-?(101|232)"

CONSULTA_OVERPASS = f"""[out:json][timeout:300];
area["ISO3166-2"="BR-PE"]["admin_level"="4"]->.pernambuco;
rel(area.pernambuco)["boundary"="administrative"]["admin_level"="8"]["name"="Recife"]->.limite;
.limite out geom;
.limite map_to_area->.recife;
(
  way(area.recife)["highway"]["name"~"{NOMES_OSM_CANDIDATOS}",i];
  way(area.recife)["highway"]["ref"~"{REFS_OSM_FEDERAIS}"];
);
out geom;
way(area.recife)["waterway"="river"]["name"~"Capibaribe"];
out geom;
"""

# Vias de circulação. Ficam de fora acessos (*_link, service), ciclovias, calçadas e o corredor
# exclusivo do BRT (busway), que no OSM é uma linha à parte da Av. Caxangá.
CLASSES_VIAS = frozenset(
    {"motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential"}
)

# Trecho que o OSM marca como BR-232 no centro (Ilha do Retiro, Boa Vista; 16 ways, cerca de 1,6 km).
# É o começo oficial da rodovia, mas fica separado do resto dela pela Av. Abdias de Carvalho e não é
# o que se costuma chamar de BR-232 na cidade. Para incluí-lo no desenho, esvazie este conjunto.
NOMES_OSM_FORA_DA_BR232 = frozenset(
    {
        "Avenida Sport Club do Recife",
        "Ponte Prefeito Lima de Castro",
        "Rua Paissandú",
        "Rua do Paissandú",
        "Rua General Joaquim Ignácio",
    }
)

# --- Desenho ----------------------------------------------------------------------------------

LARGURA_VIEWBOX = 400
MARGEM_VIEWBOX = 8
TOLERANCIA_CONTORNO = 0.8  # unidades do viewBox (Douglas-Peucker)
TOLERANCIA_VIAS = 0.8
TOLERANCIA_RIO = 1.0
LIMITE_BYTES_RIO = 6000  # acima disso o rio sai do JSON (vira null)
CASAS_DECIMAIS = 1

# --- Corredores -------------------------------------------------------------------------------


@dataclass(frozen=True)
class Corredor:
    """Um corredor do ranking e as regras para achá-lo na CTTU e no OSM."""

    rank: int
    nome: str
    feridos: int
    esfera: str  # "federal" ou "municipal"
    padrao_cttu: str  # regex sobre o endereço normalizado (sem acento, maiúsculo)
    padrao_nome_osm: str | None = None  # regex completa sobre a tag name (vias municipais)
    padrao_ref_osm: str | None = None  # regex sobre a tag ref (rodovias federais)
    classes_osm: frozenset[str] = CLASSES_VIAS
    nomes_osm_excluidos: frozenset[str] = frozenset()


RANKING_CORREDORES: tuple[Corredor, ...] = (
    Corredor(1, "BR-101", 786, "federal", r"\bBR\W*101\b", padrao_ref_osm=r"\bBR-101\b"),
    Corredor(2, "Av. Agamenon Magalhães", 298, "municipal", r"AGAMENON",
             padrao_nome_osm=r"Avenida Governador Agamenon Magalhães"),
    Corredor(3, "Av. Recife", 234, "municipal", r"^AV\.? RECIFE\b",
             padrao_nome_osm=r"Avenida Recife"),
    Corredor(4, "Av. Caxangá", 225, "municipal", r"CAXANGA",
             padrao_nome_osm=r"Avenida Caxangá"),
    Corredor(5, "Av. Norte Miguel Arraes", 214, "municipal", r"^AV\.? NORTE\b",
             padrao_nome_osm=r"Avenida Norte Miguel Arraes de Alencar"),
    Corredor(6, "Av. Mascarenhas de Moraes", 211, "municipal", r"MASCARENHAS",
             padrao_nome_osm=r"Avenida Marechal Mascarenhas de Moraes"),
    Corredor(7, "Av. Abdias de Carvalho", 174, "municipal", r"ABDIAS",
             padrao_nome_osm=r"Avenida Engenheiro Abdias de Carvalho"),
    Corredor(8, "Av. José Rufino", 157, "municipal", r"RUFINO",
             padrao_nome_osm=r"Avenida Doutor José Rufino"),
    Corredor(9, "Av. Beberibe", 156, "municipal", r"^AV\.? BEBERIBE\b",
             padrao_nome_osm=r"Avenida Beberibe"),
    Corredor(10, "BR-232", 127, "federal", r"\bBR\W*232\b", padrao_ref_osm=r"\bBR-232\b",
             nomes_osm_excluidos=NOMES_OSM_FORA_DA_BR232),
    Corredor(11, "Av. Dois Rios", 101, "municipal", r"DOIS RIOS",
             padrao_nome_osm=r"Avenida Dois Rios"),
    Corredor(12, "Av. Domingos Ferreira", 99, "municipal", r"DOMINGOS FERREIRA",
             padrao_nome_osm=r"Avenida Engenheiro Domingos Ferreira"),
    # As outras ruas São Miguel do Recife (Ibura, Jordão) são residenciais: fica só a principal.
    Corredor(13, "Rua São Miguel", 70, "municipal", r"^RUA SAO MIGUEL\b",
             padrao_nome_osm=r"Rua São Miguel", classes_osm=frozenset({"primary"})),
    Corredor(14, "Av. Cruz Cabugá", 69, "municipal", r"CABUGA",
             padrao_nome_osm=r"Avenida Cruz Cabugá"),
    Corredor(15, "Av. Sul", 68, "municipal", r"^AV\.? SUL\b",
             padrao_nome_osm=r"Avenida Sul( Governador Cid Sampaio)?"),
)

# --- CTTU -------------------------------------------------------------------------------------

TRECHO_NOME_CSV_RADARES = "fiscalizacao-de-transito"
TRECHO_NOME_CSV_CAMERAS = "monitoramento-cttu"
TIPO_RADAR_FIXO = "FIXO"


@dataclass(frozen=True)
class Equipamento:
    """Radar ou câmera, já com o corredor em que fica (ou None)."""

    tipo: str  # "radar" ou "camera"
    longitude: float
    latitude: float
    corredor: int | None


def consertar_mojibake(texto: str) -> str:
    """Desfaz os acentos do CSV de radares, gravados em cp850 e lidos como cp1252/latin1."""
    bytes_originais = bytearray()
    for caractere in texto:
        try:
            bytes_originais += caractere.encode("cp1252")
        except UnicodeEncodeError:
            bytes_originais += caractere.encode("latin1")
    return bytes_originais.decode("cp850")


def normalizar_endereco(texto: str) -> str:
    """Tira acentos, passa para maiúsculas e deixa um espaço só entre as palavras."""
    decomposto = unicodedata.normalize("NFKD", texto)
    sem_acento = "".join(caractere for caractere in decomposto if not unicodedata.combining(caractere))
    return re.sub(r"\s+", " ", sem_acento.upper()).strip()


def trechos_endereco_radar(endereco: str) -> list[str]:
    """Nome da via do radar: o texto antes da primeira vírgula ou da palavra SEMAFORO."""
    return [re.split(r",|SEMAFORO", endereco)[0].strip()]


def trechos_endereco_camera(endereco: str) -> list[str]:
    """Vias da câmera: o texto antes de ' - ' ou '(', separado nos cruzamentos (' X ')."""
    via = re.split(r" - |\(", endereco)[0]
    return [parte.strip() for parte in via.split(" X ")]


def corredor_do_endereco(trechos: list[str]) -> int | None:
    """Rank do primeiro corredor cuja regex casa com algum trecho do endereço."""
    for corredor in RANKING_CORREDORES:
        if any(re.search(corredor.padrao_cttu, trecho) for trecho in trechos):
            return corredor.rank
    return None


def localizar_csv(pasta: Path, trecho_nome: str) -> Path:
    """Acha na pasta o único CSV cujo nome contém o trecho dado."""
    encontrados = sorted(pasta.glob(f"*{trecho_nome}*.csv"))
    if len(encontrados) != 1:
        raise FileNotFoundError(f"esperava 1 CSV com '{trecho_nome}' em {pasta}, achei {len(encontrados)}")
    return encontrados[0]


def ler_linhas_csv(arquivo: Path) -> list[dict[str, str]]:
    """Lê um CSV da CTTU (UTF-8, separador ';')."""
    with arquivo.open(encoding="utf-8-sig", newline="") as entrada:
        return list(csv.DictReader(entrada, delimiter=";"))


def ler_radares(pasta: Path) -> list[Equipamento]:
    """Radares fixos com o corredor de cada um."""
    radares = []
    for linha in ler_linhas_csv(localizar_csv(pasta, TRECHO_NOME_CSV_RADARES)):
        if linha["tipo_equipamento"].strip() != TIPO_RADAR_FIXO:
            continue
        endereco = normalizar_endereco(consertar_mojibake(linha["local_instalacao"]))
        corredor = corredor_do_endereco(trechos_endereco_radar(endereco))
        radares.append(Equipamento("radar", float(linha["longitude"]), float(linha["latitude"]), corredor))
    return radares


def ler_cameras(pasta: Path) -> list[Equipamento]:
    """Câmeras de monitoramento com o corredor de cada uma."""
    cameras = []
    for linha in ler_linhas_csv(localizar_csv(pasta, TRECHO_NOME_CSV_CAMERAS)):
        endereco = normalizar_endereco(linha["endereco"])
        corredor = corredor_do_endereco(trechos_endereco_camera(endereco))
        cameras.append(Equipamento("camera", float(linha["longitude"]), float(linha["latitude"]), corredor))
    return cameras


# --- OpenStreetMap ----------------------------------------------------------------------------


def caminho_cache(pasta_cache: Path, consulta: str) -> Path:
    """Arquivo de cache da consulta; o nome muda se o texto da consulta mudar."""
    resumo = hashlib.sha256(consulta.encode("utf-8")).hexdigest()[:12]
    return pasta_cache / f"overpass_{resumo}.json"


def baixar_overpass(consulta: str, pasta_cache: Path) -> dict:
    """Roda a consulta no Overpass, com cache local e espera crescente se o servidor estiver cheio."""
    arquivo = caminho_cache(pasta_cache, consulta)
    if arquivo.exists():
        return json.loads(arquivo.read_text(encoding="utf-8"))
    corpo = urllib.parse.urlencode({"data": consulta}).encode("utf-8")
    cabecalhos = {"User-Agent": USER_AGENT, "Accept": "application/json"}
    for espera in (*ESPERAS_ENTRE_TENTATIVAS_S, None):
        pedido = urllib.request.Request(URL_OVERPASS, data=corpo, headers=cabecalhos)
        try:
            with urllib.request.urlopen(pedido, timeout=TIMEOUT_HTTP_S) as resposta:
                texto = resposta.read().decode("utf-8")
            dados = json.loads(texto)
            pasta_cache.mkdir(parents=True, exist_ok=True)
            arquivo.write_text(texto, encoding="utf-8")
            return dados
        except urllib.error.HTTPError as erro:
            if erro.code not in CODIGOS_HTTP_TEMPORARIOS or espera is None:
                raise
            motivo = f"HTTP {erro.code}"
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as erro:
            if espera is None:
                raise
            motivo = type(erro).__name__
        print(f"Overpass indisponível ({motivo}); nova tentativa em {espera} s", file=sys.stderr)
        time.sleep(espera)
    raise RuntimeError("todas as tentativas no Overpass falharam")


def separar_elementos(dados: dict) -> tuple[dict, list[dict], list[dict]]:
    """Divide a resposta em relação do limite, vias e trechos de rio (ordenados por id)."""
    relacoes = [elemento for elemento in dados["elements"] if elemento["type"] == "relation"]
    if len(relacoes) != 1:
        raise ValueError(f"esperava 1 relação de limite do Recife, veio {len(relacoes)}")
    caminhos = sorted(
        (elemento for elemento in dados["elements"] if elemento["type"] == "way"),
        key=lambda elemento: elemento["id"],
    )
    vias = [caminho for caminho in caminhos if "highway" in caminho.get("tags", {})]
    rios = [caminho for caminho in caminhos if caminho.get("tags", {}).get("waterway") == "river"]
    return relacoes[0], vias, rios


def nos_do_caminho(caminho: dict) -> list[No]:
    """Lista de (id, lon, lat) de um way baixado com 'out geom'."""
    return [
        (id_no, coordenada["lon"], coordenada["lat"])
        for id_no, coordenada in zip(caminho["nodes"], caminho["geometry"])
    ]


def juntar_trechos(trechos: list[list[No]]) -> list[list[No]]:
    """Emenda trechos que compartilham um nó de ponta, invertendo o sentido quando preciso."""
    restantes = [list(trecho) for trecho in trechos]
    linhas = []
    while restantes:
        linha = restantes.pop(0)
        emendou = True
        while emendou:
            emendou = False
            for indice, trecho in enumerate(restantes):
                if trecho[0][0] == linha[-1][0]:
                    linha = linha + trecho[1:]
                elif trecho[-1][0] == linha[-1][0]:
                    linha = linha + trecho[::-1][1:]
                elif trecho[-1][0] == linha[0][0]:
                    linha = trecho + linha[1:]
                elif trecho[0][0] == linha[0][0]:
                    linha = trecho[::-1] + linha[1:]
                else:
                    continue
                restantes.pop(indice)
                emendou = True
                break
        linhas.append(linha)
    return linhas


def area_do_anel(anel: Linha) -> float:
    """Área (com sinal) de um anel fechado, pela fórmula do laço."""
    return sum(x1 * y2 - x2 * y1 for (x1, y1), (x2, y2) in zip(anel, anel[1:])) / 2


def trechos_externos(relacao: dict) -> list[list[No]]:
    """Ways 'outer' da relação. Membros não trazem id de nó: a própria coordenada vira o id."""
    ids_por_coordenada: dict[tuple[float, float], int] = {}
    trechos = []
    for membro in relacao["members"]:
        if membro["type"] != "way" or membro["role"] != "outer":
            continue
        trecho = []
        for ponto in membro["geometry"]:
            coordenada = (ponto["lon"], ponto["lat"])
            id_no = ids_por_coordenada.setdefault(coordenada, len(ids_por_coordenada))
            trecho.append((id_no, *coordenada))
        trechos.append(trecho)
    return trechos


def montar_anel_externo(relacao: dict) -> Linha:
    """Junta os ways 'outer' do limite e devolve o maior anel fechado, em (lon, lat)."""
    aneis = [
        [(lon, lat) for _, lon, lat in linha]
        for linha in juntar_trechos(trechos_externos(relacao))
        if linha[0][0] == linha[-1][0]
    ]
    if not aneis:
        raise ValueError("os ways do limite do Recife não fecham um anel")
    return max(aneis, key=lambda anel: abs(area_do_anel(anel)))


# --- Geometria --------------------------------------------------------------------------------


@dataclass(frozen=True)
class Projecao:
    """Equiretangular local, já escalada para o viewBox: x cresce para leste, y para o sul."""

    lon0: float
    lat0: float
    escala: float
    x_minimo: float
    y_minimo: float
    altura: int

    def projetar(self, longitude: float, latitude: float) -> Ponto:
        """Converte (lon, lat) em (x, y) do viewBox."""
        x_local = (longitude - self.lon0) * math.cos(math.radians(self.lat0))
        y_local = self.lat0 - latitude
        return (
            MARGEM_VIEWBOX + (x_local - self.x_minimo) * self.escala,
            MARGEM_VIEWBOX + (y_local - self.y_minimo) * self.escala,
        )


def criar_projecao(anel: Linha) -> Projecao:
    """Centra a projeção no retângulo do contorno e escala para a largura do viewBox."""
    longitudes = [lon for lon, _ in anel]
    latitudes = [lat for _, lat in anel]
    lon0 = (min(longitudes) + max(longitudes)) / 2
    lat0 = (min(latitudes) + max(latitudes)) / 2
    cos_lat0 = math.cos(math.radians(lat0))
    xs = [(lon - lon0) * cos_lat0 for lon in longitudes]
    ys = [lat0 - lat for lat in latitudes]
    escala = (LARGURA_VIEWBOX - 2 * MARGEM_VIEWBOX) / (max(xs) - min(xs))
    altura = round((max(ys) - min(ys)) * escala + 2 * MARGEM_VIEWBOX)
    return Projecao(lon0, lat0, escala, min(xs), min(ys), altura)


def projetar_linha(projecao: Projecao, pontos: list[tuple[float, float]]) -> Linha:
    """Projeta uma sequência de (lon, lat)."""
    return [projecao.projetar(lon, lat) for lon, lat in pontos]


def projecao_no_segmento(ponto: Ponto, inicio: Ponto, fim: Ponto) -> Ponto:
    """Ponto do segmento [inicio, fim] mais perto do ponto dado."""
    dx, dy = fim[0] - inicio[0], fim[1] - inicio[1]
    comprimento_ao_quadrado = dx * dx + dy * dy
    if comprimento_ao_quadrado == 0:
        return inicio
    fracao = ((ponto[0] - inicio[0]) * dx + (ponto[1] - inicio[1]) * dy) / comprimento_ao_quadrado
    fracao = max(0.0, min(1.0, fracao))
    return (inicio[0] + fracao * dx, inicio[1] + fracao * dy)


def distancia_ao_segmento(ponto: Ponto, inicio: Ponto, fim: Ponto) -> float:
    """Distância de um ponto ao segmento [inicio, fim]."""
    return math.dist(ponto, projecao_no_segmento(ponto, inicio, fim))


def simplificar(linha: Linha, tolerancia: float) -> Linha:
    """Douglas-Peucker sem recursão: mantém os vértices que se afastam mais que a tolerância."""
    if len(linha) < 3:
        return list(linha)
    manter = [False] * len(linha)
    manter[0] = manter[-1] = True
    pilha = [(0, len(linha) - 1)]
    while pilha:
        primeiro, ultimo = pilha.pop()
        maior_distancia, indice_maior = 0.0, -1
        for indice in range(primeiro + 1, ultimo):
            distancia = distancia_ao_segmento(linha[indice], linha[primeiro], linha[ultimo])
            if distancia > maior_distancia:
                maior_distancia, indice_maior = distancia, indice
        if maior_distancia > tolerancia:
            manter[indice_maior] = True
            pilha.extend([(primeiro, indice_maior), (indice_maior, ultimo)])
    return [ponto for ponto, fica in zip(linha, manter) if fica]


def ponto_dentro(ponto: Ponto, poligono: Linha) -> bool:
    """Teste do raio (par-ímpar) para um polígono fechado."""
    x, y = ponto
    dentro = False
    for (x1, y1), (x2, y2) in zip(poligono, poligono[1:]):
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1):
            dentro = not dentro
    return dentro


def intersecao_segmentos(inicio_a: Ponto, fim_a: Ponto, inicio_b: Ponto, fim_b: Ponto) -> float | None:
    """Fração (0 a 1) do caminho de inicio_a a fim_a em que ele cruza o segmento B, ou None."""
    dxa, dya = fim_a[0] - inicio_a[0], fim_a[1] - inicio_a[1]
    dxb, dyb = fim_b[0] - inicio_b[0], fim_b[1] - inicio_b[1]
    denominador = dxa * dyb - dya * dxb
    if denominador == 0:
        return None
    dx0, dy0 = inicio_b[0] - inicio_a[0], inicio_b[1] - inicio_a[1]
    fracao_a = (dx0 * dyb - dy0 * dxb) / denominador
    fracao_b = (dx0 * dya - dy0 * dxa) / denominador
    if 0 <= fracao_a <= 1 and 0 <= fracao_b <= 1:
        return fracao_a
    return None


def ponto_de_saida(dentro: Ponto, fora: Ponto, poligono: Linha) -> Ponto:
    """Onde o segmento que vai de um ponto interno a um externo atravessa o contorno (o 1º cruzamento)."""
    primeira_fracao = 1.0
    for inicio_lado, fim_lado in zip(poligono, poligono[1:]):
        fracao = intersecao_segmentos(dentro, fora, inicio_lado, fim_lado)
        if fracao is not None:
            primeira_fracao = min(primeira_fracao, fracao)
    return (
        dentro[0] + primeira_fracao * (fora[0] - dentro[0]),
        dentro[1] + primeira_fracao * (fora[1] - dentro[1]),
    )


def recortar_linha(linha: Linha, poligono: Linha) -> list[Linha]:
    """Pedaços da linha que ficam dentro do polígono, cortados exatamente no contorno."""
    pedacos: list[Linha] = []
    atual: Linha = []
    anterior_dentro = False
    for indice, ponto in enumerate(linha):
        esta_dentro = ponto_dentro(ponto, poligono)
        if indice > 0 and esta_dentro != anterior_dentro:
            if esta_dentro:
                atual = [ponto_de_saida(ponto, linha[indice - 1], poligono)]
            else:
                atual.append(ponto_de_saida(linha[indice - 1], ponto, poligono))
                pedacos.append(atual)
                atual = []
        if esta_dentro:
            atual.append(ponto)
        anterior_dentro = esta_dentro
    pedacos.append(atual)
    return [pedaco for pedaco in pedacos if len(pedaco) >= 2]


def arredondar_ponto(ponto: Ponto) -> Ponto:
    """Arredonda x e y para as casas decimais do JSON."""
    return (round(ponto[0], CASAS_DECIMAIS), round(ponto[1], CASAS_DECIMAIS))


def arredondar_linha(linha: Linha) -> Linha:
    """Arredonda os vértices e tira os repetidos em sequência."""
    arredondada: Linha = []
    for ponto in map(arredondar_ponto, linha):
        if not arredondada or ponto != arredondada[-1]:
            arredondada.append(ponto)
    return arredondada


def formatar_numero(valor: float) -> str:
    """Número curto para o atributo d: 12.0 vira 12, -0.0 vira 0."""
    texto = f"{valor:.{CASAS_DECIMAIS}f}".rstrip("0").rstrip(".")
    return "0" if texto == "-0" else texto


def caminho_svg(linhas: list[Linha], fechar: bool = False) -> str:
    """Atributo d com um subcaminho 'M x y L x y x y ...' por linha (e 'Z' se fechar)."""
    subcaminhos = []
    for linha in linhas:
        if fechar and len(linha) > 2 and linha[0] == linha[-1]:
            linha = linha[:-1]  # o Z já volta ao primeiro ponto
        pares = [f"{formatar_numero(x)} {formatar_numero(y)}" for x, y in linha]
        subcaminho = f"M{pares[0]}L{' '.join(pares[1:])}"
        subcaminhos.append(subcaminho + ("Z" if fechar else ""))
    return "".join(subcaminhos)


def centroide_das_linhas(linhas: list[Linha]) -> Ponto:
    """Centróide dos segmentos, cada um pesado pelo seu comprimento."""
    soma_x = soma_y = soma_pesos = 0.0
    for linha in linhas:
        for inicio, fim in zip(linha, linha[1:]):
            peso = math.dist(inicio, fim)
            soma_x += peso * (inicio[0] + fim[0]) / 2
            soma_y += peso * (inicio[1] + fim[1]) / 2
            soma_pesos += peso
    return (soma_x / soma_pesos, soma_y / soma_pesos)


def ponto_de_rotulo(linhas: list[Linha]) -> Ponto:
    """Ponto sobre a via mais perto do centróide dela (não só vértice: avenida reta tem poucos)."""
    centro = centroide_das_linhas(linhas)
    candidatos = sorted(
        arredondar_ponto(projecao_no_segmento(centro, inicio, fim))
        for linha in linhas
        for inicio, fim in zip(linha, linha[1:])
    )
    return min(candidatos, key=lambda candidato: math.dist(candidato, centro))


def ancora_do_rotulo(rotulo: Ponto) -> str:
    """text-anchor sugerido: o nome cresce para a borda mais próxima do mapa (fora da cidade)."""
    return "start" if rotulo[0] >= LARGURA_VIEWBOX / 2 else "end"


# --- Montagem das camadas ---------------------------------------------------------------------


def padrao_casa_nome(padrao: str | None, nome: str | None) -> bool:
    """True se a tag name inteira casa com a regex do corredor."""
    return padrao is not None and nome is not None and re.fullmatch(padrao, nome) is not None


def via_do_corredor(corredor: Corredor, via: dict) -> bool:
    """Decide se um way do OSM faz parte do corredor."""
    etiquetas = via.get("tags", {})
    if etiquetas.get("highway") not in corredor.classes_osm:
        return False
    nome = etiquetas.get("name")
    if nome in corredor.nomes_osm_excluidos:
        return False
    if corredor.padrao_nome_osm is not None:
        return padrao_casa_nome(corredor.padrao_nome_osm, nome)
    if corredor.padrao_ref_osm is None or not re.search(corredor.padrao_ref_osm, etiquetas.get("ref", "")):
        return False
    # Trecho de rodovia que tem nome de outro corredor da lista fica com esse outro corredor.
    return not any(padrao_casa_nome(outro.padrao_nome_osm, nome) for outro in RANKING_CORREDORES)


def linhas_no_mapa(
    caminhos: list[dict], projecao: Projecao, contorno: Linha, tolerancia: float
) -> list[Linha]:
    """Emenda os ways, projeta, simplifica, recorta no contorno e arredonda."""
    emendadas = juntar_trechos([nos_do_caminho(caminho) for caminho in caminhos])
    linhas = []
    for emendada in emendadas:
        projetada = projetar_linha(projecao, [(lon, lat) for _, lon, lat in emendada])
        for pedaco in recortar_linha(simplificar(projetada, tolerancia), contorno):
            arredondada = arredondar_linha(pedaco)
            if len(arredondada) >= 2:
                linhas.append(arredondada)
    return linhas


@dataclass(frozen=True)
class CorredorDesenhado:
    """Resultado do desenho de um corredor, com dados para o relatório."""

    corredor: Corredor
    linhas: list[Linha]
    nomes_osm: list[str]
    quantidade_ways: int


def desenhar_corredor(
    corredor: Corredor, vias: list[dict], projecao: Projecao, contorno: Linha
) -> CorredorDesenhado:
    """Seleciona os ways do corredor e transforma em linhas do viewBox."""
    caminhos = [via for via in vias if via_do_corredor(corredor, via)]
    linhas = linhas_no_mapa(caminhos, projecao, contorno, TOLERANCIA_VIAS)
    nomes = sorted({caminho.get("tags", {}).get("name", "(sem nome)") for caminho in caminhos})
    return CorredorDesenhado(corredor, linhas, nomes, len(caminhos))


def contar_por_corredor(equipamentos: list[Equipamento], tipo: str) -> dict[int, int]:
    """Quantos equipamentos de um tipo há em cada corredor."""
    contagem = {corredor.rank: 0 for corredor in RANKING_CORREDORES}
    for equipamento in equipamentos:
        if equipamento.tipo == tipo and equipamento.corredor is not None:
            contagem[equipamento.corredor] += 1
    return contagem


def equipamentos_no_mapa(
    equipamentos: list[Equipamento], projecao: Projecao, contorno: Linha
) -> tuple[list[dict], int]:
    """Projeta os equipamentos, descarta os de fora do contorno e ordena (tipo, corredor, x)."""
    no_mapa = []
    descartados = 0
    for equipamento in equipamentos:
        ponto = projecao.projetar(equipamento.longitude, equipamento.latitude)
        if not ponto_dentro(ponto, contorno):
            descartados += 1
            continue
        x, y = arredondar_ponto(ponto)
        no_mapa.append({"tipo": equipamento.tipo, "x": x, "y": y, "corredor": equipamento.corredor})
    no_mapa.sort(
        key=lambda item: (item["tipo"], item["corredor"] is None, item["corredor"] or 0, item["x"], item["y"])
    )
    return no_mapa, descartados


def desenhar_rio(rios: list[dict], projecao: Projecao, contorno: Linha) -> str | None:
    """Caminho do Capibaribe dentro do Recife, ou None se passar do limite de bytes."""
    caminho = caminho_svg(linhas_no_mapa(rios, projecao, contorno, TOLERANCIA_RIO))
    return caminho if caminho and len(caminho) <= LIMITE_BYTES_RIO else None


def montar_fonte(dados_osm: dict) -> dict[str, str]:
    """Bloco curto de créditos para o JSON."""
    base_osm = dados_osm.get("osm3s", {}).get("timestamp_osm_base", "?")
    return {
        "mapa": f"OpenStreetMap (ODbL), via Overpass API, consultado em {DATA_DOWNLOAD}"
        f" (base OSM {base_osm}, UTC)",
        "equipamentos": "CTTU, dados abertos do Recife: radares fixos e câmeras de monitoramento"
        f" (CSVs baixados em {DATA_DOWNLOAD})",
        "feridos": "FF p.14: SAMU, todas as vítimas feridas, jan/2025 a abr/2026",
    }


def montar_saida(
    dados_osm: dict,
    projecao: Projecao,
    contorno_desenho: Linha,
    rio: str | None,
    desenhados: list[CorredorDesenhado],
    equipamentos: list[Equipamento],
    equipamentos_projetados: list[dict],
) -> dict:
    """Monta o JSON final.

    fonte: créditos curtos. viewBox: [largura, altura]. contorno: caminho fechado do município.
    rio: caminho do Capibaribe ou null. corredores: 15 itens na ordem do ranking, com rank, nome,
    feridos, radares, cameras, esfera, d (caminho SVG), rotulo ([x, y] sobre a via) e ancora
    (text-anchor sugerido). equipamentos: tipo, x, y e corredor (rank ou null), ordenados por
    tipo, corredor e x; sem endereço, para economizar bytes.
    """
    radares = contar_por_corredor(equipamentos, "radar")
    cameras = contar_por_corredor(equipamentos, "camera")
    corredores = []
    for desenhado in desenhados:
        corredor = desenhado.corredor
        rotulo = ponto_de_rotulo(desenhado.linhas)
        corredores.append(
            {
                "rank": corredor.rank,
                "nome": corredor.nome,
                "feridos": corredor.feridos,
                "radares": radares[corredor.rank],
                "cameras": cameras[corredor.rank],
                "esfera": corredor.esfera,
                "d": caminho_svg(desenhado.linhas),
                "rotulo": list(rotulo),
                "ancora": ancora_do_rotulo(rotulo),
            }
        )
    return {
        "fonte": montar_fonte(dados_osm),
        "viewBox": [LARGURA_VIEWBOX, projecao.altura],
        "contorno": caminho_svg([contorno_desenho], fechar=True),
        "rio": rio,
        "corredores": corredores,
        "equipamentos": equipamentos_projetados,
    }


def imprimir_relatorio(
    desenhados: list[CorredorDesenhado], equipamentos: list[Equipamento], descartados: int, bytes_json: int
) -> None:
    """Resumo no stderr para conferir o resultado."""
    radares = contar_por_corredor(equipamentos, "radar")
    cameras = contar_por_corredor(equipamentos, "camera")
    for desenhado in desenhados:
        rank = desenhado.corredor.rank
        pontos = sum(len(linha) for linha in desenhado.linhas)
        print(
            f"{rank:2d} {desenhado.corredor.nome}: {desenhado.quantidade_ways} ways,"
            f" {len(desenhado.linhas)} linhas, {pontos} pontos, radares {radares[rank]},"
            f" câmeras {cameras[rank]} | OSM: {'; '.join(desenhado.nomes_osm)}",
            file=sys.stderr,
        )
    total_radares = sum(1 for item in equipamentos if item.tipo == "radar")
    total_cameras = len(equipamentos) - total_radares
    print(
        f"Radares nos corredores: {sum(radares.values())} de {total_radares};"
        f" câmeras: {sum(cameras.values())} de {total_cameras};"
        f" fora do contorno: {descartados}; JSON: {bytes_json} bytes",
        file=sys.stderr,
    )


def ler_argumentos() -> argparse.Namespace:
    """Argumentos da linha de comando."""
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("entrada", type=Path, help="pasta com os dois CSVs da CTTU")
    parser.add_argument("saida", type=Path, help="caminho do JSON a gravar")
    parser.add_argument(
        "--cache",
        type=Path,
        default=PASTA_CACHE_PADRAO,
        help=f"pasta do cache da resposta do Overpass (padrão: {PASTA_CACHE_PADRAO})",
    )
    return parser.parse_args()


def main() -> None:
    """Lê os CSVs, baixa o OSM (ou lê do cache), monta as camadas e grava o JSON."""
    argumentos = ler_argumentos()
    equipamentos = ler_radares(argumentos.entrada) + ler_cameras(argumentos.entrada)

    dados_osm = baixar_overpass(CONSULTA_OVERPASS, argumentos.cache)
    relacao, vias, rios = separar_elementos(dados_osm)
    anel = montar_anel_externo(relacao)
    projecao = criar_projecao(anel)
    contorno = projetar_linha(projecao, anel)

    desenhados = [desenhar_corredor(corredor, vias, projecao, contorno) for corredor in RANKING_CORREDORES]
    projetados, descartados = equipamentos_no_mapa(equipamentos, projecao, contorno)
    contorno_desenho = arredondar_linha(simplificar(contorno, TOLERANCIA_CONTORNO))
    rio = desenhar_rio(rios, projecao, contorno)

    saida = montar_saida(dados_osm, projecao, contorno_desenho, rio, desenhados, equipamentos, projetados)
    texto = json.dumps(saida, ensure_ascii=False, separators=(",", ":")) + "\n"
    argumentos.saida.parent.mkdir(parents=True, exist_ok=True)
    argumentos.saida.write_text(texto, encoding="utf-8")
    imprimir_relatorio(desenhados, equipamentos, descartados, len(texto.encode("utf-8")))


if __name__ == "__main__":
    main()
