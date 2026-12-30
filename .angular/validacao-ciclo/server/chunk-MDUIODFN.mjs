import './polyfills.server.mjs';
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext
} from "./chunk-D6EDYFVF.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/relatorios/analista/relatorio-analista.component.ts
var _c0 = ["class", "component"];
var RelatorioAnalistaComponent = class _RelatorioAnalistaComponent {
  static \u0275fac = function RelatorioAnalistaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RelatorioAnalistaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RelatorioAnalistaComponent, selectors: [["app-relatorio-analista", 8, "component"]], attrs: _c0, decls: 2, vars: 0, template: function RelatorioAnalistaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "p");
      \u0275\u0275text(1, "relatorio-analista.component works!");
      \u0275\u0275domElementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RelatorioAnalistaComponent, [{
    type: Component,
    args: [{ selector: "app-relatorio-analista.component", imports: [], template: "<p>relatorio-analista.component works!</p>\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RelatorioAnalistaComponent, { className: "RelatorioAnalistaComponent", filePath: "src/app/pages/relatorios/analista/relatorio-analista.component.ts", lineNumber: 9 });
})();
export {
  RelatorioAnalistaComponent
};
//# sourceMappingURL=chunk-MDUIODFN.mjs.map
