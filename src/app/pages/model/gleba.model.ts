import {signal} from '@angular/core';
import {GlebeApiResponse} from '../../dto/response/gleba.response';
import {AnaliseClimatica} from '../../dto/response/analise-climatica';


export interface DetalhamentoAmbiental {
  app?: number;
  banhado?: number;
  manguezal?: number;
  reserva_legal?: number;
  uso_restrito?: number;
  vegetacao_nativa?: number;
}

export interface CarFeicoesAmbientaisResponse {
  ind_status: string;
  pode_cadastrar_gleba: boolean;
  status: string;
  cod_imovel: string;
  municipio_ibge: number | null;
  uf_car: string | null;
  nom_imovel: string | null;
  descricao_status: string | null;
  ultima_atualizacao: Date | null;
  area_total_imovel: number;
  total_area_consolidada: number;
  geometria_imovel_wkt: string;
  geometria_plantio_wkt: string;
}

export interface MunicipioResponse {
  codigo_municipio: number;
  nome_municipio: string;
  sigla_uf: string;
  estado: string;
}

export interface ValidarZarcSimplificadoResponse {
  status_validacao: string;
  evidencia?: Record<string, unknown>;
  mensagem: string;
  janela_consultada?: JanelaGeralZarcResponse | null;
  status_zarc?: string | null;
}


export interface JanelaSugerida {
  inicio: string;
  fim: string;
  decendio: number;
  periodo_sugerido: string;
  risco_pct: number;
}

export interface CenarioZarc {
  id: string;
  tipo_solo: string;
  grupo_cultivar: string;
  codigo_manejo: string;
  regime_fonte?: string;
  safra_informada?: boolean;
  codigo_clima: string;
  numero_portaria: string;
  janelas: JanelaSugerida[];
  acima?: JanelaSugerida[];
  janelas_por_risco?: Record<string, JanelaSugerida[]>;
}

export interface JanelaGeralZarcResponse {
  cenarios: CenarioZarc[];
  status: string;
  risco_maximo: number;
  cultura: string;
  municipio_ibge: number;
  data_inicio_permitida: string | null; // Formato ISO "YYYY-MM-DD"
  data_fim_permitida: string | null;    // Formato ISO "YYYY-MM-DD"
  sugestoes_janelas_plantio: JanelaSugerida[];
  mensagem_auxiliar: string;
}

export interface KpisResumoGlebas {
  totalCadastradas: number;
  totalConformes: number;
  totalEmAnalise: number;
  totalAlertas: number;
  proximaValidacao: string;
}

export interface ItemTabelaGleba {
  idGleba: number;
  codigo: string;
  nomeGleba: string;
  municipio: string;
  culturaDeclarada: string;
  areaHa: number;
  status: 'Conforme' | 'Em analise' | 'Alerta';
  ultimaAtualizacao: string;
  geometria: string;
}

export interface RespostaConsultaGlebasPainel {
  kpis: KpisResumoGlebas;
  glebas: Array<ItemTabelaGleba>;
}

export interface StatusPassos {
  geometria: string;
  consultaCar: string;
  ambiental: string;
  culturaIa: string;
  zarc: string;
  produtividade: string;
  atestado: string;
}

export interface Atividade {
  descricao: string;
  dataHora: string;
  tipo: 'sucesso' | 'info' | 'alerta' | 'erro';
}

export interface InformacoesZarc {
  portaria: string;
  grupoDeRisco: string;
  riscoAdmissivel: string;
  janelaDePlantio: string;
  suaDataEstimada: string;
}

export interface ResumoAnalises {
  ambientalStatus: string;
  ambientalDesc: string;
  culturaIaStatus: string;
  culturaIaDesc: string;
  produtividadeStatus: string;
  produtividadeDesc: string;
  atestadoStatus: string;
  atestadoDesc: string;
}

export interface BlocoPendencias {
  descricao: string;
  recomendacao: string;
}

export interface GlebaData {
  idGleba: number;
  idProdutor: number;
  codigo: string;
  codigoCar: string;
  geometria: string;
  areaHa: number;
  culturaDeclarada: string;
  nomeGleba: string;
  municipio: string;
  status: 'Conforme' | 'Inconforme' | 'Em Analise' | 'Pendência';
  ultimaAtualizacao: string;
  statusPassos: StatusPassos;
  pendencias: BlocoPendencias;
  ultimasAtividades: Atividade[];
  informacoesZarc: InformacoesZarc;
  resumoAnalises: ResumoAnalises;
}


export interface GlebaPainel extends GlebeApiResponse {
  coordenadas: [number, number][];
  indicadores: ReturnType<typeof signal<AnaliseClimatica | null>>;
  carregandoIndicadores: ReturnType<typeof signal<boolean>>;
}

export interface CalculoAreaResponse {
  area_hectares: number;
  perimetro_metros: number;
}

export interface ValidarZarcRequest {
  cenario_zarc: string | null;
  id_gleba: number;
  municipio_ibge: number;
  cultura: string;
  safra: string;
  volumeDeclaradoComercializar: number;
  dataEstimadaPlantio: string; // Formato YYYY-MM-DD
  dataEstimadaColheita: string; // Formato YYYY-MM-DD
}


export interface DominioCultura {
  id: number;
  codigo: string;
  nome: string;
  nome_ia: string;
  grupo: string | null;
  ativo: boolean;
  permite_zarc: boolean;
  data_cadastro: string; // ISO 8601 Timestamp string
}


export interface SafrasGlebaAPIResponse {
  safra_principal: string;
  safras: string[];
}

export interface SafraItem {
  id_safra: string;
  label: string;
  status: string;
  vigente: boolean;
}

export const CULTURAS_PERMITIDAS: string[] = [
  'Soja',
  'Milho',
  'Algodão',
  'Café Arábica',
  'Cana-De-Açúcar (Açúcar E Álcool)',
  'Pastagem',
  'Trigo',
  'Arroz',
  'Eucalipto / Silvicultura',
  'Outras Culturas / Pousio'
];
