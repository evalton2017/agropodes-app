export interface ItemSerieTemporalRaster {
  idRaster: number;
  dataCaptura: string;
  cloudCover: number;
  ndviMean: number;
  rasterUrl: string;
}

export interface CardHeaderGleba {
  safra: string;
  statusSafra: string;
  cultura: string;
  areaHa: number;
  municipioUf: string;
  iuIdentificadorUnico: string;
}

export interface ResumoMetricasAgricolas {
  produtividadeScHa: number | null;
  produtividadeStatus?: string | null;
  produtividadeDataCalculo?: string | null;
  dataPlantio: string;
  dataColheita: string;
  zarcStatus: string;
  ndviMedio: number | null;
  chuvaAcumuladaMm: number | null;
  temperaturaMediaC: number | null;
  materiaOrganicaPct: number | null;
  conformidadeSocioambiental: string;
}

export interface RespostaVerificacaoAgricola {
  idGleba: number;
  geometria: string;
  header: CardHeaderGleba;
  metricas: ResumoMetricasAgricolas;
  serieTemporalRasters: ItemSerieTemporalRaster[];
}
