import './polyfills.server.mjs';
import {
  GlebaService
} from "./chunk-IIMJ7CYE.mjs";
import {
  CommonModule
} from "./chunk-TNGPTFJL.mjs";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-TNOAQXMK.mjs";

// src/app/components/safras-glebas/seletor-safras.component.ts
var _forTrack0 = ($index, $item) => $item.id_safra;
function SeletorSafrasComponent_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 6);
    \u0275\u0275domListener("click", function SeletorSafrasComponent_Conditional_3_For_2_Template_button_click_0_listener() {
      const s_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selecionarSafra(s_r2));
    });
    \u0275\u0275domElementStart(1, "span", 7);
    \u0275\u0275text(2, "\u25C6");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "span", 8);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "span", 9);
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const s_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", (ctx_r2.safraAtiva == null ? null : ctx_r2.safraAtiva.id_safra) === s_r2.id_safra);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r2.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r2.status);
  }
}
function SeletorSafrasComponent_Conditional_3_ForEmpty_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 5);
    \u0275\u0275text(1, "Nenhuma safra dispon\xEDvel para esta gleba.");
    \u0275\u0275domElementEnd();
  }
}
function SeletorSafrasComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 2);
    \u0275\u0275repeaterCreate(1, SeletorSafrasComponent_Conditional_3_For_2_Template, 7, 4, "button", 4, _forTrack0, false, SeletorSafrasComponent_Conditional_3_ForEmpty_3_Template, 2, 0, "div", 5);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.safrasMapeadas);
  }
}
function SeletorSafrasComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 3);
    \u0275\u0275domElement(1, "span", 10);
    \u0275\u0275domElementStart(2, "span");
    \u0275\u0275text(3, "Carregando hist\xF3rico de safras...");
    \u0275\u0275domElementEnd()();
  }
}
var SeletorSafrasComponent = class _SeletorSafrasComponent {
  idGleba;
  safraSelecionada = new EventEmitter();
  glebaService = inject(GlebaService);
  safrasMapeadas = [];
  safraAtiva = null;
  carregando = false;
  ngOnChanges(changes) {
    if (changes["idGleba"] && this.idGleba) {
      this.carregarSafrasGleba(this.idGleba);
    }
  }
  carregarSafrasGleba(idGleba) {
    this.carregando = true;
    this.glebaService.buscarSafra(idGleba).subscribe({
      next: (res) => {
        if (res && res.safras && res.safras.length > 0) {
          this.safrasMapeadas = res.safras.map((s) => {
            const isVigente = s === res.safra_principal;
            return {
              id_safra: s,
              label: s,
              status: isVigente ? "Vigente" : "Conclu\xEDda",
              vigente: isVigente
            };
          });
          const principal = this.safrasMapeadas.find((s) => s.vigente) || this.safrasMapeadas[0];
          this.selecionarSafra(principal);
        } else {
          this.safrasMapeadas = [];
          this.safraAtiva = null;
        }
        this.carregando = false;
      },
      error: (err) => {
        console.error(`Erro ao carregar safras da gleba ${idGleba}:`, err);
        this.safrasMapeadas = [];
        this.safraAtiva = null;
        this.carregando = false;
      }
    });
  }
  selecionarSafra(safra) {
    this.safraAtiva = safra;
    this.safraSelecionada.emit(safra);
  }
  static \u0275fac = function SeletorSafrasComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SeletorSafrasComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SeletorSafrasComponent, selectors: [["app-seletor-safras"]], inputs: { idGleba: "idGleba" }, outputs: { safraSelecionada: "safraSelecionada" }, features: [\u0275\u0275NgOnChangesFeature], decls: 5, vars: 1, consts: [[1, "seletor-safras-container"], [1, "seletor-titulo"], [1, "safras-grid", "animate-fade-in"], [1, "safras-loading"], ["type", "button", 1, "btn-safra", 3, "selected"], [1, "empty-safras"], ["type", "button", 1, "btn-safra", 3, "click"], [1, "diamond-icon"], [1, "safra-label"], [1, "status-tag"], [1, "pulse-dot"]], template: function SeletorSafrasComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "span", 1);
      \u0275\u0275text(2, "HIST\xD3RICO DE 60 MESES \u2013 SELECIONE A SAFRA");
      \u0275\u0275domElementEnd();
      \u0275\u0275conditionalCreate(3, SeletorSafrasComponent_Conditional_3_Template, 4, 1, "div", 2)(4, SeletorSafrasComponent_Conditional_4_Template, 4, 0, "div", 3);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275conditional(!ctx.carregando ? 3 : 4);
    }
  }, dependencies: [CommonModule], styles: ['@charset "UTF-8";\n\n\n\n.seletor-safras-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  margin-bottom: 1.5rem;\n  font-family: var(--font-body, "Inter", sans-serif);\n  width: 100%;\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .seletor-titulo[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: var(--lima, #a3e635);\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .safras-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  align-items: center;\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .btn-safra[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: rgba(255, 255, 255, 0.03);\n  border: 1px solid var(--white-12, rgba(255, 255, 255, 0.12));\n  border-radius: 8px;\n  padding: 0.6rem 1rem;\n  color: var(--white-80, rgba(255, 255, 255, 0.8));\n  font-size: 0.85rem;\n  cursor: pointer;\n  transition: all 0.2s ease-in-out;\n  outline: none;\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .btn-safra[_ngcontent-%COMP%]   .diamond-icon[_ngcontent-%COMP%] {\n  font-size: 0.6rem;\n  color: var(--white-40, rgba(255, 255, 255, 0.4));\n  transition: color 0.2s ease;\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .btn-safra[_ngcontent-%COMP%]   .safra-label[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .btn-safra[_ngcontent-%COMP%]   .status-tag[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--white-60, rgba(255, 255, 255, 0.6));\n  font-weight: 400;\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .btn-safra[_ngcontent-%COMP%]:hover {\n  border-color: var(--lima, #a3e635);\n  background: rgba(163, 230, 53, 0.08);\n  color: var(--white, #ffffff);\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .btn-safra[_ngcontent-%COMP%]:hover   .diamond-icon[_ngcontent-%COMP%] {\n  color: var(--lima, #a3e635);\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .btn-safra.selected[_ngcontent-%COMP%] {\n  background: var(--lima, #a3e635) !important;\n  color: var(--night, #06120e) !important;\n  border-color: var(--lima, #a3e635) !important;\n  font-weight: 700;\n  box-shadow: 0 0 12px rgba(163, 230, 53, 0.25);\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .btn-safra.selected[_ngcontent-%COMP%]   .diamond-icon[_ngcontent-%COMP%], \n.seletor-safras-container[_ngcontent-%COMP%]   .btn-safra.selected[_ngcontent-%COMP%]   .status-tag[_ngcontent-%COMP%] {\n  color: var(--night, #06120e) !important;\n  font-weight: 600;\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .safras-loading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.8rem;\n  color: var(--white-60, rgba(255, 255, 255, 0.6));\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .safras-loading[_ngcontent-%COMP%]   .pulse-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background-color: var(--lima, #a3e635);\n  animation: _ngcontent-%COMP%_pulse 1.5s infinite;\n}\n.seletor-safras-container[_ngcontent-%COMP%]   .empty-safras[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: var(--white-60, rgba(255, 255, 255, 0.6));\n  font-style: italic;\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0% {\n    transform: scale(0.95);\n    opacity: 0.5;\n  }\n  50% {\n    transform: scale(1.2);\n    opacity: 1;\n  }\n  100% {\n    transform: scale(0.95);\n    opacity: 0.5;\n  }\n}\n.animate-fade-in[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.25s ease-in-out;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(2px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=seletor-safras.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SeletorSafrasComponent, [{
    type: Component,
    args: [{ selector: "app-seletor-safras", standalone: true, imports: [CommonModule], template: '<div class="seletor-safras-container">\r\n  <span class="seletor-titulo">HIST\xD3RICO DE 60 MESES \u2013 SELECIONE A SAFRA</span>\r\n\r\n  @if (!carregando) {\r\n    <div class="safras-grid animate-fade-in">\r\n      @for (s of safrasMapeadas; track s.id_safra) {\r\n        <button\r\n          type="button"\r\n          class="btn-safra"\r\n          [class.selected]="safraAtiva?.id_safra === s.id_safra"\r\n          (click)="selecionarSafra(s)"\r\n        >\r\n          <span class="diamond-icon">\u25C6</span>\r\n          <span class="safra-label">{{ s.label }}</span>\r\n          <span class="status-tag">{{ s.status }}</span>\r\n        </button>\r\n      } @empty {\r\n        <div class="empty-safras">Nenhuma safra dispon\xEDvel para esta gleba.</div>\r\n      }\r\n    </div>\r\n  } @else {\r\n    <div class="safras-loading">\r\n      <span class="pulse-dot"></span>\r\n      <span>Carregando hist\xF3rico de safras...</span>\r\n    </div>\r\n  }\r\n</div>\r\n', styles: ['@charset "UTF-8";\n\n/* src/app/components/safras-glebas/seletor-safras.component.scss */\n.seletor-safras-container {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  margin-bottom: 1.5rem;\n  font-family: var(--font-body, "Inter", sans-serif);\n  width: 100%;\n}\n.seletor-safras-container .seletor-titulo {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: var(--lima, #a3e635);\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.seletor-safras-container .safras-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  align-items: center;\n}\n.seletor-safras-container .btn-safra {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: rgba(255, 255, 255, 0.03);\n  border: 1px solid var(--white-12, rgba(255, 255, 255, 0.12));\n  border-radius: 8px;\n  padding: 0.6rem 1rem;\n  color: var(--white-80, rgba(255, 255, 255, 0.8));\n  font-size: 0.85rem;\n  cursor: pointer;\n  transition: all 0.2s ease-in-out;\n  outline: none;\n}\n.seletor-safras-container .btn-safra .diamond-icon {\n  font-size: 0.6rem;\n  color: var(--white-40, rgba(255, 255, 255, 0.4));\n  transition: color 0.2s ease;\n}\n.seletor-safras-container .btn-safra .safra-label {\n  font-weight: 600;\n}\n.seletor-safras-container .btn-safra .status-tag {\n  font-size: 0.75rem;\n  color: var(--white-60, rgba(255, 255, 255, 0.6));\n  font-weight: 400;\n}\n.seletor-safras-container .btn-safra:hover {\n  border-color: var(--lima, #a3e635);\n  background: rgba(163, 230, 53, 0.08);\n  color: var(--white, #ffffff);\n}\n.seletor-safras-container .btn-safra:hover .diamond-icon {\n  color: var(--lima, #a3e635);\n}\n.seletor-safras-container .btn-safra.selected {\n  background: var(--lima, #a3e635) !important;\n  color: var(--night, #06120e) !important;\n  border-color: var(--lima, #a3e635) !important;\n  font-weight: 700;\n  box-shadow: 0 0 12px rgba(163, 230, 53, 0.25);\n}\n.seletor-safras-container .btn-safra.selected .diamond-icon,\n.seletor-safras-container .btn-safra.selected .status-tag {\n  color: var(--night, #06120e) !important;\n  font-weight: 600;\n}\n.seletor-safras-container .safras-loading {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.8rem;\n  color: var(--white-60, rgba(255, 255, 255, 0.6));\n}\n.seletor-safras-container .safras-loading .pulse-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background-color: var(--lima, #a3e635);\n  animation: pulse 1.5s infinite;\n}\n.seletor-safras-container .empty-safras {\n  font-size: 0.8rem;\n  color: var(--white-60, rgba(255, 255, 255, 0.6));\n  font-style: italic;\n}\n@keyframes pulse {\n  0% {\n    transform: scale(0.95);\n    opacity: 0.5;\n  }\n  50% {\n    transform: scale(1.2);\n    opacity: 1;\n  }\n  100% {\n    transform: scale(0.95);\n    opacity: 0.5;\n  }\n}\n.animate-fade-in {\n  animation: fadeIn 0.25s ease-in-out;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(2px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=seletor-safras.component.css.map */\n'] }]
  }], null, { idGleba: [{
    type: Input,
    args: [{ required: true }]
  }], safraSelecionada: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SeletorSafrasComponent, { className: "SeletorSafrasComponent", filePath: "src/app/components/safras-glebas/seletor-safras.component.ts", lineNumber: 20 });
})();

export {
  SeletorSafrasComponent
};
//# sourceMappingURL=chunk-EV2BULWK.mjs.map
