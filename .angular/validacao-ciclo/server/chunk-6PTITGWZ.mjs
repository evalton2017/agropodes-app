import './polyfills.server.mjs';
import {
  CadernoCampoDetalhadoComponent
} from "./chunk-OVT2CAD5.mjs";
import "./chunk-TPAANIQT.mjs";
import {
  MonitoramentoService
} from "./chunk-WFDJ2B4V.mjs";
import {
  DashboardProdutorGlebaCardComponent
} from "./chunk-UVCNZXM3.mjs";
import {
  SeletorSafrasComponent
} from "./chunk-X7HFPMFR.mjs";
import "./chunk-IUV4JQGK.mjs";
import "./chunk-ULUOUH5H.mjs";
import "./chunk-2RMEWGMP.mjs";
import {
  takeUntilDestroyed
} from "./chunk-JHIDLEU5.mjs";
import "./chunk-JYTLS4M3.mjs";
import "./chunk-SKUKPQEI.mjs";
import {
  MatProgressSpinnerModule
} from "./chunk-AKAQXEPG.mjs";
import "./chunk-L6HUYMMI.mjs";
import {
  FormsModule
} from "./chunk-TCLG53A5.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-ASAWKJB6.mjs";
import {
  MatButtonModule
} from "./chunk-EI4IHVXM.mjs";
import "./chunk-2DLQOQ5H.mjs";
import "./chunk-JHUNV5Z3.mjs";
import "./chunk-AF4QVAWH.mjs";
import {
  CommonModule
} from "./chunk-OF4M3TVI.mjs";
import {
  Component,
  DestroyRef,
  inject,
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
} from "./chunk-D6EDYFVF.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/caderno-campo/caderno-campo-page.component.ts
function CadernoCampoPageComponent_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-caderno-campo-detalhado", 7);
  }
  if (rf & 2) {
    const idGleba_r3 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("glebaId", idGleba_r3)("safra", ctx_r1.safraSelecionada())("caderno", ctx_r1.cadernoAtivo());
  }
}
function CadernoCampoPageComponent_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "p");
    \u0275\u0275text(2, "Por favor, selecione uma safra acima para carregar o Caderno de Campo.");
    \u0275\u0275elementEnd()();
  }
}
function CadernoCampoPageComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "app-seletor-safras", 5);
    \u0275\u0275listener("safraSelecionada", function CadernoCampoPageComponent_Conditional_3_Template_app_seletor_safras_safraSelecionada_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSafraSelecionada($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "div", 6);
    \u0275\u0275conditionalCreate(3, CadernoCampoPageComponent_Conditional_3_Conditional_3_Template, 1, 3, "app-caderno-campo-detalhado", 7)(4, CadernoCampoPageComponent_Conditional_3_Conditional_4_Template, 3, 0, "div", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("idGleba", ctx);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.safraSelecionada() ? 3 : 4);
  }
}
function CadernoCampoPageComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "mat-icon", 9);
    \u0275\u0275text(2, "touch_app");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Nenhuma Gleba Selecionada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Selecione uma gleba acima para visualizar o Caderno de Campo do Produtor.");
    \u0275\u0275elementEnd()();
  }
}
var CadernoCampoPageComponent = class _CadernoCampoPageComponent {
  monitoramentoService = inject(MonitoramentoService);
  destroyRef = inject(DestroyRef);
  glebaSelecionadaId = signal(null, ...ngDevMode ? [{ debugName: "glebaSelecionadaId" }] : []);
  safraSelecionada = signal(null, ...ngDevMode ? [{ debugName: "safraSelecionada" }] : []);
  cadernoAtivo = signal(null, ...ngDevMode ? [{ debugName: "cadernoAtivo" }] : []);
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  ngOnInit() {
    console.log("Painel do Caderno de Campo Inicializado.");
  }
  onGlebaSelecionada(idGleba) {
    this.glebaSelecionadaId.set(idGleba);
    this.safraSelecionada.set(null);
    this.cadernoAtivo.set(null);
  }
  /**
   * Disparado quando o seletor emite as safras disponíveis ou a safra clicada
   */
  onSafraSelecionada(event) {
    console.log("\u{1F3AF} [PAGE] Evento de safra recebido do componente seletor:", event);
    if (Array.isArray(event)) {
      if (event.length > 0 && !this.safraSelecionada()) {
        const primeiraSafra = event[0]?.id_safra || event[0]?.label || event[0];
        this.onSafraSelecionada(primeiraSafra);
      }
      return;
    }
    const safraString = typeof event === "string" ? event : event?.id_safra || event?.label || event?.safra || event?.safraAno || "";
    if (!safraString) {
      console.warn("\u26A0\uFE0F [PAGE] Safra string veio vazia!");
      return;
    }
    console.log("\u2705 [PAGE] Safra definida com sucesso:", safraString);
    this.safraSelecionada.set(safraString);
  }
  buscarCadernoCampoGleba(idGleba, safra) {
    this.carregando.set(true);
    this.monitoramentoService.obterCadernoCampo(idGleba, safra).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (resposta) => {
        this.cadernoAtivo.set(resposta);
        this.carregando.set(false);
      },
      error: (err) => {
        console.error("Erro ao buscar Caderno de Campo:", err);
        this.cadernoAtivo.set(null);
        this.carregando.set(false);
      }
    });
  }
  static \u0275fac = function CadernoCampoPageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CadernoCampoPageComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CadernoCampoPageComponent, selectors: [["app-caderno-campo-page"]], decls: 5, vars: 1, consts: [[1, "vmg-caderno-page-container"], [1, "vmg-secao-glebas"], [3, "glebaSelecionadaChange"], [1, "vmg-empty-state"], [1, "vmg-secao-safras"], [3, "safraSelecionada", "idGleba"], [1, "vmg-secao-caderno-main"], [3, "glebaId", "safra", "caderno"], [1, "vmg-empty-state-sub"], [1, "icon-hand"]], template: function CadernoCampoPageComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "app-dashboard-produtor-gleba-card", 2);
      \u0275\u0275listener("glebaSelecionadaChange", function CadernoCampoPageComponent_Template_app_dashboard_produtor_gleba_card_glebaSelecionadaChange_2_listener($event) {
        return ctx.onGlebaSelecionada($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(3, CadernoCampoPageComponent_Conditional_3_Template, 5, 2)(4, CadernoCampoPageComponent_Conditional_4_Template, 7, 0, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance(3);
      \u0275\u0275conditional((tmp_0_0 = ctx.glebaSelecionadaId()) ? 3 : 4, tmp_0_0);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatButtonModule,
    DashboardProdutorGlebaCardComponent,
    SeletorSafrasComponent,
    CadernoCampoDetalhadoComponent
  ], styles: ['@charset "UTF-8";\n\n\n\n.vmg-caderno-page-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  padding: 1.5rem;\n  background-color: transparent;\n  width: 100%;\n  box-sizing: border-box;\n}\n.vmg-caderno-page-container[_ngcontent-%COMP%]   .vmg-secao-glebas[_ngcontent-%COMP%], \n.vmg-caderno-page-container[_ngcontent-%COMP%]   .vmg-secao-safras[_ngcontent-%COMP%], \n.vmg-caderno-page-container[_ngcontent-%COMP%]   .vmg-secao-caderno-main[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.vmg-caderno-page-container[_ngcontent-%COMP%]   .vmg-alertas-container[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.08);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  border-radius: 0.75rem;\n  padding: 1.25rem;\n  margin-top: 1rem;\n}\n.vmg-caderno-page-container[_ngcontent-%COMP%]   .vmg-alertas-container[_ngcontent-%COMP%]   .alerta-titulo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  color: #f87171;\n  font-weight: 600;\n  font-size: 0.95rem;\n  margin-bottom: 0.75rem;\n}\n.vmg-caderno-page-container[_ngcontent-%COMP%]   .vmg-alertas-container[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  margin: 0;\n  padding-left: 1.25rem;\n}\n.vmg-caderno-page-container[_ngcontent-%COMP%]   .vmg-alertas-container[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  color: #fca5a5;\n  font-size: 0.875rem;\n  line-height: 1.4;\n  margin-bottom: 0.35rem;\n}\n.vmg-caderno-page-container[_ngcontent-%COMP%]   .vmg-empty-state[_ngcontent-%COMP%] {\n  background: #0f172a;\n  border-radius: 1rem;\n  border: 1px solid #1e293b;\n  padding: 4rem 2rem;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.vmg-caderno-page-container[_ngcontent-%COMP%]   .vmg-empty-state[_ngcontent-%COMP%]   .icon-hand[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  width: 3rem;\n  height: 3rem;\n  color: #10b981;\n  margin-bottom: 1rem;\n}\n.vmg-caderno-page-container[_ngcontent-%COMP%]   .vmg-empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #f8fafc;\n}\n.vmg-caderno-page-container[_ngcontent-%COMP%]   .vmg-empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.875rem;\n  color: #94a3b8;\n}\n/*# sourceMappingURL=caderno-campo-page.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CadernoCampoPageComponent, [{
    type: Component,
    args: [{ selector: "app-caderno-campo-page", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatButtonModule,
      DashboardProdutorGlebaCardComponent,
      SeletorSafrasComponent,
      CadernoCampoDetalhadoComponent
    ], template: '<div class="vmg-caderno-page-container">\r\n\r\n  <!-- 1. CARDS DE SELE\xC7\xC3O DE GLEBAS -->\r\n  <div class="vmg-secao-glebas">\r\n    <app-dashboard-produtor-gleba-card\r\n      (glebaSelecionadaChange)="onGlebaSelecionada($event)">\r\n    </app-dashboard-produtor-gleba-card>\r\n  </div>\r\n\r\n  @if (glebaSelecionadaId(); as idGleba) {\r\n\r\n    <!-- 2. COMPONENTE DE SELE\xC7\xC3O DE SAFRA -->\r\n    <div class="vmg-secao-safras">\r\n      <app-seletor-safras\r\n        [idGleba]="idGleba"\r\n        (safraSelecionada)="onSafraSelecionada($event)">\r\n      </app-seletor-safras>\r\n    </div>\r\n\r\n    <!-- 3. DETALHES DO CADERNO DE CAMPO -->\r\n    <div class="vmg-secao-caderno-main">\r\n      @if (safraSelecionada()) {\r\n        <app-caderno-campo-detalhado\r\n          [glebaId]="idGleba"\r\n          [safra]="safraSelecionada()!"\r\n          [caderno]="cadernoAtivo()">\r\n        </app-caderno-campo-detalhado>\r\n      } @else {\r\n        <div class="vmg-empty-state-sub">\r\n          <p>Por favor, selecione uma safra acima para carregar o Caderno de Campo.</p>\r\n        </div>\r\n      }\r\n    </div>\r\n\r\n  } @else {\r\n    <!-- ESTADO INICIAL VAZIO -->\r\n    <div class="vmg-empty-state">\r\n      <mat-icon class="icon-hand">touch_app</mat-icon>\r\n      <h3>Nenhuma Gleba Selecionada</h3>\r\n      <p>Selecione uma gleba acima para visualizar o Caderno de Campo do Produtor.</p>\r\n    </div>\r\n  }\r\n\r\n</div>\r\n', styles: ['@charset "UTF-8";\n\n/* src/app/pages/caderno-campo/caderno-campo-page.component.scss */\n.vmg-caderno-page-container {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  padding: 1.5rem;\n  background-color: transparent;\n  width: 100%;\n  box-sizing: border-box;\n}\n.vmg-caderno-page-container .vmg-secao-glebas,\n.vmg-caderno-page-container .vmg-secao-safras,\n.vmg-caderno-page-container .vmg-secao-caderno-main {\n  width: 100%;\n}\n.vmg-caderno-page-container .vmg-alertas-container {\n  background: rgba(239, 68, 68, 0.08);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  border-radius: 0.75rem;\n  padding: 1.25rem;\n  margin-top: 1rem;\n}\n.vmg-caderno-page-container .vmg-alertas-container .alerta-titulo {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  color: #f87171;\n  font-weight: 600;\n  font-size: 0.95rem;\n  margin-bottom: 0.75rem;\n}\n.vmg-caderno-page-container .vmg-alertas-container ul {\n  margin: 0;\n  padding-left: 1.25rem;\n}\n.vmg-caderno-page-container .vmg-alertas-container ul li {\n  color: #fca5a5;\n  font-size: 0.875rem;\n  line-height: 1.4;\n  margin-bottom: 0.35rem;\n}\n.vmg-caderno-page-container .vmg-empty-state {\n  background: #0f172a;\n  border-radius: 1rem;\n  border: 1px solid #1e293b;\n  padding: 4rem 2rem;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.vmg-caderno-page-container .vmg-empty-state .icon-hand {\n  font-size: 3rem;\n  width: 3rem;\n  height: 3rem;\n  color: #10b981;\n  margin-bottom: 1rem;\n}\n.vmg-caderno-page-container .vmg-empty-state h3 {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #f8fafc;\n}\n.vmg-caderno-page-container .vmg-empty-state p {\n  margin: 0;\n  font-size: 0.875rem;\n  color: #94a3b8;\n}\n/*# sourceMappingURL=caderno-campo-page.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CadernoCampoPageComponent, { className: "CadernoCampoPageComponent", filePath: "src/app/pages/caderno-campo/caderno-campo-page.component.ts", lineNumber: 30 });
})();
export {
  CadernoCampoPageComponent
};
//# sourceMappingURL=chunk-6PTITGWZ.mjs.map
