import './polyfills.server.mjs';
import {
  HttpClient,
  HttpParams,
  environment
} from "./chunk-OF4M3TVI.mjs";
import {
  Injectable,
  map,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-D6EDYFVF.mjs";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// src/app/pages/dashboard/service/dashboard-produtor.service.ts
var DashboardProdutorService = class _DashboardProdutorService {
  http;
  baseUrl = `${environment.urlProc}/dashboard-produtor`;
  constructor(http) {
    this.http = http;
  }
  /**
   * Configura os parâmetros padrão das requisições incluindo o id_gleba quando houver
   */
  configurarParametrosPadrao(idProdutor, filtros) {
    const safraLimpa = filtros?.safra ? filtros.safra.trim() : "2025/2026";
    let params = new HttpParams().set("id_produtor", idProdutor.toString()).set("safra", safraLimpa);
    if (filtros?.idGleba) {
      params = params.set("id_gleba", filtros.idGleba.toString());
    }
    return params;
  }
  obterResumoProdutor(idProdutor, filtros) {
    const params = this.configurarParametrosPadrao(idProdutor, filtros);
    return this.http.get(`${this.baseUrl}/resumo`, { params }).pipe(map((dados) => __spreadProps(__spreadValues({}, dados), {
      area_conforme_ha: Number(dados.area_conforme_ha),
      area_total_ha: Number(dados.area_total_ha),
      glebas_monitoradas_pct: Number(dados.glebas_monitoradas_pct),
      conformidade_ambiental_pct: Number(dados.conformidade_ambiental_pct)
    })));
  }
  obterGlebasGeometria(idProdutor, filtros) {
    const params = this.configurarParametrosPadrao(idProdutor, filtros);
    return this.http.get(`${environment.urlProc}/produtor/${idProdutor}/glebas`, { params });
  }
  obterConformidadeAmbiental(idProdutor, filtros) {
    const params = this.configurarParametrosPadrao(idProdutor, filtros);
    return this.http.get(`${this.baseUrl}/conformidade-ambiental`, { params });
  }
  obterStatusEAtividades(idProdutor, filtros) {
    const params = this.configurarParametrosPadrao(idProdutor, filtros);
    return this.http.get(`${this.baseUrl}/status-atividades`, { params });
  }
  obterProdutividadeEstimada(idProdutor, filtros) {
    const params = this.configurarParametrosPadrao(idProdutor, filtros);
    return this.http.get(`${this.baseUrl}/produtividade-estimada`, { params });
  }
  obterResumoClimatico(idProdutor, filtros, dias = 60) {
    let params = this.configurarParametrosPadrao(idProdutor, filtros);
    params = params.set("dias", dias.toString());
    return this.http.get(`${this.baseUrl}/clima-resumo`, { params });
  }
  obterSafrasDisponiveis(idProdutor) {
    return this.http.get(`${this.baseUrl}/safras-disponiveis`, { params: { id_produtor: idProdutor } });
  }
  static \u0275fac = function DashboardProdutorService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardProdutorService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DashboardProdutorService, factory: _DashboardProdutorService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardProdutorService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  DashboardProdutorService
};
//# sourceMappingURL=chunk-IUV4JQGK.mjs.map
