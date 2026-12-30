import './polyfills.server.mjs';
import {
  Injectable,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-D6EDYFVF.mjs";

// src/app/shared/service/loading.service.ts
var LoadingService = class _LoadingService {
  // Signal privado para controlar o estado
  loadingSignal = signal(false, ...ngDevMode ? [{ debugName: "loadingSignal" }] : []);
  // Exposição pública do sinal apenas para leitura
  isLoading = this.loadingSignal.asReadonly();
  show() {
    this.loadingSignal.set(true);
  }
  hide() {
    this.loadingSignal.set(false);
  }
  static \u0275fac = function LoadingService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoadingService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LoadingService, factory: _LoadingService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoadingService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  LoadingService
};
//# sourceMappingURL=chunk-2O5O7FM5.mjs.map
