import './polyfills.server.mjs';
import {
  DashboardFiltroService
} from "./chunk-A57MX3FR.mjs";
import {
  DashboardAnalistaService
} from "./chunk-ZOH7TQIU.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-TYKGGHG3.mjs";
import {
  Router
} from "./chunk-62YVEFXO.mjs";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-PJSQ3NJ2.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-CHRBSP5S.mjs";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-52AIZPC2.mjs";
import {
  CommonModule,
  DecimalPipe,
  NgClass
} from "./chunk-3WEWMDMD.mjs";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  effect,
  finalize,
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
  ɵɵpipe,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-W6DPN5J2.mjs";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// src/app/pages/monitoramento/analista/components/glebas-list/glebas-list.ts
var _forTrack0 = ($index, $item) => $item.id_gleba;
function AppGlebasListComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "mat-spinner", 12);
    \u0275\u0275elementEnd();
  }
}
function AppGlebasListComponent_Conditional_2_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " An\xE1lise Clim\xE1tica de Glebas ");
  }
}
function AppGlebasListComponent_Conditional_2_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Classifica\xE7\xE3o por IA ");
  }
}
function AppGlebasListComponent_Conditional_2_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Gest\xE3o de Glebas Monitoradas ");
  }
}
function AppGlebasListComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 13)(2, "mat-icon", 14);
    \u0275\u0275text(3, "map");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "h2");
    \u0275\u0275conditionalCreate(6, AppGlebasListComponent_Conditional_2_Case_6_Template, 1, 0)(7, AppGlebasListComponent_Conditional_2_Case_7_Template, 1, 0)(8, AppGlebasListComponent_Conditional_2_Case_8_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10, "Listagem e an\xE1lise de conformidade de im\xF3veis e glebas agr\xEDcolas");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275conditional((tmp_1_0 = ctx_r0.modoExibicao) === "CLIMA" ? 6 : tmp_1_0 === "IA_CULTURAS" ? 7 : 8);
  }
}
function AppGlebasListComponent_For_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 15)(3, "span", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 17);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "td")(8, "div", 18)(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 19);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 20);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 21);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "td", 11)(21, "span", 22);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "td", 11)(24, "button", 23);
    \u0275\u0275listener("click", function AppGlebasListComponent_For_31_Template_button_click_24_listener() {
      const gleba_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.selecionarGleba(gleba_r3));
    });
    \u0275\u0275elementStart(25, "mat-icon");
    \u0275\u0275text(26, "visibility");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const gleba_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(gleba_r3.codigo_gleba);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("ID: ", gleba_r3.id_gleba);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(gleba_r3.produtor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(gleba_r3.cpf_cnpj);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", gleba_r3.municipio, " / ", gleba_r3.uf);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(gleba_r3.car_codigo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(19, 10, gleba_r3.area_ha, "1.2-2", "pt-BR"), " ha");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r0.obterClasseBadge(gleba_r3.status_conformidade));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", gleba_r3.status_conformidade, " ");
  }
}
function AppGlebasListComponent_ForEmpty_32_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 24)(2, "mat-icon", 25);
    \u0275\u0275text(3, "find_in_page");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Nenhuma gleba encontrada para os filtros selecionados.");
    \u0275\u0275elementEnd()()();
  }
}
function AppGlebasListComponent_ForEmpty_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AppGlebasListComponent_ForEmpty_32_Conditional_0_Template, 6, 0, "tr");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r0.carregando() ? 0 : -1);
  }
}
var AppGlebasListComponent = class _AppGlebasListComponent {
  apiService = inject(DashboardAnalistaService);
  filtroGlobalService = inject(DashboardFiltroService);
  router = inject(Router);
  // 🟢 ENTRADAS PARA DIVERSIFICAR O USO DO COMPONENTE REUTILIZÁVEL
  modoExibicao = "GERAL";
  modoSelecao = "ROTA";
  exibirHeader = true;
  // 🟢 SAÍDA DISPARADA AO CLICAR NO ÍCONE DE AÇÃO (QUANDO EM MODO 'EMIT')
  onSelecionarGleba = new EventEmitter();
  glebas = signal([], ...ngDevMode ? [{ debugName: "glebas" }] : []);
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  filtroTexto = "";
  constructor() {
    effect(() => {
      const filtrosGlobal = this.filtroGlobalService.filtrosAtivos();
      this.carregarGlebas(filtrosGlobal);
    });
  }
  carregarGlebas(filtros) {
    this.carregando.set(true);
    this.apiService.obterGlebasListagem(__spreadProps(__spreadValues({}, filtros), {
      busca: this.filtroTexto,
      contexto: this.modoExibicao
    })).pipe(finalize(() => this.carregando.set(false))).subscribe({
      next: (res) => {
        const lista = Array.isArray(res) ? res : res?.dados || [];
        this.glebas.set(lista);
      },
      error: (err) => {
        console.error("Erro ao carregar lista de glebas:", err);
        this.glebas.set([]);
      }
    });
  }
  aplicarBuscaLocal() {
    const filtrosGlobal = this.filtroGlobalService.filtrosAtivos();
    this.carregarGlebas(filtrosGlobal);
  }
  /**
   * Trata a seleção da gleba conforme o modo configurado no pai
   */
  selecionarGleba(gleba) {
    if (this.modoSelecao === "EMIT") {
      this.onSelecionarGleba.emit(gleba);
    } else {
      this.router.navigate(["/glebas/detalhe", gleba.id_gleba]);
    }
  }
  obterClasseBadge(status) {
    switch (status) {
      case "Conforme":
        return "sucesso";
      case "Pendente":
        return "alerta";
      case "Com Conflito":
        return "critico";
      default:
        return "padrao";
    }
  }
  static \u0275fac = function AppGlebasListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppGlebasListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppGlebasListComponent, selectors: [["app-glebas-list"]], inputs: { modoExibicao: "modoExibicao", modoSelecao: "modoSelecao", exibirHeader: "exibirHeader" }, outputs: { onSelecionarGleba: "onSelecionarGleba" }, decls: 33, vars: 4, consts: [[1, "glebas-container"], [1, "ia-loading-overlay"], [1, "page-header"], [1, "filter-card"], [1, "search-input-group"], ["type", "text", "placeholder", "Buscar por Nome da Gleba, Produtor, CPF/CNPJ ou CAR...", 3, "ngModelChange", "keyup.enter", "ngModel"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "table-card"], [1, "table-responsive"], [1, "dashboard-table"], [1, "text-right"], [1, "text-center"], ["diameter", "40"], [1, "header-title"], [1, "title-icon"], [1, "gleba-name-cell"], [1, "font-bold"], [1, "id-subtext"], [1, "produtor-cell"], [1, "cpf-subtext"], [1, "font-mono", "text-xs"], [1, "font-bold", "text-right"], [1, "badge", 3, "ngClass"], ["mat-icon-button", "", "color", "primary", "title", "Ver Detalhes e Auditoria", 3, "click"], ["colspan", "7", 1, "empty-row"], [1, "empty-icon"]], template: function AppGlebasListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, AppGlebasListComponent_Conditional_1_Template, 2, 0, "div", 1);
      \u0275\u0275conditionalCreate(2, AppGlebasListComponent_Conditional_2_Template, 11, 1, "div", 2);
      \u0275\u0275elementStart(3, "div", 3)(4, "div", 4)(5, "mat-icon");
      \u0275\u0275text(6, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "input", 5);
      \u0275\u0275twoWayListener("ngModelChange", function AppGlebasListComponent_Template_input_ngModelChange_7_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filtroTexto, $event) || (ctx.filtroTexto = $event);
        return $event;
      });
      \u0275\u0275listener("keyup.enter", function AppGlebasListComponent_Template_input_keyup_enter_7_listener() {
        return ctx.aplicarBuscaLocal();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "button", 6);
      \u0275\u0275listener("click", function AppGlebasListComponent_Template_button_click_8_listener() {
        return ctx.aplicarBuscaLocal();
      });
      \u0275\u0275text(9, " Filtrar ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "div", 7)(11, "div", 8)(12, "table", 9)(13, "thead")(14, "tr")(15, "th");
      \u0275\u0275text(16, "Gleba");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "th");
      \u0275\u0275text(18, "Produtor");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "th");
      \u0275\u0275text(20, "Munic\xEDpio / UF");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "th");
      \u0275\u0275text(22, "C\xF3digo CAR");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "th", 10);
      \u0275\u0275text(24, "\xC1rea (ha)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "th", 11);
      \u0275\u0275text(26, "Status Auditoria");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "th", 11);
      \u0275\u0275text(28, "A\xE7\xF5es");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(29, "tbody");
      \u0275\u0275repeaterCreate(30, AppGlebasListComponent_For_31_Template, 27, 14, "tr", null, _forTrack0, false, AppGlebasListComponent_ForEmpty_32_Template, 1, 1);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.carregando() ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.exibirHeader ? 2 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.filtroTexto);
      \u0275\u0275advance(23);
      \u0275\u0275repeater(ctx.glebas());
    }
  }, dependencies: [CommonModule, NgClass, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatIconModule, MatIcon, MatButtonModule, MatButton, MatIconButton, MatProgressSpinnerModule, MatProgressSpinner, DecimalPipe], styles: ["\n\n.glebas-container[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.page-header[_ngcontent-%COMP%]   .header-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.page-header[_ngcontent-%COMP%]   .header-title[_ngcontent-%COMP%]   .title-icon[_ngcontent-%COMP%] {\n  font-size: 2.25rem;\n  width: 2.25rem;\n  height: 2.25rem;\n  color: #15803d;\n}\n.page-header[_ngcontent-%COMP%]   .header-title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.page-header[_ngcontent-%COMP%]   .header-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.875rem;\n  color: #64748b;\n}\n.filter-card[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.filter-card[_ngcontent-%COMP%]   .search-input-group[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: #f8fafc;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  padding: 0.5rem 0.75rem;\n}\n.filter-card[_ngcontent-%COMP%]   .search-input-group[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #64748b;\n}\n.filter-card[_ngcontent-%COMP%]   .search-input-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  outline: none;\n  width: 100%;\n  font-size: 0.875rem;\n  color: #0f172a;\n}\n.table-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.dashboard-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.875rem;\n}\n.dashboard-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: #475569;\n  font-weight: 600;\n  padding: 0.875rem 0.75rem;\n  border-bottom: 2px solid #e2e8f0;\n  background: #f8fafc;\n}\n.dashboard-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.875rem 0.75rem;\n  border-bottom: 1px solid #f1f5f9;\n  color: #1e293b;\n}\n.dashboard-table[_ngcontent-%COMP%]   .gleba-name-cell[_ngcontent-%COMP%], \n.dashboard-table[_ngcontent-%COMP%]   .produtor-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.dashboard-table[_ngcontent-%COMP%]   .gleba-name-cell[_ngcontent-%COMP%]   .id-subtext[_ngcontent-%COMP%], \n.dashboard-table[_ngcontent-%COMP%]   .gleba-name-cell[_ngcontent-%COMP%]   .cpf-subtext[_ngcontent-%COMP%], \n.dashboard-table[_ngcontent-%COMP%]   .produtor-cell[_ngcontent-%COMP%]   .id-subtext[_ngcontent-%COMP%], \n.dashboard-table[_ngcontent-%COMP%]   .produtor-cell[_ngcontent-%COMP%]   .cpf-subtext[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 3px 10px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.sucesso[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #166534;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.alerta[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.critico[_ngcontent-%COMP%] {\n  background: #ffe4e6;\n  color: #9f1239;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.padrao[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #475569;\n}\n.dashboard-table[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #94a3b8;\n  padding: 3rem;\n}\n.dashboard-table[_ngcontent-%COMP%]   .empty-row[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  width: 3rem;\n  height: 3rem;\n  margin-bottom: 0.5rem;\n}\n/*# sourceMappingURL=glebas-list.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppGlebasListComponent, [{
    type: Component,
    args: [{ selector: "app-glebas-list", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatIconModule,
      MatButtonModule,
      MatProgressSpinnerModule
    ], template: `<div class="glebas-container">\r
  @if (carregando()) {\r
    <div class="ia-loading-overlay">\r
      <mat-spinner diameter="40"></mat-spinner>\r
    </div>\r
  }\r
\r
  <!-- CABE\xC7ALHO DA TELA (Renderiza apenas se exibirHeader for true) -->\r
  @if (exibirHeader) {\r
    <div class="page-header">\r
      <div class="header-title">\r
        <mat-icon class="title-icon">map</mat-icon>\r
        <div>\r
          <h2>\r
            @switch (modoExibicao) {\r
              @case ('CLIMA') { An\xE1lise Clim\xE1tica de Glebas }\r
              @case ('IA_CULTURAS') { Classifica\xE7\xE3o por IA }\r
              @default { Gest\xE3o de Glebas Monitoradas }\r
            }\r
          </h2>\r
          <p>Listagem e an\xE1lise de conformidade de im\xF3veis e glebas agr\xEDcolas</p>\r
        </div>\r
      </div>\r
    </div>\r
  }\r
\r
  <!-- BARRA DE FILTROS E PESQUISA -->\r
  <div class="filter-card">\r
    <div class="search-input-group">\r
      <mat-icon>search</mat-icon>\r
      <input\r
        type="text"\r
        [(ngModel)]="filtroTexto"\r
        (keyup.enter)="aplicarBuscaLocal()"\r
        placeholder="Buscar por Nome da Gleba, Produtor, CPF/CNPJ ou CAR..."\r
      />\r
    </div>\r
    <button mat-flat-button color="primary" (click)="aplicarBuscaLocal()">\r
      Filtrar\r
    </button>\r
  </div>\r
\r
  <!-- TABELA DE GLEBAS -->\r
  <div class="table-card">\r
    <div class="table-responsive">\r
      <table class="dashboard-table">\r
        <thead>\r
        <tr>\r
          <th>Gleba</th>\r
          <th>Produtor</th>\r
          <th>Munic\xEDpio / UF</th>\r
          <th>C\xF3digo CAR</th>\r
          <th class="text-right">\xC1rea (ha)</th>\r
          <th class="text-center">Status Auditoria</th>\r
          <th class="text-center">A\xE7\xF5es</th>\r
        </tr>\r
        </thead>\r
        <tbody>\r
          @for (gleba of glebas(); track gleba.id_gleba) {\r
            <tr>\r
              <td>\r
                <div class="gleba-name-cell">\r
                  <span class="font-bold">{{ gleba.codigo_gleba }}</span>\r
                  <span class="id-subtext">ID: {{ gleba.id_gleba }}</span>\r
                </div>\r
              </td>\r
              <td>\r
                <div class="produtor-cell">\r
                  <span>{{ gleba.produtor }}</span>\r
                  <span class="cpf-subtext">{{ gleba.cpf_cnpj }}</span>\r
                </div>\r
              </td>\r
              <td>{{ gleba.municipio }} / {{ gleba.uf }}</td>\r
              <td class="font-mono text-xs">{{ gleba.car_codigo }}</td>\r
              <td class="font-bold text-right">{{ gleba.area_ha | number:'1.2-2':'pt-BR' }} ha</td>\r
              <td class="text-center">\r
                <span class="badge" [ngClass]="obterClasseBadge(gleba.status_conformidade)">\r
                  {{ gleba.status_conformidade }}\r
                </span>\r
              </td>\r
              <td class="text-center">\r
                <button\r
                  mat-icon-button\r
                  color="primary"\r
                  (click)="selecionarGleba(gleba)"\r
                  title="Ver Detalhes e Auditoria"\r
                >\r
                  <mat-icon>visibility</mat-icon>\r
                </button>\r
              </td>\r
            </tr>\r
          } @empty {\r
            @if (!carregando()) {\r
              <tr>\r
                <td colspan="7" class="empty-row">\r
                  <mat-icon class="empty-icon">find_in_page</mat-icon>\r
                  <p>Nenhuma gleba encontrada para os filtros selecionados.</p>\r
                </td>\r
              </tr>\r
            }\r
          }\r
        </tbody>\r
      </table>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ["/* src/app/pages/monitoramento/analista/components/glebas-list/glebas-list.scss */\n.glebas-container {\n  position: relative;\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.page-header .header-title {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.page-header .header-title .title-icon {\n  font-size: 2.25rem;\n  width: 2.25rem;\n  height: 2.25rem;\n  color: #15803d;\n}\n.page-header .header-title h2 {\n  margin: 0;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.page-header .header-title p {\n  margin: 0;\n  font-size: 0.875rem;\n  color: #64748b;\n}\n.filter-card {\n  display: flex;\n  gap: 1rem;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.filter-card .search-input-group {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: #f8fafc;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  padding: 0.5rem 0.75rem;\n}\n.filter-card .search-input-group mat-icon {\n  color: #64748b;\n}\n.filter-card .search-input-group input {\n  border: none;\n  background: transparent;\n  outline: none;\n  width: 100%;\n  font-size: 0.875rem;\n  color: #0f172a;\n}\n.table-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.dashboard-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.875rem;\n}\n.dashboard-table th {\n  color: #475569;\n  font-weight: 600;\n  padding: 0.875rem 0.75rem;\n  border-bottom: 2px solid #e2e8f0;\n  background: #f8fafc;\n}\n.dashboard-table td {\n  padding: 0.875rem 0.75rem;\n  border-bottom: 1px solid #f1f5f9;\n  color: #1e293b;\n}\n.dashboard-table .gleba-name-cell,\n.dashboard-table .produtor-cell {\n  display: flex;\n  flex-direction: column;\n}\n.dashboard-table .gleba-name-cell .id-subtext,\n.dashboard-table .gleba-name-cell .cpf-subtext,\n.dashboard-table .produtor-cell .id-subtext,\n.dashboard-table .produtor-cell .cpf-subtext {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.dashboard-table .badge {\n  display: inline-block;\n  padding: 3px 10px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.dashboard-table .badge.sucesso {\n  background: #dcfce7;\n  color: #166534;\n}\n.dashboard-table .badge.alerta {\n  background: #fef3c7;\n  color: #92400e;\n}\n.dashboard-table .badge.critico {\n  background: #ffe4e6;\n  color: #9f1239;\n}\n.dashboard-table .badge.padrao {\n  background: #f1f5f9;\n  color: #475569;\n}\n.dashboard-table .empty-row {\n  text-align: center;\n  color: #94a3b8;\n  padding: 3rem;\n}\n.dashboard-table .empty-row .empty-icon {\n  font-size: 3rem;\n  width: 3rem;\n  height: 3rem;\n  margin-bottom: 0.5rem;\n}\n/*# sourceMappingURL=glebas-list.css.map */\n"] }]
  }], () => [], { modoExibicao: [{
    type: Input
  }], modoSelecao: [{
    type: Input
  }], exibirHeader: [{
    type: Input
  }], onSelecionarGleba: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppGlebasListComponent, { className: "AppGlebasListComponent", filePath: "src/app/pages/monitoramento/analista/components/glebas-list/glebas-list.ts", lineNumber: 38 });
})();

export {
  AppGlebasListComponent
};
//# sourceMappingURL=chunk-LLQQRFXN.mjs.map
