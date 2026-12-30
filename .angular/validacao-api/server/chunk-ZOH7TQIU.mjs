import './polyfills.server.mjs';
import {
  HttpClient,
  HttpParams,
  environment
} from "./chunk-3WEWMDMD.mjs";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-W6DPN5J2.mjs";

// src/app/pages/dashboard/service/dashboard-analista.service.ts
var DashboardAnalistaService = class _DashboardAnalistaService {
  http;
  baseUrl = `${environment.urlProc}/dashboard`;
  constructor(http) {
    this.http = http;
  }
  obterParametrosFiltro(filtros) {
    let params = new HttpParams();
    const safraLimpa = filtros?.safra ? filtros.safra.trim() : "2025/2026";
    params = params.set("safra", safraLimpa);
    if (filtros?.estado && filtros.estado !== "Todos") {
      params = params.set("estado", filtros.estado.trim());
    } else {
      params = params.set("estado", "Todos");
    }
    return params;
  }
  obterDashboardKbpis(filtros) {
    const params = this.obterParametrosFiltro(filtros);
    return this.http.get(`${this.baseUrl}/consolidado`, { params });
  }
  obterDashboardDistribuicaoEstado(filtros) {
    return this.http.get(`${this.baseUrl}/grafico/estados?safra=${filtros.safra}`);
  }
  obterDashboardCultura(filtros) {
    const params = this.obterParametrosFiltro(filtros);
    return this.http.get(`${this.baseUrl}/grafico/culturas?safra=${filtros.safra}`, { params });
  }
  obterDashboardAlertas() {
    return this.http.get(`${this.baseUrl}/alertas`);
  }
  obterIaAnaliseAmbiental(filtros) {
    const params = this.obterParametrosFiltro(filtros);
    return this.http.get(`${this.baseUrl}/analise-ambiental`, { params });
  }
  obterIaClassificacaoCulturas(filtros) {
    const params = this.obterParametrosFiltro(filtros);
    return this.http.get(`${this.baseUrl}/ia-classificacao`, { params });
  }
  obterIaProdutividadeEstimada(filtros) {
    const params = this.obterParametrosFiltro(filtros);
    return this.http.get(`${this.baseUrl}/produtividade-estimada`, { params });
  }
  obterIaResumoClimatico(filtros) {
    const params = this.obterParametrosFiltro(filtros);
    return this.http.get(`${this.baseUrl}/resumo-climatico`, { params });
  }
  obterUltimosAtestados(filtros) {
    const params = this.obterParametrosFiltro(filtros);
    return this.http.get(`${this.baseUrl}/ultimos-atestados`, { params });
  }
  obterEventosClimaticosRecentes(filtros) {
    const params = this.obterParametrosFiltro(filtros);
    return this.http.get(`${this.baseUrl}/eventos-climaticos`, { params });
  }
  obterTimelineGleba(idGleba) {
    return this.http.get(`${this.baseUrl}/timeline/${idGleba}`);
  }
  obterSafrasDisponiveis() {
    return this.http.get(`${this.baseUrl}/safras`);
  }
  obterGlebasListagem(filtros) {
    let params = new HttpParams();
    if (filtros) {
      if (filtros.uf && filtros.uf.toUpperCase() !== "TODOS") {
        params = params.set("uf", filtros.uf);
      }
      if (filtros.busca && filtros.busca.trim() !== "") {
        params = params.set("busca", filtros.busca.trim());
      }
      if (filtros.pagina) {
        params = params.set("pagina", filtros.pagina.toString());
      }
      if (filtros.limite) {
        params = params.set("limite", filtros.limite.toString());
      }
    }
    return this.http.get(`${this.baseUrl}/glebas`, { params });
  }
  obterDetalheGleba(idGleba) {
    return this.http.get(`${this.baseUrl}/glebas/${idGleba}`);
  }
  emitirAtestadoConformidade(idGleba) {
    return this.http.post(`${this.baseUrl}/glebas/${idGleba}/emitir-atestado`, {});
  }
  static \u0275fac = function DashboardAnalistaService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardAnalistaService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DashboardAnalistaService, factory: _DashboardAnalistaService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardAnalistaService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  DashboardAnalistaService
};
//# sourceMappingURL=chunk-ZOH7TQIU.mjs.map
