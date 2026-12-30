import './polyfills.server.mjs';
import {
  FinanceiroService
} from "./chunk-TT6GNUHJ.mjs";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef
} from "./chunk-A64JCQCX.mjs";
import "./chunk-KGMYWGD2.mjs";
import "./chunk-GRO5AIKX.mjs";
import "./chunk-SKUKPQEI.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-AKAQXEPG.mjs";
import {
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-TCLG53A5.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-ASAWKJB6.mjs";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-EI4IHVXM.mjs";
import "./chunk-2DLQOQ5H.mjs";
import {
  CommonModule,
  DatePipe,
  DecimalPipe,
  JsonPipe,
  NgClass
} from "./chunk-OF4M3TVI.mjs";
import {
  Component,
  Inject,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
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
} from "./chunk-D6EDYFVF.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/financeiro/produtor/modal/detalhe-multa-dialog.component.ts
function DetalheMultaDialogComponent_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "label");
    \u0275\u0275text(2, "Mem\xF3ria de C\xE1lculo (Regulat\xF3rio MAPA / CMN)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "pre");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "json");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, ctx_r0.data.multa.detalhes_calculo_json));
  }
}
var DetalheMultaDialogComponent = class _DetalheMultaDialogComponent {
  data;
  dialogRef = inject(MatDialogRef);
  constructor(data) {
    this.data = data;
  }
  fechar() {
    this.dialogRef.close();
  }
  static \u0275fac = function DetalheMultaDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DetalheMultaDialogComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DetalheMultaDialogComponent, selectors: [["app-detalhe-multa-dialog"]], decls: 49, vars: 24, consts: [[1, "dialog-header"], [1, "flex", "items-center", "gap-2"], [1, "icon-verde"], ["mat-icon-button", "", 3, "click"], [1, "dialog-body"], [1, "info-grid"], [1, "info-box"], [1, "info-box", "highlight"], [1, "valor-total"], [1, "detalhes-json-box"], [1, "dialog-footer"], ["mat-stroked-button", "", 1, "btn-fechar", 3, "click"]], template: function DetalheMultaDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "mat-icon", 2);
      \u0275\u0275text(3, "gavel");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h2");
      \u0275\u0275text(5);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "button", 3);
      \u0275\u0275listener("click", function DetalheMultaDialogComponent_Template_button_click_6_listener() {
        return ctx.fechar();
      });
      \u0275\u0275elementStart(7, "mat-icon");
      \u0275\u0275text(8, "close");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(9, "div", 4)(10, "div", 5)(11, "div", 6)(12, "label");
      \u0275\u0275text(13, "Propriedade / CAR");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "span");
      \u0275\u0275text(15);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "div", 6)(17, "label");
      \u0275\u0275text(18, "Tipo de Infra\xE7\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "span");
      \u0275\u0275text(20);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 6)(22, "label");
      \u0275\u0275text(23, "\xC1rea Afetada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "span");
      \u0275\u0275text(25);
      \u0275\u0275pipe(26, "number");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "div", 6)(28, "label");
      \u0275\u0275text(29, "Valor Base / ha");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "span");
      \u0275\u0275text(31);
      \u0275\u0275pipe(32, "number");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(33, "div", 7)(34, "label");
      \u0275\u0275text(35, "Valor Total da Multa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "span", 8);
      \u0275\u0275text(37);
      \u0275\u0275pipe(38, "number");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "div", 6)(40, "label");
      \u0275\u0275text(41, "Data de Gera\xE7\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "span");
      \u0275\u0275text(43);
      \u0275\u0275pipe(44, "date");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(45, DetalheMultaDialogComponent_Conditional_45_Template, 6, 3, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "div", 10)(47, "button", 11);
      \u0275\u0275listener("click", function DetalheMultaDialogComponent_Template_button_click_47_listener() {
        return ctx.fechar();
      });
      \u0275\u0275text(48, "Fechar");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("Detalhes da Infra\xE7\xE3o / Multa #", ctx.data.multa.id_multa);
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate2("", ctx.data.multa.nome_propriedade || "N/A", " (", ctx.data.multa.codigo_car, ")");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.data.multa.tipo_infracao);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(26, 9, ctx.data.multa.area_afetada_ha, "1.2-2", "pt-BR"), " ha");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("R$ ", \u0275\u0275pipeBind3(32, 13, ctx.data.multa.valor_base_ha, "1.2-2", "pt-BR"));
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("R$ ", \u0275\u0275pipeBind3(38, 17, ctx.data.multa.valor_total_multa, "1.2-2", "pt-BR"));
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(44, 21, ctx.data.multa.data_geracao, "dd/MM/yyyy HH:mm"));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.data.multa.detalhes_calculo_json ? 45 : -1);
    }
  }, dependencies: [CommonModule, MatDialogModule, MatIconModule, MatIcon, MatButtonModule, MatButton, MatIconButton, JsonPipe, DecimalPipe, DatePipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  background: #112217;\n  color: #f1f5f9;\n  padding: 20px;\n  border-radius: 12px;\n}\n.dialog-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid #1e3827;\n  padding-bottom: 12px;\n}\n.dialog-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n  color: #f1f5f9;\n}\n.icon-verde[_ngcontent-%COMP%] {\n  color: #4ade80;\n}\n.dialog-body[_ngcontent-%COMP%] {\n  padding: 16px 0;\n}\n.info-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n.info-box[_ngcontent-%COMP%] {\n  background: #0b1a10;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #183321;\n}\n.info-box[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #86efac;\n  font-weight: 700;\n  text-transform: uppercase;\n  display: block;\n  margin-bottom: 4px;\n}\n.info-box[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #f8fafc;\n}\n.info-box.highlight[_ngcontent-%COMP%] {\n  background: #143820;\n  border-color: #225431;\n}\n.valor-total[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n  font-size: 16px !important;\n  font-weight: 800 !important;\n}\n.detalhes-json-box[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  background: #08120b;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #183321;\n}\n.detalhes-json-box[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #86efac;\n  font-weight: 700;\n}\n.detalhes-json-box[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #cbd5e1;\n  margin-top: 8px;\n  overflow-x: auto;\n}\n.dialog-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  border-top: 1px solid #1e3827;\n  padding-top: 12px;\n}\n.btn-fechar[_ngcontent-%COMP%] {\n  color: #f1f5f9 !important;\n  border-color: #1e3827 !important;\n}\n/*# sourceMappingURL=detalhe-multa-dialog.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DetalheMultaDialogComponent, [{
    type: Component,
    args: [{ selector: "app-detalhe-multa-dialog", standalone: true, imports: [CommonModule, MatDialogModule, MatIconModule, MatButtonModule], template: `
    <div class="dialog-header">
      <div class="flex items-center gap-2">
        <mat-icon class="icon-verde">gavel</mat-icon>
        <h2>Detalhes da Infra\xE7\xE3o / Multa #{{ data.multa.id_multa }}</h2>
      </div>
      <button mat-icon-button (click)="fechar()"><mat-icon>close</mat-icon></button>
    </div>

    <div class="dialog-body">
      <div class="info-grid">
        <div class="info-box">
          <label>Propriedade / CAR</label>
          <span>{{ data.multa.nome_propriedade || 'N/A' }} ({{ data.multa.codigo_car }})</span>
        </div>
        <div class="info-box">
          <label>Tipo de Infra\xE7\xE3o</label>
          <span>{{ data.multa.tipo_infracao }}</span>
        </div>
        <div class="info-box">
          <label>\xC1rea Afetada</label>
          <span>{{ data.multa.area_afetada_ha | number:'1.2-2':'pt-BR' }} ha</span>
        </div>
        <div class="info-box">
          <label>Valor Base / ha</label>
          <span>R$ {{ data.multa.valor_base_ha | number:'1.2-2':'pt-BR' }}</span>
        </div>
        <div class="info-box highlight">
          <label>Valor Total da Multa</label>
          <span class="valor-total">R$ {{ data.multa.valor_total_multa | number:'1.2-2':'pt-BR' }}</span>
        </div>
        <div class="info-box">
          <label>Data de Gera\xE7\xE3o</label>
          <span>{{ data.multa.data_geracao | date:'dd/MM/yyyy HH:mm' }}</span>
        </div>
      </div>

      @if (data.multa.detalhes_calculo_json) {
        <div class="detalhes-json-box">
          <label>Mem\xF3ria de C\xE1lculo (Regulat\xF3rio MAPA / CMN)</label>
          <pre>{{ data.multa.detalhes_calculo_json | json }}</pre>
        </div>
      }
    </div>

    <div class="dialog-footer">
      <button mat-stroked-button class="btn-fechar" (click)="fechar()">Fechar</button>
    </div>
  `, styles: ["/* angular:styles/component:scss;75c43d3425b246dd5e1f82aa978235f98b6cd319b111a438166dc2fc0e867b96;D:/PROJETOS_PESSOAIS/AGROPRODES/agroprodes/src/app/pages/financeiro/produtor/modal/detalhe-multa-dialog.component.ts */\n:host {\n  display: block;\n  background: #112217;\n  color: #f1f5f9;\n  padding: 20px;\n  border-radius: 12px;\n}\n.dialog-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid #1e3827;\n  padding-bottom: 12px;\n}\n.dialog-header h2 {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 800;\n  color: #f1f5f9;\n}\n.icon-verde {\n  color: #4ade80;\n}\n.dialog-body {\n  padding: 16px 0;\n}\n.info-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n.info-box {\n  background: #0b1a10;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #183321;\n}\n.info-box label {\n  font-size: 11px;\n  color: #86efac;\n  font-weight: 700;\n  text-transform: uppercase;\n  display: block;\n  margin-bottom: 4px;\n}\n.info-box span {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #f8fafc;\n}\n.info-box.highlight {\n  background: #143820;\n  border-color: #225431;\n}\n.valor-total {\n  color: #4ade80 !important;\n  font-size: 16px !important;\n  font-weight: 800 !important;\n}\n.detalhes-json-box {\n  margin-top: 16px;\n  background: #08120b;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid #183321;\n}\n.detalhes-json-box label {\n  font-size: 11px;\n  color: #86efac;\n  font-weight: 700;\n}\n.detalhes-json-box pre {\n  font-size: 11px;\n  color: #cbd5e1;\n  margin-top: 8px;\n  overflow-x: auto;\n}\n.dialog-footer {\n  display: flex;\n  justify-content: flex-end;\n  border-top: 1px solid #1e3827;\n  padding-top: 12px;\n}\n.btn-fechar {\n  color: #f1f5f9 !important;\n  border-color: #1e3827 !important;\n}\n/*# sourceMappingURL=detalhe-multa-dialog.component.css.map */\n"] }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DetalheMultaDialogComponent, { className: "DetalheMultaDialogComponent", filePath: "src/app/pages/financeiro/produtor/modal/detalhe-multa-dialog.component.ts", lineNumber: 80 });
})();

