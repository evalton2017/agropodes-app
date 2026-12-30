import './polyfills.server.mjs';
import {
  AppGlebasListComponent
} from "./chunk-YW2RLBQX.mjs";
import {
  CadernoCampoDetalhadoComponent
} from "./chunk-636JRM4K.mjs";
import "./chunk-72FWEPFX.mjs";
import "./chunk-PQN5ACQC.mjs";
import "./chunk-PDQSGTMW.mjs";
import "./chunk-KEBULVAN.mjs";
import "./chunk-DSGTTF6Q.mjs";
import "./chunk-B4CZA6ZH.mjs";
import "./chunk-BEPBGJMS.mjs";
import "./chunk-KJTOIUMZ.mjs";
import "./chunk-CTF76GOZ.mjs";
import "./chunk-UGNRRCAS.mjs";
import "./chunk-PIX6DVSG.mjs";
import "./chunk-KP3D33X5.mjs";
import "./chunk-YTIJEWFR.mjs";
import "./chunk-EZIPWNBP.mjs";
import "./chunk-X37ZZTG6.mjs";
import {
  CommonModule
} from "./chunk-TNGPTFJL.mjs";
import {
  Component,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext
} from "./chunk-TNOAQXMK.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/monitoramento/analista/clima/clima-page.component.ts
function ClimaPageComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "header", 1)(1, "h2", 2);
    \u0275\u0275text(2, "An\xE1lise e Diagn\xF3stico Clim\xE1tico");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 3);
    \u0275\u0275text(4, " Selecione uma gleba para visualizar a interpola\xE7\xE3o de dados do INMET e o mapa interativo ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "app-glebas-list", 4);
    \u0275\u0275listener("onSelecionarGleba", function ClimaPageComponent_Conditional_1_Template_app_glebas_list_onSelecionarGleba_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.abrirDetalhamento($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(5);
    \u0275\u0275property("modoExibicao", "CLIMA")("modoSelecao", "EMIT")("exibirHeader", false);
  }
}
function ClimaPageComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "button", 6);
    \u0275\u0275listener("click", function ClimaPageComponent_Conditional_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.voltarParaListagem());
    });
    \u0275\u0275elementStart(2, "span", 7);
    \u0275\u0275text(3, "\u2190");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Voltar para Listagem de Glebas ");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(5, "app-caderno-campo-detalhado", 8);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("glebaId", ctx_r1.glebaSelecionada().id_gleba)("caderno", ctx_r1.glebaSelecionada())("focoAbaInicial", "CLIMA");
  }
}
var ClimaPageComponent = class _ClimaPageComponent {
  glebaSelecionada = signal(null, ...ngDevMode ? [{ debugName: "glebaSelecionada" }] : []);
  /**
   * Abre a visão detalhada do caderno de campo para a gleba selecionada.
   */
  abrirDetalhamento(gleba) {
    this.glebaSelecionada.set(gleba);
  }
  /**
   * Retorna para a listagem da Gestão de Glebas Monitoradas.
   */
  voltarParaListagem() {
    this.glebaSelecionada.set(null);
  }
  static \u0275fac = function ClimaPageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClimaPageComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ClimaPageComponent, selectors: [["app-clima-page"]], decls: 3, vars: 1, consts: [[1, "clima-container"], [1, "header-secao"], [1, "header-titulo"], [1, "header-subtitulo"], [3, "onSelecionarGleba", "modoExibicao", "modoSelecao", "exibirHeader"], [1, "voltar-bar"], ["type", "button", 1, "btn-voltar", 3, "click"], [1, "icone-seta"], [3, "glebaId", "caderno", "focoAbaInicial"]], template: function ClimaPageComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, ClimaPageComponent_Conditional_1_Template, 6, 3)(2, ClimaPageComponent_Conditional_2_Template, 6, 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.glebaSelecionada() ? 1 : 2);
    }
  }, dependencies: [
    CommonModule,
    AppGlebasListComponent,
    CadernoCampoDetalhadoComponent
  ], styles: ["\n\n.clima-container[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n  background-color: #f8fafc;\n  min-height: calc(100vh - 64px);\n}\n.clima-container[_ngcontent-%COMP%]   .header-secao[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.clima-container[_ngcontent-%COMP%]   .header-secao[_ngcontent-%COMP%]   .header-titulo[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #0f172a;\n  margin: 0;\n}\n.clima-container[_ngcontent-%COMP%]   .header-secao[_ngcontent-%COMP%]   .header-subtitulo[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  color: #64748b;\n  margin: 0;\n}\n.clima-container[_ngcontent-%COMP%]   .voltar-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.clima-container[_ngcontent-%COMP%]   .voltar-bar[_ngcontent-%COMP%]   .btn-voltar[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background-color: #ffffff;\n  border: 1px solid #cbd5e1;\n  padding: 0.5rem 1rem;\n  border-radius: 0.5rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #334155;\n  cursor: pointer;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n  transition: all 0.2s ease-in-out;\n}\n.clima-container[_ngcontent-%COMP%]   .voltar-bar[_ngcontent-%COMP%]   .btn-voltar[_ngcontent-%COMP%]   .icone-seta[_ngcontent-%COMP%] {\n  font-weight: bold;\n}\n.clima-container[_ngcontent-%COMP%]   .voltar-bar[_ngcontent-%COMP%]   .btn-voltar[_ngcontent-%COMP%]:hover {\n  background-color: #f1f5f9;\n  border-color: #94a3b8;\n  color: #0f172a;\n}\n.clima-container[_ngcontent-%COMP%]   .voltar-bar[_ngcontent-%COMP%]   .btn-voltar[_ngcontent-%COMP%]:active {\n  transform: translateY(1px);\n}\n/*# sourceMappingURL=clima-page.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClimaPageComponent, [{
    type: Component,
    args: [{ selector: "app-clima-page", standalone: true, imports: [
      CommonModule,
      AppGlebasListComponent,
      CadernoCampoDetalhadoComponent
    ], template: `<div class="clima-container">\r
  @if (!glebaSelecionada()) {\r
    <!-- FASE 1: Listagem no padr\xE3o Gest\xE3o de Glebas Monitoradas -->\r
    <header class="header-secao">\r
      <h2 class="header-titulo">An\xE1lise e Diagn\xF3stico Clim\xE1tico</h2>\r
      <p class="header-subtitulo">\r
        Selecione uma gleba para visualizar a interpola\xE7\xE3o de dados do INMET e o mapa interativo\r
      </p>\r
    </header>\r
\r
    <app-glebas-list\r
      [modoExibicao]="'CLIMA'"\r
      [modoSelecao]="'EMIT'"\r
      [exibirHeader]="false"\r
      (onSelecionarGleba)="abrirDetalhamento($event)"\r
    ></app-glebas-list>\r
  } @else {\r
    <!-- FASE 2: Vis\xE3o de Detalhamento com foco em Par\xE2metros Clim\xE1ticos -->\r
    <div class="voltar-bar">\r
      <button class="btn-voltar" type="button" (click)="voltarParaListagem()">\r
        <span class="icone-seta">\u2190</span> Voltar para Listagem de Glebas\r
      </button>\r
    </div>\r
\r
    <app-caderno-campo-detalhado\r
      [glebaId]="glebaSelecionada()!.id_gleba"\r
      [caderno]="glebaSelecionada()"\r
      [focoAbaInicial]="'CLIMA'"\r
    ></app-caderno-campo-detalhado>\r
  }\r
</div>\r
`, styles: ["/* src/app/pages/monitoramento/analista/clima/clima-page.component.scss */\n.clima-container {\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n  background-color: #f8fafc;\n  min-height: calc(100vh - 64px);\n}\n.clima-container .header-secao {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.clima-container .header-secao .header-titulo {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #0f172a;\n  margin: 0;\n}\n.clima-container .header-secao .header-subtitulo {\n  font-size: 0.875rem;\n  color: #64748b;\n  margin: 0;\n}\n.clima-container .voltar-bar {\n  display: flex;\n  align-items: center;\n}\n.clima-container .voltar-bar .btn-voltar {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background-color: #ffffff;\n  border: 1px solid #cbd5e1;\n  padding: 0.5rem 1rem;\n  border-radius: 0.5rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #334155;\n  cursor: pointer;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n  transition: all 0.2s ease-in-out;\n}\n.clima-container .voltar-bar .btn-voltar .icone-seta {\n  font-weight: bold;\n}\n.clima-container .voltar-bar .btn-voltar:hover {\n  background-color: #f1f5f9;\n  border-color: #94a3b8;\n  color: #0f172a;\n}\n.clima-container .voltar-bar .btn-voltar:active {\n  transform: translateY(1px);\n}\n/*# sourceMappingURL=clima-page.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ClimaPageComponent, { className: "ClimaPageComponent", filePath: "src/app/pages/monitoramento/analista/clima/clima-page.component.ts", lineNumber: 19 });
})();
export {
  ClimaPageComponent
};
//# sourceMappingURL=chunk-O6GKMTL5.mjs.map
