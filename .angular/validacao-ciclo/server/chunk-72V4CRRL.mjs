import './polyfills.server.mjs';
import {
  HttpClient,
  HttpParams,
  environment
} from "./chunk-OF4M3TVI.mjs";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-D6EDYFVF.mjs";

// src/app/pages/contestacoes/service/contestacaoService.service.ts
var ContestacaoService = class _ContestacaoService {
  http;
  constructor(http) {
    this.http = http;
  }
  obterDetalhesConflitosGleba(idGleba) {
    return this.http.get(`${environment.urlProc}/contestacoes/gleba/${idGleba}/detalhes-conflitos`);
  }
  cadastrarContestacao(formData) {
    return this.http.post(`${environment.urlProc}/contestacoes/gleba`, formData);
  }
  /**
   * Busca as detecções e dados espaciais de uma propriedade pelo ID
   */
  obterDetalhesConflitosPropriedade(idPropriedade) {
    return this.http.get(`${environment.urlProc}/propriedades/${idPropriedade}`);
  }
  /**
   * Envia o formulário (FormData) com o polígono desenhado e imagem anexada da propriedade
   */
  cadastrarContestacaoPropriedade(formData) {
    return this.http.post(`${environment.urlProc}/contestacoes/propriedade`, formData);
  }
  listarAcompanhamento(idProdutor) {
    return this.http.get(`${environment.urlProc}/contestacoes/acompanhamento/produtor/${idProdutor}`);
  }
  obterDetalhesContestacao(idContestacao) {
    return this.http.get(`${environment.urlProc}/contestacoes/detalhes/${idContestacao}`);
  }
  cancelarContestacao(idContestacao) {
    return this.http.put(`${environment.urlProc}/contestacoes/cancelar/${idContestacao}`, {});
  }
  downloadRelatorioPdf(idContestacao) {
    return this.http.get(`${environment.urlProc}/relatorio/contestacao/${idContestacao}/exportar-pdf`, {
      responseType: "blob"
    });
  }
  listarContestacoes(dataInicio, dataFim, statusContestacao, limite = 50, offset = 0) {
    let params = new HttpParams().set("limite", limite.toString()).set("offset", offset.toString());
    if (dataInicio)
      params = params.set("data_inicio", dataInicio);
    if (dataFim)
      params = params.set("data_fim", dataFim);
    if (statusContestacao)
      params = params.set("status_contestacao", statusContestacao);
    return this.http.get(`${environment.urlProc}/contestacoes`, { params });
  }
  obterAprovacoesPendentes(limite = 50, offset = 0) {
    const params = new HttpParams().set("limite", limite.toString()).set("offset", offset.toString());
    return this.http.get(`${environment.urlProc}/contestacoes/aprovacoes-pendentes`, { params });
  }
  enviarParecerAnalistaMultipart(idContestacao, parecer, statusFinal, arquivos) {
    const formData = new FormData();
    formData.append("parecer_analista", parecer);
    formData.append("status_final", statusFinal);
    if (arquivos && arquivos.length > 0) {
      arquivos.forEach((file) => {
        formData.append("arquivos", file, file.name);
      });
    }
    return this.http.post(`${environment.urlProc}/contestacoes/parecer-analista/${idContestacao}`, formData);
  }
  static \u0275fac = function ContestacaoService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ContestacaoService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ContestacaoService, factory: _ContestacaoService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContestacaoService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  ContestacaoService
};
//# sourceMappingURL=chunk-72V4CRRL.mjs.map
