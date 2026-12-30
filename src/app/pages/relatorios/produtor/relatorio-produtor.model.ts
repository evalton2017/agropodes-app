export type StatusAtestado = 'APTO' | 'EM ANÁLISE' | 'NÃO APTO' | 'RASCUNHO';
export type TipoFaseLinhaTempo = 'Plantio' | 'Desenvolvimento' | 'Colheita' | 'Auditoria';
export type TipoEventoLinhaTempo = 'Estimado' | 'Realizado' | 'Pendente';


export interface CardGleba {
  nome_gleba: string;
  cultura_principal: string;
  cultura_identificada?: string | null;
  safra: string;
  periodo_analisado: string;
  status_atestado: string;
  status_processamento?: string | null;
  status_elegibilidade_atestado?: string | null;
  data_emissao_atestado: string | Date;
  area_hectares: number;
}

export interface ResumoConformidade {
  ambiental_status?: string | null;
  agricola_status?: string | null;
  zarc_status?: string | null;
  produtividade_status?: string | null;
  ambiental_conforme: boolean;
  agricola_conforme: boolean;
  boas_praticas_conforme: boolean;
  zarc_conforme: boolean;
  produtividade_conforme: boolean;
  produtividade_estimada_sacas: number;
  produtividade_declarada_sacas: number;
}

export interface InformacoesGleba {
  municipio_uf: string;
  codigo_car: string;
  coordenadas_centroide: string;
  geometria_wkt?: string;
  data_cadastro: string | Date;
}

export interface EventoLinhaTempo {
  fase: string;
  data_evento: string | Date | null;
  tipo: string;
}

export interface MetricasProdutividade {
  declarado_sacas_ha: number | null;
  estimado_ia_sacas_ha: number | null;
  referencia_regional_sacas_ha: number | null;
  status_compatibilidade?: string | null;
  metodologia?: string | null;
  hash_estimativa?: string | null;
  unidade?: string;
}

export interface DadosAtestado {
  codigo_atestado: string;
  orgao_emissor: string;
  metodo_validacao: string;
  validade_inicio: string | Date;
  validade_fim: string | Date;
  hash_documento_blockchain: string;
}

export interface AtestadoDetalhadoResponse {
  cabecalho: CardGleba;
  conformidade: ResumoConformidade;
  informacoes_gerais: InformacoesGleba;
  linha_tempo_safra: EventoLinhaTempo[];
  produtividade: MetricasProdutividade;
  metadados_atestado: DadosAtestado;
}

export interface GlebaItemLista {
  id_gleba: number;
  codigo_identificador: string; // Ex: GLB-001
  nome_gleba: string;
  area_hectares: number;
  status_atestado: 'APTO' | 'EM ANÁLISE' | 'NÃO APTO' | 'RASCUNHO';
  data_emissao_atestado: string | Date | null;
}

