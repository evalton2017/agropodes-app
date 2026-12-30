import './polyfills.server.mjs';
import {
  HttpClient,
  HttpParams,
  environment
} from "./chunk-3WEWMDMD.mjs";
import {
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-W6DPN5J2.mjs";

// src/app/pages/financeiro/financeiro.service.ts
var FinanceiroService = class _FinanceiroService {
  http = inject(HttpClient);
  baseUrl = `${environment.urlProc}/financeiro`;
  urlPagamento = `${environment.url}/pagamentos`;
  simularMultasPropriedade(idPropriedade) {
    return this.http.get(`${this.baseUrl}/simular-multa-propriedade/${idPropriedade}`);
  }
  processarMultasPropriedade(idPropriedade, idProdutor) {
    return this.http.post(`${this.baseUrl}/processar-multa-propriedade/${idPropriedade}?id_produtor=${idProdutor}`, {});
  }
  listarMultasProdutor(statusMulta) {
    let params = new HttpParams();
    if (statusMulta) {
      params = params.set("status_multa", statusMulta);
    }
    return this.http.get(`${this.baseUrl}/produtor/multas`, { params });
  }
  obterDetalhesMulta(idMulta) {
    return this.http.get(`${this.baseUrl}/multas/${idMulta}`);
  }
  listarPagamentosProdutor(idProdutor, status) {
    let params = new HttpParams();
    if (status)
      params = params.set("status", status);
    return this.http.get(`${this.urlPagamento}/produtor/${idProdutor}`, { params });
  }
  processarPagamento(payload) {
    return this.http.post(`${this.urlPagamento}/processar`, payload);
  }
  //MOCK Simula o envio de alteração de status via Webhook + RabbitMQ
  simularWebhookMq(codigoTransacao, status) {
    return this.http.post(`${this.urlPagamento}/mock/webhook-status`, null, {
      params: { codigoTransacao, status }
    });
  }
  static \u0275fac = function FinanceiroService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FinanceiroService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FinanceiroService, factory: _FinanceiroService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FinanceiroService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  FinanceiroService
};
//# sourceMappingURL=chunk-RRFVCIZR.mjs.map
