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

// src/app/pages/relatorios/relatorio.service.ts
var RelatorioService = class _RelatorioService {
  http = inject(HttpClient);
  obterSafrasPorGleba(idGleba) {
    return this.http.get(`${environment.urlProc}/relatorio/gleba/${idGleba}/safras`);
  }
  obterAtestadoPorGlebaESafra(idGleba, safra) {
    let params = new HttpParams();
    if (safra) {
      params = params.set("safra", safra);
    }
    return this.http.get(`${environment.urlProc}/relatorio/gleba/${idGleba}/atestado-detalhes`, { params });
  }
  obterDetalhesAtestadoPorGleba(idGleba) {
    return this.http.get(`${environment.urlProc}/relatorio/gleba/${idGleba}/atestado-detalhes`);
  }
  exportarAtestadoPdf(idGleba) {
    return this.http.get(`${environment.urlProc}/relatorio/gleba/${idGleba}/exportar-pdf`, { responseType: "blob" });
  }
  /**
   * 🟢 NOVO: Busca as métricas e consolidado do Dashboard de Relatórios do Analista
   */
  obterDashboardAnalista(filtros) {
    let params = new HttpParams();
    if (filtros) {
      if (filtros.data_inicio)
        params = params.set("data_inicio", filtros.data_inicio);
      if (filtros.data_fim)
        params = params.set("data_fim", filtros.data_fim);
      if (filtros.safra)
        params = params.set("safra", filtros.safra);
      if (filtros.status)
        params = params.set("status", filtros.status);
      if (filtros.codigo_car)
        params = params.set("codigo_car", filtros.codigo_car);
    }
    return this.http.get(`${environment.urlProc}/relatorio/analista/dashboard`, { params });
  }
  /**
   * 🟢 NOVO: Exporta o PDF oficial assinado da contestação do analista
   */
  exportarContestacaoPdf(idContestacao) {
    return this.http.get(`${environment.urlProc}/relatorio/contestacao/${idContestacao}/exportar-pdf`, { responseType: "blob" });
  }
  static \u0275fac = function RelatorioService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RelatorioService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _RelatorioService, factory: _RelatorioService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RelatorioService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  RelatorioService
};
//# sourceMappingURL=chunk-T5UMIEVN.mjs.map
