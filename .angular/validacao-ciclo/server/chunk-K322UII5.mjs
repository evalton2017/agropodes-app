import './polyfills.server.mjs';
import {
  MatSnackBar
} from "./chunk-67T4JWDV.mjs";
import {
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-D6EDYFVF.mjs";

// src/app/components/service/alert.service.ts
var AlertService = class _AlertService {
  snackBar = inject(MatSnackBar);
  success(message) {
    this.openSnackBar(message, "sucesso");
  }
  error(message) {
    this.openSnackBar(message, "erro");
  }
  warning(message) {
    this.openSnackBar(message, "alerta");
  }
  openSnackBar(message, type) {
    let panelClass = "snackbar-sucesso";
    if (type === "erro")
      panelClass = "snackbar-erro";
    if (type === "alerta")
      panelClass = "snackbar-alerta";
    this.snackBar.open(message, "\u2715", {
      duration: 4e3,
      horizontalPosition: "right",
      verticalPosition: "top",
      panelClass: [panelClass]
    });
  }
  static \u0275fac = function AlertService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlertService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AlertService, factory: _AlertService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  AlertService
};
//# sourceMappingURL=chunk-K322UII5.mjs.map