// src/app/pages/financeiro/produtor/multas-produtor.component/multas-produtor.component.ts
var _forTrack0 = ($index, $item) => $item.id_multa;
function MultasProdutorComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "mat-spinner", 15);
    \u0275\u0275elementEnd();
  }
}
function MultasProdutorComponent_For_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 16);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 17);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 18);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 19);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 20);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 21)(15, "span", 22);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td", 23)(18, "button", 24);
    \u0275\u0275listener("click", function MultasProdutorComponent_For_40_Template_button_click_18_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.visualizarMulta(item_r3));
    });
    \u0275\u0275elementStart(19, "mat-icon", 25);
    \u0275\u0275text(20, "visibility");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.codigo_car || "Propriedade #" + item_r3.id_propriedade);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.tipo_infracao);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(7, 7, item_r3.area_afetada_ha, "1.2-2", "pt-BR"), " ha");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("R$ ", \u0275\u0275pipeBind3(10, 11, item_r3.valor_total_multa, "1.2-2", "pt-BR"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(13, 15, item_r3.data_geracao, "dd/MM/yyyy HH:mm"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r0.obterClasseBadge(item_r3.status_multa));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r3.status_multa, " ");
  }
}
function MultasProdutorComponent_ForEmpty_41_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 26);
    \u0275\u0275text(2, "Nenhuma infra\xE7\xE3o ou multa encontrada.");
    \u0275\u0275elementEnd()();
  }
}
function MultasProdutorComponent_ForEmpty_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, MultasProdutorComponent_ForEmpty_41_Conditional_0_Template, 3, 0, "tr");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r0.carregando() ? 0 : -1);
  }
}
var MultasProdutorComponent = class _MultasProdutorComponent {
  financeiroService = inject(FinanceiroService);
  dialog = inject(MatDialog);
  multas = signal([], ...ngDevMode ? [{ debugName: "multas" }] : []);
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  filtroStatus = "";
  ngOnInit() {
    this.carregarMultas();
  }
  carregarMultas() {
    this.carregando.set(true);
    this.financeiroService.listarMultasProdutor(this.filtroStatus).subscribe({
      next: (dados) => {
        this.multas.set(dados);
        this.carregando.set(false);
      },
      error: (err) => {
        console.error("Erro ao listar multas:", err);
        this.carregando.set(false);
      }
    });
  }
  visualizarMulta(multa) {
    this.dialog.open(DetalheMultaDialogComponent, {
      width: "650px",
      panelClass: "custom-modal-dark",
      data: { multa }
    });
  }
  obterClasseBadge(status) {
    switch (status?.toUpperCase()) {
      case "PAGA":
        return "dot-concluido";
      case "GERADA":
        return "dot-alerta";
      case "CONTESTADA":
        return "dot-andamento";
      case "CANCELADA":
        return "dot-nao-conforme";
      default:
        return "dot-pendente";
    }
  }
  static \u0275fac = function MultasProdutorComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MultasProdutorComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MultasProdutorComponent, selectors: [["app-multas-produtor"]], decls: 42, vars: 3, consts: [[1, "dashboard-card", "main-multas-card"], [1, "ia-loading-overlay"], [1, "card-header", "flex", "flex-col", "md:flex-row", "justify-between", "items-center", "gap-4"], [1, "card-title-custom"], [1, "subtext"], [1, "flex", "items-center", "gap-2"], [1, "select-status", 3, "ngModelChange", "change", "ngModel"], ["value", ""], ["value", "GERADA"], ["value", "PAGA"], ["value", "CONTESTADA"], ["value", "CANCELADA"], [1, "table-responsive-wrapper"], [1, "dashboard-table"], [1, "text-center"], ["diameter", "35"], [1, "td-codigo", "font-mono"], [1, "td-infracao"], [1, "td-area"], [1, "td-valor", "font-bold"], [1, "td-data"], [1, "td-status"], [1, "badge", 3, "ngClass"], [1, "td-acoes", "text-center"], ["mat-icon-button", "", "title", "Visualizar Detalhes", 1, "btn-visualizar", 3, "click"], [1, "icon-green"], ["colspan", "7", 1, "empty-row"]], template: function MultasProdutorComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, MultasProdutorComponent_Conditional_1_Template, 2, 0, "div", 1);
      \u0275\u0275elementStart(2, "div", 2)(3, "div")(4, "h3", 3);
      \u0275\u0275text(5, "Minhas Infra\xE7\xF5es e Multas Ambientais");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "span", 4);
      \u0275\u0275text(7, "Acompanhamento e detalhamento de notifica\xE7\xF5es de infra\xE7\xE3o");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 5)(9, "select", 6);
      \u0275\u0275twoWayListener("ngModelChange", function MultasProdutorComponent_Template_select_ngModelChange_9_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filtroStatus, $event) || (ctx.filtroStatus = $event);
        return $event;
      });
      \u0275\u0275listener("change", function MultasProdutorComponent_Template_select_change_9_listener() {
        return ctx.carregarMultas();
      });
      \u0275\u0275elementStart(10, "option", 7);
      \u0275\u0275text(11, "Todos os Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "option", 8);
      \u0275\u0275text(13, "Pendente de Pagamento");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "option", 9);
      \u0275\u0275text(15, "Paga");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "option", 10);
      \u0275\u0275text(17, "Em Contesta\xE7\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "option", 11);
      \u0275\u0275text(19, "Cancelada");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(20, "div", 12)(21, "table", 13)(22, "thead")(23, "tr")(24, "th");
      \u0275\u0275text(25, "C\xF3digo CAR / Propriedade");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "th");
      \u0275\u0275text(27, "Tipo Infra\xE7\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "th");
      \u0275\u0275text(29, "\xC1rea Afetada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "th");
      \u0275\u0275text(31, "Valor Total");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "th");
      \u0275\u0275text(33, "Data Gera\xE7\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "th");
      \u0275\u0275text(35, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "th", 14);
      \u0275\u0275text(37, "A\xE7\xF5es");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(38, "tbody");
      \u0275\u0275repeaterCreate(39, MultasProdutorComponent_For_40_Template, 21, 18, "tr", null, _forTrack0, false, MultasProdutorComponent_ForEmpty_41_Template, 1, 1);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.carregando() ? 1 : -1);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.filtroStatus);
      \u0275\u0275advance(30);
      \u0275\u0275repeater(ctx.multas());
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    FormsModule,
    NgSelectOption,
    \u0275NgSelectMultipleOption,
    SelectControlValueAccessor,
    NgControlStatus,
    NgModel,
    MatDialogModule,
    MatIconModule,
    MatIcon,
    MatButtonModule,
    MatIconButton,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    DecimalPipe,
    DatePipe
  ], styles: ["\n\n.main-multas-card[_ngcontent-%COMP%] {\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 12px !important;\n  padding: 20px !important;\n  position: relative !important;\n}\n.main-multas-card[_ngcontent-%COMP%]   .subtext[_ngcontent-%COMP%] {\n  font-size: 12px !important;\n  color: #94a3b8 !important;\n  display: block !important;\n  margin-top: 2px !important;\n}\n.select-status[_ngcontent-%COMP%] {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #f1f5f9 !important;\n  padding: 8px 12px !important;\n  border-radius: 6px !important;\n  font-size: 12.5px !important;\n  outline: none !important;\n}\n.select-status[_ngcontent-%COMP%]:focus {\n  border-color: #4ade80 !important;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%] {\n  max-height: 420px !important;\n  overflow-y: auto !important;\n  margin-top: 16px !important;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #0b1a10;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.dashboard-table[_ngcontent-%COMP%] {\n  width: 100% !important;\n  border-collapse: collapse !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  position: sticky !important;\n  top: 0 !important;\n  background: #112217 !important;\n  color: #86efac !important;\n  font-size: 11px !important;\n  text-transform: uppercase !important;\n  padding: 12px 10px !important;\n  border-bottom: 2px solid #1e3827 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 12px 10px !important;\n  border-bottom: 1px solid #183321 !important;\n  color: #e2e8f0 !important;\n  font-size: 13px !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: #162c1e !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .td-valor[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  padding: 3px 10px !important;\n  border-radius: 6px !important;\n  font-size: 11px !important;\n  font-weight: 800 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.dot-concluido[_ngcontent-%COMP%] {\n  background: #14532d !important;\n  color: #86efac !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.dot-alerta[_ngcontent-%COMP%] {\n  background: #78350f !important;\n  color: #fde68a !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.dot-andamento[_ngcontent-%COMP%] {\n  background: #1e293b !important;\n  color: #93c5fd !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.dot-nao-conforme[_ngcontent-%COMP%] {\n  background: #881337 !important;\n  color: #fecdd3 !important;\n}\n.icon-green[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n}\n.ia-loading-overlay[_ngcontent-%COMP%] {\n  position: absolute !important;\n  inset: 0 !important;\n  background: rgba(17, 34, 23, 0.85) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 10 !important;\n}\n/*# sourceMappingURL=multas-produtor.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MultasProdutorComponent, [{
    type: Component,
    args: [{ selector: "app-multas-produtor", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatDialogModule,
      MatIconModule,
      MatButtonModule,
      MatProgressSpinnerModule
    ], template: `<div class="dashboard-card main-multas-card">\r
  @if (carregando()) {\r
    <div class="ia-loading-overlay">\r
      <mat-spinner diameter="35"></mat-spinner>\r
    </div>\r
  }\r
\r
  <!-- \u{1F3F7}\uFE0F CABE\xC7ALHO DA TABELA -->\r
  <div class="card-header flex flex-col md:flex-row justify-between items-center gap-4">\r
    <div>\r
      <h3 class="card-title-custom">Minhas Infra\xE7\xF5es e Multas Ambientais</h3>\r
      <span class="subtext">Acompanhamento e detalhamento de notifica\xE7\xF5es de infra\xE7\xE3o</span>\r
    </div>\r
\r
    <!-- FILTRO DE STATUS -->\r
    <div class="flex items-center gap-2">\r
      <select [(ngModel)]="filtroStatus" (change)="carregarMultas()" class="select-status">\r
        <option value="">Todos os Status</option>\r
        <option value="GERADA">Pendente de Pagamento</option>\r
        <option value="PAGA">Paga</option>\r
        <option value="CONTESTADA">Em Contesta\xE7\xE3o</option>\r
        <option value="CANCELADA">Cancelada</option>\r
      </select>\r
    </div>\r
  </div>\r
\r
  <!-- \u{1F4CB} TABELA DE MULTAS -->\r
  <div class="table-responsive-wrapper">\r
    <table class="dashboard-table">\r
      <thead>\r
      <tr>\r
        <th>C\xF3digo CAR / Propriedade</th>\r
        <th>Tipo Infra\xE7\xE3o</th>\r
        <th>\xC1rea Afetada</th>\r
        <th>Valor Total</th>\r
        <th>Data Gera\xE7\xE3o</th>\r
        <th>Status</th>\r
        <th class="text-center">A\xE7\xF5es</th>\r
      </tr>\r
      </thead>\r
      <tbody>\r
        @for (item of multas(); track item.id_multa) {\r
          <tr>\r
            <td class="td-codigo font-mono">{{ item.codigo_car || 'Propriedade #' + item.id_propriedade }}</td>\r
            <td class="td-infracao">{{ item.tipo_infracao }}</td>\r
            <td class="td-area">{{ item.area_afetada_ha | number:'1.2-2':'pt-BR' }} ha</td>\r
            <td class="td-valor font-bold">R$ {{ item.valor_total_multa | number:'1.2-2':'pt-BR' }}</td>\r
            <td class="td-data">{{ item.data_geracao | date:'dd/MM/yyyy HH:mm' }}</td>\r
            <td class="td-status">\r
              <span class="badge" [ngClass]="obterClasseBadge(item.status_multa)">\r
                {{ item.status_multa }}\r
              </span>\r
            </td>\r
            <td class="td-acoes text-center">\r
              <button mat-icon-button class="btn-visualizar" (click)="visualizarMulta(item)" title="Visualizar Detalhes">\r
                <mat-icon class="icon-green">visibility</mat-icon>\r
              </button>\r
            </td>\r
          </tr>\r
        } @empty {\r
          @if (!carregando()) {\r
            <tr>\r
              <td colspan="7" class="empty-row">Nenhuma infra\xE7\xE3o ou multa encontrada.</td>\r
            </tr>\r
          }\r
        }\r
      </tbody>\r
    </table>\r
  </div>\r
</div>\r
`, styles: ["/* src/app/pages/financeiro/produtor/multas-produtor.component/multas-produtor.component.scss */\n.main-multas-card {\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 12px !important;\n  padding: 20px !important;\n  position: relative !important;\n}\n.main-multas-card .subtext {\n  font-size: 12px !important;\n  color: #94a3b8 !important;\n  display: block !important;\n  margin-top: 2px !important;\n}\n.select-status {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #f1f5f9 !important;\n  padding: 8px 12px !important;\n  border-radius: 6px !important;\n  font-size: 12.5px !important;\n  outline: none !important;\n}\n.select-status:focus {\n  border-color: #4ade80 !important;\n}\n.table-responsive-wrapper {\n  max-height: 420px !important;\n  overflow-y: auto !important;\n  margin-top: 16px !important;\n}\n.table-responsive-wrapper::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n.table-responsive-wrapper::-webkit-scrollbar-track {\n  background: #0b1a10;\n}\n.table-responsive-wrapper::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.dashboard-table {\n  width: 100% !important;\n  border-collapse: collapse !important;\n}\n.dashboard-table th {\n  position: sticky !important;\n  top: 0 !important;\n  background: #112217 !important;\n  color: #86efac !important;\n  font-size: 11px !important;\n  text-transform: uppercase !important;\n  padding: 12px 10px !important;\n  border-bottom: 2px solid #1e3827 !important;\n}\n.dashboard-table td {\n  padding: 12px 10px !important;\n  border-bottom: 1px solid #183321 !important;\n  color: #e2e8f0 !important;\n  font-size: 13px !important;\n}\n.dashboard-table tr:hover td {\n  background: #162c1e !important;\n}\n.dashboard-table .td-valor {\n  color: #4ade80 !important;\n}\n.dashboard-table .badge {\n  padding: 3px 10px !important;\n  border-radius: 6px !important;\n  font-size: 11px !important;\n  font-weight: 800 !important;\n}\n.dashboard-table .badge.dot-concluido {\n  background: #14532d !important;\n  color: #86efac !important;\n}\n.dashboard-table .badge.dot-alerta {\n  background: #78350f !important;\n  color: #fde68a !important;\n}\n.dashboard-table .badge.dot-andamento {\n  background: #1e293b !important;\n  color: #93c5fd !important;\n}\n.dashboard-table .badge.dot-nao-conforme {\n  background: #881337 !important;\n  color: #fecdd3 !important;\n}\n.icon-green {\n  color: #4ade80 !important;\n}\n.ia-loading-overlay {\n  position: absolute !important;\n  inset: 0 !important;\n  background: rgba(17, 34, 23, 0.85) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 10 !important;\n}\n/*# sourceMappingURL=multas-produtor.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MultasProdutorComponent, { className: "MultasProdutorComponent", filePath: "src/app/pages/financeiro/produtor/multas-produtor.component/multas-produtor.component.ts", lineNumber: 28 });
})();
export {
  MultasProdutorComponent
};
//# sourceMappingURL=chunk-NLKZIQCS.mjs.map
