
export interface RespostaDashboardProdutor {
  produtor_nome: string;
  safra_selecionada: string;
  glebas_ativas_total: number;
  glebas_monitoradas_pct: number | null;
  conformidade_ambiental_pct: number | null;
  area_conforme_ha: number | null;
  area_total_ha: number;
  total_municipios: number;
  atestados_emitidos_total: number | null;
  alertas_total: number | null;
  proxima_validacao_data: string;
}

export interface GlebaGeometriaResponse {
  idGleba: number;
  idProdutor: number;
  codigoCar: string;
  nomeGleba: string;
  nomeMunicipio:string;
  geometria: string;
  areaHectares: number;
  culturaDeclarada: string;
  dataCriacao: string;
  dataEstimadaPlantio: string;
  rasterPeriodo?: RasterPeriodoResponse;
  // PROPRIEDADES ANALÍTICAS INCORPORADAS DA API PYTHON:
  statusVmg: 'CONFORME' | 'ATENCAO' | 'NAO_CONFORME';
  conformidadePct: number;
}

export interface ItemStatusPizza {
  status: string;
  quantidade: number;
  percentual: number;
}

export interface AtividadeAgendada {
  tipo_atividade: string;
  descricao: string;
  data_prevista: string;
}

export interface RespostaStatusAtividades {
  status_glebas: {
    total: number;
    detalhes: ItemStatusPizza[];
  };
  proximas_atividades: AtividadeAgendada[];
}

export interface Criterio {
  criterio: string;
  status: string;
  area_ha: number | null;
  percentual: number | null;
}

export interface RespostaConformidadeAmbientalDTO {
  id_gleba: number;
  criterios: Criterio[];
  conformidade_geral_pct: number | null;
}

export interface ClimaResumoResponse {
  data_inicio?: string | null;
  data_fim?: string | null;
  chuva_acumulada_mm: number | null;
  chuva_variacao_vs_media: number | null;
  temperatura_media_celsius: number | null;
  temperatura_variacao_vs_media: number | null;
  dias_sem_chuva: number | null;
  dias_sem_chuva_variacao_vs_media: number | null;
  velocidade_vento_km_h: number | null;
  velocidade_vento_status: string | null;
}

export interface SerieProdutividadeMensal {
  mes: string;
  valor: number;
}

export interface ProdutividadeEstimadaResponse {
  estimativas_em_revisao?: number;
  safra: string;
  media_geral_sc_ha: number;
  volume_total_sacas: number;
  area_total_ha: number;
  grafico_linha: SerieProdutividadeMensal[];
}

export interface RasterPeriodoResponse {
  idRaster: number;
  dataCaptura: string;
  rasterUrl: string;
  cloudCover: number;
  ndviMean?: number;
  bbox?: [number, number, number, number];
}

export interface GlebaItem {
  safraPadrao?: string | null;
  indicadores?: Record<string, {
    ambiental?: string | null;
    declarada?: string | null;
    cultura?: string | null;
    zarc?: string | null;
    produtividade?: string | null;
    atestado?: string | null;
  }>;
  idGleba: number;
  idProdutor: number;
  codigoCar: string;
  geometria: string;
  areaHectares: number;
  culturaDeclarada: string;
  statusVmg: string;
  conformidadePct: number;
  dataCriacao: string;
  dataEstimadaPlantio: string;
}
