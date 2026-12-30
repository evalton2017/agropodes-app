
export interface DetalhamentoAmbiental {
  reserva_legal: any;
}

export type ImovelAmbiental = import('../../pages/model/gleba.model').CarFeicoesAmbientaisResponse & {
  detalhamento_ambiental?: DetalhamentoAmbiental;
};
