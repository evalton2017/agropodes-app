import './polyfills.server.mjs';
import {
  Injectable,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-W6DPN5J2.mjs";

// src/app/pages/dashboard/service/dashboard-filtro.service.ts
var DashboardFiltroService = class _DashboardFiltroService {
  filtrosAtivos = signal({
    safra: "2025/2026",
    estado: "Todos"
  }, ...ngDevMode ? [{ debugName: "filtrosAtivos" }] : []);
  definirFiltros(novosFiltros) {
    this.filtrosAtivos.set(novosFiltros);
  }
  static \u0275fac = function DashboardFiltroService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardFiltroService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DashboardFiltroService, factory: _DashboardFiltroService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardFiltroService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  DashboardFiltroService
};
//# sourceMappingURL=chunk-A57MX3FR.mjs.map
