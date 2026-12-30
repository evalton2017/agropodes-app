import './polyfills.server.mjs';
import {
  GlebaDetalheComponent
} from "./chunk-N5DWZAVI.mjs";
import {
  MatDatepickerModule
} from "./chunk-T3JIX4Z3.mjs";
import "./chunk-UXGCHMYK.mjs";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-DLBOXNL2.mjs";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-6255UNOG.mjs";
import "./chunk-X6XR6KI4.mjs";
import {
  MatOption
} from "./chunk-4UZJEFI5.mjs";
import {
  MatFormFieldModule
} from "./chunk-A7BULI7G.mjs";
import "./chunk-DGUBRK4Q.mjs";
import "./chunk-TGW7WTGD.mjs";
import "./chunk-XSCOKWGM.mjs";
import "./chunk-3NCTQEJ3.mjs";
import {
  MatFormField,
  MatLabel
} from "./chunk-TXYGOL26.mjs";
import {
  takeUntilDestroyed
} from "./chunk-64765PHY.mjs";
import "./chunk-HKVS4G7J.mjs";
import "./chunk-OU43ACZS.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-TYKGGHG3.mjs";
import {
  GlebaService
} from "./chunk-WG3KMPSZ.mjs";
import "./chunk-GYQIIFLQ.mjs";
import {
  FormsModule,
  NgControlStatus,
  NgModel,
  ReactiveFormsModule
} from "./chunk-PJSQ3NJ2.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-CHRBSP5S.mjs";
import {
  MatButton,
  MatButtonModule
} from "./chunk-52AIZPC2.mjs";
import "./chunk-GDBTMAWV.mjs";
import {
  PessoaService
} from "./chunk-XFC5AFPZ.mjs";
import "./chunk-AF4QVAWH.mjs";
import {
  CommonModule,
  DecimalPipe,
  NgClass
} from "./chunk-3WEWMDMD.mjs";
import {
  Component,
  DestroyRef,
  computed,
  effect,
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
  ɵɵpureFunction1,
  ɵɵpureFunction3,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-W6DPN5J2.mjs";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// src/app/pages/model/gleba.model.ts
var CULTURAS_PERMITIDAS = [
  "Soja",
  "Milho",
  "Algod\xE3o",
  "Caf\xE9 Ar\xE1bica",
  "Cana-De-A\xE7\xFAcar (A\xE7\xFAcar E \xC1lcool)",
  "Pastagem",
  "Trigo",
  "Arroz",
  "Eucalipto / Silvicultura",
  "Outras Culturas / Pousio"
];

// src/app/pages/produtor/modal/modal-editar-cultura-gleba.component.ts
function ModalEditarCulturaGlebaComponent_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cultura_r1 = ctx.$implicit;
    \u0275\u0275property("value", cultura_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cultura_r1);
  }
}
function ModalEditarCulturaGlebaComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 9);
  }
}
function ModalEditarCulturaGlebaComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Salvar Altera\xE7\xE3o");
    \u0275\u0275elementEnd();
  }
}
var ModalEditarCulturaGlebaComponent = class _ModalEditarCulturaGlebaComponent {
  dialogRef = inject(MatDialogRef);
  data = inject(MAT_DIALOG_DATA);
  glebaService = inject(GlebaService);
  culturaSelecionada = this.data.culturaAtual;
  opcoesCulturas = CULTURAS_PERMITIDAS;
  salvando = false;
  salvar() {
    if (!this.culturaSelecionada)
      return;
    this.salvando = true;
    this.glebaService.atualizarCulturaGleba(this.data.idGleba, this.culturaSelecionada).subscribe({
      next: () => {
        this.salvando = false;
        this.dialogRef.close(this.culturaSelecionada);
      },
      error: (err) => {
        console.error("Erro ao atualizar cultura:", err);
        this.salvando = false;
      }
    });
  }
  static \u0275fac = function ModalEditarCulturaGlebaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModalEditarCulturaGlebaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModalEditarCulturaGlebaComponent, selectors: [["app-modal-editar-cultura-gleba"]], decls: 19, vars: 5, consts: [["mat-dialog-title", "", 1, "dialog-title"], [1, "dialog-content"], [1, "gleba-info"], ["appearance", "outline", 1, "full-width"], [3, "ngModelChange", "ngModel"], [3, "value"], ["align", "end"], ["mat-button", "", "mat-dialog-close", "", 3, "disabled"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], ["diameter", "20"]], template: function ModalEditarCulturaGlebaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h2", 0);
      \u0275\u0275text(1, "Alterar Cultura Declarada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "mat-dialog-content", 1)(3, "p", 2);
      \u0275\u0275text(4, "Gleba: ");
      \u0275\u0275elementStart(5, "strong");
      \u0275\u0275text(6);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "mat-form-field", 3)(8, "mat-label");
      \u0275\u0275text(9, "Cultura Declarada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "mat-select", 4);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEditarCulturaGlebaComponent_Template_mat_select_ngModelChange_10_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.culturaSelecionada, $event) || (ctx.culturaSelecionada = $event);
        return $event;
      });
      \u0275\u0275repeaterCreate(11, ModalEditarCulturaGlebaComponent_For_12_Template, 2, 2, "mat-option", 5, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "mat-dialog-actions", 6)(14, "button", 7);
      \u0275\u0275text(15, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "button", 8);
      \u0275\u0275listener("click", function ModalEditarCulturaGlebaComponent_Template_button_click_16_listener() {
        return ctx.salvar();
      });
      \u0275\u0275conditionalCreate(17, ModalEditarCulturaGlebaComponent_Conditional_17_Template, 1, 0, "mat-spinner", 9)(18, ModalEditarCulturaGlebaComponent_Conditional_18_Template, 2, 0, "span");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.data.nomeGleba);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.culturaSelecionada);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.opcoesCulturas);
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", ctx.salvando);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.salvando || !ctx.culturaSelecionada);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.salvando ? 17 : 18);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    NgControlStatus,
    NgModel,
    MatDialogModule,
    MatDialogClose,
    MatDialogTitle,
    MatDialogActions,
    MatDialogContent,
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatSelectModule,
    MatSelect,
    MatOption,
    MatButtonModule,
    MatButton,
    MatProgressSpinnerModule,
    MatProgressSpinner
  ], styles: ["\n\n.dialog-title[_ngcontent-%COMP%] {\n  color: #80ed99;\n  margin: 0;\n}\n.dialog-content[_ngcontent-%COMP%] {\n  min-width: 320px;\n  padding-top: 12px;\n}\n.gleba-info[_ngcontent-%COMP%] {\n  color: #e2e8f0;\n  font-size: 0.9rem;\n  margin-bottom: 16px;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=modal-editar-cultura-gleba.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModalEditarCulturaGlebaComponent, [{
    type: Component,
    args: [{ selector: "app-modal-editar-cultura-gleba", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatDialogModule,
      MatFormFieldModule,
      MatSelectModule,
      MatButtonModule,
      MatProgressSpinnerModule
    ], template: `
    <h2 mat-dialog-title class="dialog-title">Alterar Cultura Declarada</h2>

    <mat-dialog-content class="dialog-content">
      <p class="gleba-info">Gleba: <strong>{{ data.nomeGleba }}</strong></p>

      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Cultura Declarada</mat-label>
        <mat-select [(ngModel)]="culturaSelecionada">
          @for (cultura of opcoesCulturas; track cultura) {
            <mat-option [value]="cultura">{{ cultura }}</mat-option>
          }
        </mat-select>
      </mat-form-field>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close [disabled]="salvando">Cancelar</button>
      <button mat-flat-button color="primary" (click)="salvar()" [disabled]="salvando || !culturaSelecionada">
        @if (salvando) {
          <mat-spinner diameter="20"></mat-spinner>
        } @else {
          <span>Salvar Altera\xE7\xE3o</span>
        }
      </button>
    </mat-dialog-actions>
  `, styles: ["/* angular:styles/component:scss;3fde7fe072e04760ac45ab256f201ddc0e7ca5736e13853a0d4c403593e3e492;D:/PROJETOS_PESSOAIS/AGROPRODES/agroprodes/src/app/pages/produtor/modal/modal-editar-cultura-gleba.component.ts */\n.dialog-title {\n  color: #80ed99;\n  margin: 0;\n}\n.dialog-content {\n  min-width: 320px;\n  padding-top: 12px;\n}\n.gleba-info {\n  color: #e2e8f0;\n  font-size: 0.9rem;\n  margin-bottom: 16px;\n}\n.full-width {\n  width: 100%;\n}\n/*# sourceMappingURL=modal-editar-cultura-gleba.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModalEditarCulturaGlebaComponent, { className: "ModalEditarCulturaGlebaComponent", filePath: "src/app/pages/produtor/modal/modal-editar-cultura-gleba.component.ts", lineNumber: 65 });
})();

// src/app/pages/produtor/consulta-gleba/consulta-gleba.ts
var _c0 = (a0, a1, a2) => ({ "chip-conforme": a0, "chip-analise": a1, "chip-alerta": a2 });
var _c1 = (a0) => ({ "active": a0 });
var _forTrack0 = ($index, $item) => $item.idGleba;
function ConsultaGlebaComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "mat-spinner", 4);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Consultando livros de registros imut\xE1veis e PostGIS...");
    \u0275\u0275elementEnd()();
  }
}
function ConsultaGlebaComponent_Conditional_2_For_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 22);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 23);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td")(13, "span", 24);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td", 25);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td")(18, "div", 26)(19, "button", 27);
    \u0275\u0275listener("click", function ConsultaGlebaComponent_Conditional_2_For_30_Template_button_click_19_listener() {
      const gleba_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.visualizarGleba(gleba_r4.idGleba));
    });
    \u0275\u0275elementStart(20, "mat-icon");
    \u0275\u0275text(21, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "button", 28);
    \u0275\u0275listener("click", function ConsultaGlebaComponent_Conditional_2_For_30_Template_button_click_22_listener() {
      const gleba_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editarGleba(gleba_r4));
    });
    \u0275\u0275elementStart(23, "mat-icon");
    \u0275\u0275text(24, "grass");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const gleba_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(gleba_r4.codigo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(gleba_r4.nomeGleba);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(gleba_r4.municipio);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(gleba_r4.culturaDeclarada);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind3(11, 8, gleba_r4.areaHa, "1.2-2", "pt-BR"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(12, _c0, gleba_r4.status === "Conforme", gleba_r4.status === "Em analise" || gleba_r4.status === "Alerta", gleba_r4.status === "Alerta"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", gleba_r4.status, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(gleba_r4.ultimaAtualizacao);
  }
}
function ConsultaGlebaComponent_Conditional_2_ForEmpty_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 29);
    \u0275\u0275text(2, " Nenhum talh\xE3o atende ao crit\xE9rio de busca informado. ");
    \u0275\u0275elementEnd()();
  }
}
function ConsultaGlebaComponent_Conditional_2_For_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opcao_r5 = ctx.$implicit;
    \u0275\u0275property("value", opcao_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opcao_r5);
  }
}
function ConsultaGlebaComponent_Conditional_2_For_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function ConsultaGlebaComponent_Conditional_2_For_47_Template_button_click_0_listener() {
      const n_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.alterarPagina(n_r7));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(2, _c1, ctx_r1.paginaAtual() === n_r7));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", n_r7, " ");
  }
}
function ConsultaGlebaComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 5)(2, "h3");
    \u0275\u0275text(3, "Lista de Glebas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 6)(5, "input", 7);
    \u0275\u0275listener("input", function ConsultaGlebaComponent_Conditional_2_Template_input_input_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.atualizarTermoBusca($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-icon", 8);
    \u0275\u0275text(7, "search");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 9)(9, "table", 10)(10, "thead")(11, "tr")(12, "th");
    \u0275\u0275text(13, "C\xF3digo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Nome da Gleba");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Munic\xEDpio");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th");
    \u0275\u0275text(19, "Cultura Declarada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th");
    \u0275\u0275text(21, "\xC1rea (ha)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "th");
    \u0275\u0275text(23, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "th");
    \u0275\u0275text(25, "\xDAltima Atualiza\xE7\xE3o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "th", 11);
    \u0275\u0275text(27, "A\xE7\xF5es");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "tbody");
    \u0275\u0275repeaterCreate(29, ConsultaGlebaComponent_Conditional_2_For_30_Template, 25, 16, "tr", null, _forTrack0, false, ConsultaGlebaComponent_Conditional_2_ForEmpty_31_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 12)(33, "span", 13);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 14)(36, "span", 15);
    \u0275\u0275text(37, "Exibir:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "mat-form-field", 16)(39, "mat-select", 17);
    \u0275\u0275listener("selectionChange", function ConsultaGlebaComponent_Conditional_2_Template_mat_select_selectionChange_39_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.alterarItensPorPagina($event));
    });
    \u0275\u0275repeaterCreate(40, ConsultaGlebaComponent_Conditional_2_For_41_Template, 2, 2, "mat-option", 18, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(42, "div", 19)(43, "button", 20);
    \u0275\u0275listener("click", function ConsultaGlebaComponent_Conditional_2_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.alterarPagina(ctx_r1.paginaAtual() - 1));
    });
    \u0275\u0275elementStart(44, "mat-icon");
    \u0275\u0275text(45, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(46, ConsultaGlebaComponent_Conditional_2_For_47_Template, 2, 4, "button", 21, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(48, "button", 20);
    \u0275\u0275listener("click", function ConsultaGlebaComponent_Conditional_2_Template_button_click_48_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.alterarPagina(ctx_r1.paginaAtual() + 1));
    });
    \u0275\u0275elementStart(49, "mat-icon");
    \u0275\u0275text(50, "chevron_right");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r1.termoBusca());
    \u0275\u0275advance(24);
    \u0275\u0275repeater(ctx_r1.glebasPaginadas());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate3(" Mostrando de ", (ctx_r1.paginaAtual() - 1) * ctx_r1.itensPorPagina() + 1, " a ", ctx_r1.Math.min(ctx_r1.paginaAtual() * ctx_r1.itensPorPagina(), ctx_r1.glebasFiltradas().length), " de ", ctx_r1.glebasFiltradas().length, " glebas ");
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r1.itensPorPagina());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.opcoesItensPorPagina);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.paginaAtual() === 1);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.listaIndicesPaginas());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.paginaAtual() === ctx_r1.totalPaginas());
  }
}
function ConsultaGlebaComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-gleba-detalhe", 3);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("gleba", ctx_r1.glebaSelecionada());
  }
}
var ConsultaGlebaComponent = class _ConsultaGlebaComponent {
  produtorService = inject(GlebaService);
  pessoaService = inject(PessoaService);
  destroyRef = inject(DestroyRef);
  dialog = inject(MatDialog);
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  dadosPainel = signal(null, ...ngDevMode ? [{ debugName: "dadosPainel" }] : []);
  produtorLogado = computed(() => this.pessoaService.produtorAtual(), ...ngDevMode ? [{ debugName: "produtorLogado" }] : []);
  glebaSelecionada = signal(null, ...ngDevMode ? [{ debugName: "glebaSelecionada" }] : []);
  termoBusca = signal("", ...ngDevMode ? [{ debugName: "termoBusca" }] : []);
  paginaAtual = signal(1, ...ngDevMode ? [{ debugName: "paginaAtual" }] : []);
  itensPorPagina = signal(5, ...ngDevMode ? [{ debugName: "itensPorPagina" }] : []);
  opcoesItensPorPagina = [];
  glebasFiltradas = computed(() => {
    const painel = this.dadosPainel();
    if (!painel)
      return [];
    const busca = this.termoBusca().toLowerCase().trim();
    if (!busca)
      return painel.glebas;
    return painel.glebas.filter((g) => g.codigo.toLowerCase().includes(busca) || g.nomeGleba.toLowerCase().includes(busca) || g.municipio.toLowerCase().includes(busca) || g.culturaDeclarada.toLowerCase().includes(busca));
  }, ...ngDevMode ? [{ debugName: "glebasFiltradas" }] : []);
  // PAGINAÇÃO DINÂMICA: Frita as linhas que devem aparecer especificamente na viewport da tabela
  glebasPaginadas = computed(() => {
    const filtradas = this.glebasFiltradas();
    const tamanhoPagina = this.itensPorPagina();
    const indiceInicio = (this.paginaAtual() - 1) * tamanhoPagina;
    return filtradas.slice(indiceInicio, indiceInicio + tamanhoPagina);
  }, ...ngDevMode ? [{ debugName: "glebasPaginadas" }] : []);
  // Calcula dinamicamente o número total de páginas baseado nos resultados da pesquisa
  totalPaginas = computed(() => {
    return Math.ceil(this.glebasFiltradas().length / this.itensPorPagina()) || 1;
  }, ...ngDevMode ? [{ debugName: "totalPaginas" }] : []);
  // Gera a lista numérica de páginas para desenhar os botões do rodapé (Ex:)
  listaIndicesPaginas = computed(() => {
    const paginas = [];
    for (let i = 1; i <= this.totalPaginas(); i++) {
      paginas.push(i);
    }
    return paginas;
  }, ...ngDevMode ? [{ debugName: "listaIndicesPaginas" }] : []);
  constructor() {
    effect(() => {
      const produtor = this.produtorLogado();
      if (produtor && produtor.id) {
        this.carregarDadosPainel(produtor.id);
      }
    });
  }
  ngOnInit() {
  }
  carregarDadosPainel(idProdutor) {
    this.carregando.set(true);
    this.produtorService.obterPainelGerencialGlebas(idProdutor).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (resposta) => {
        this.dadosPainel.set(resposta);
        this.paginaAtual.set(1);
        this.carregando.set(false);
      },
      error: (err) => {
        console.error("Erro ao buscar dados gerenciais:", err);
        this.carregando.set(false);
      }
    });
  }
  atualizarTermoBusca(event) {
    const input = event.target;
    this.termoBusca.set(input.value);
    this.paginaAtual.set(1);
  }
  alterarPagina(novaPagina) {
    if (novaPagina >= 1 && novaPagina <= this.totalPaginas()) {
      this.paginaAtual.set(novaPagina);
    }
  }
  alterarItensPorPagina(event) {
    this.itensPorPagina.set(event.value);
    this.paginaAtual.set(1);
  }
  visualizarGleba(idGleba) {
    this.produtorService.obterDetalheLaudoGleba(idGleba).subscribe({
      next: (res) => {
        this.glebaSelecionada.set(res);
      }
    });
  }
  editarGleba(gleba) {
    const dialogRef = this.dialog.open(ModalEditarCulturaGlebaComponent, {
      width: "400px",
      data: {
        idGleba: gleba.idGleba,
        nomeGleba: gleba.nomeGleba,
        culturaAtual: gleba.culturaDeclarada
      }
    });
    dialogRef.afterClosed().subscribe((novaCultura) => {
      if (novaCultura && this.dadosPainel()) {
        const painelAtual = this.dadosPainel();
        const glebasAtualizadas = painelAtual.glebas.map((g) => {
          if (g.idGleba === gleba.idGleba) {
            return __spreadProps(__spreadValues({}, g), { culturaDeclarada: novaCultura });
          }
          return g;
        });
        this.dadosPainel.set(__spreadProps(__spreadValues({}, painelAtual), {
          glebas: glebasAtualizadas
        }));
      }
    });
  }
  Math = Math;
  static \u0275fac = function ConsultaGlebaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ConsultaGlebaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConsultaGlebaComponent, selectors: [["app-consulta-gleba"]], decls: 4, vars: 3, consts: [[1, "consulta-glebas-main-container"], [1, "vmg-loading-overlay-box"], [1, "vmg-table-card-wrapper"], [3, "gleba"], ["diameter", "40"], [1, "table-header-title-row"], [1, "table-search-input-box"], ["type", "text", "placeholder", "Buscar gleba, cultura ou munic\xEDpio...", 3, "input", "value"], [1, "search-icon"], [1, "vmg-responsive-table-container"], [1, "vmg-native-table"], [1, "text-center"], [1, "table-pagination-footer-bar"], [1, "pagination-counter-text"], [1, "pagination-sizer-flex-row", 2, "display", "flex", "align-items", "center", "gap", "8px"], [2, "font-size", "0.825rem", "color", "#64748b"], ["appearance", "outline", 2, "width", "80px", "margin-bottom", "-1.25rem"], [3, "selectionChange", "value"], [3, "value"], [1, "pagination-nav-selectors"], [1, "btn-page-nav", 3, "click", "disabled"], [1, "btn-page-number", 3, "ngClass"], [1, "font-semibold", "text-slate-700"], [1, "font-medium", "text-slate-600"], [1, "status-badge-chip", 3, "ngClass"], [1, "text-sm", "text-slate-500"], [1, "actions-buttons-flex-row"], ["title", "Visualizar", 1, "btn-action-icon", "view", 3, "click"], ["title", "Alterar Cultura", 1, "btn-action-icon", "edit", 3, "click"], ["colspan", "8", 1, "text-center", "text-slate-400", 2, "padding", "3rem 0"], [1, "btn-page-number", 3, "click", "ngClass"]], template: function ConsultaGlebaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, ConsultaGlebaComponent_Conditional_1_Template, 4, 0, "div", 1);
      \u0275\u0275conditionalCreate(2, ConsultaGlebaComponent_Conditional_2_Template, 51, 8, "div", 2);
      \u0275\u0275conditionalCreate(3, ConsultaGlebaComponent_Conditional_3_Template, 1, 1, "app-gleba-detalhe", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_1_0;
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.carregando() ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_1_0 = ctx.dadosPainel()) ? 2 : -1, tmp_1_0);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.glebaSelecionada() ? 3 : -1);
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatFormField,
    MatSelectModule,
    MatSelect,
    MatOption,
    MatDatepickerModule,
    MatButtonModule,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    GlebaDetalheComponent,
    DecimalPipe
  ], styles: ['@charset "UTF-8";\n\n\n\n.consulta-glebas-main-container[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  animation: _ngcontent-%COMP%_fadeIn 0.35s ease-in-out;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-filter-bar-container[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1rem;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02);\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-filter-bar-container[_ngcontent-%COMP%]   .filter-actions-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-filter-bar-container[_ngcontent-%COMP%]   .filter-actions-row[_ngcontent-%COMP%]   .vmg-mat-field[_ngcontent-%COMP%] {\n  margin-bottom: -1.25rem;\n  min-width: 180px;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-filter-bar-container[_ngcontent-%COMP%]   .filter-actions-row[_ngcontent-%COMP%]   .vmg-btn-filter[_ngcontent-%COMP%] {\n  background-color: #16a34a !important;\n  color: #ffffff;\n  height: 48px;\n  border-radius: 8px;\n  font-weight: 600;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-filter-bar-container[_ngcontent-%COMP%]   .filter-actions-row[_ngcontent-%COMP%]   .vmg-btn-clear[_ngcontent-%COMP%] {\n  height: 48px;\n  border-radius: 8px;\n  border-color: #cbd5e1;\n  color: #475569;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  gap: 1.25rem;\n  margin-bottom: 1.5rem;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  border: 1px solid #e2e8f0;\n  border-bottom-width: 3px;\n  padding: 1.25rem 1rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item.border-green[_ngcontent-%COMP%] {\n  border-bottom-color: #16a34a;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item.border-blue[_ngcontent-%COMP%] {\n  border-bottom-color: #2563eb;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item.border-orange[_ngcontent-%COMP%] {\n  border-bottom-color: #ea580c;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item.border-red[_ngcontent-%COMP%] {\n  border-bottom-color: #dc2626;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item.border-purple[_ngcontent-%COMP%] {\n  border-bottom-color: #7c3aed;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-icon-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 46px;\n  height: 46px;\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-icon-wrapper.bg-light-green[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-icon-wrapper.bg-light-blue[_ngcontent-%COMP%] {\n  background: #eff6ff;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-icon-wrapper.bg-light-orange[_ngcontent-%COMP%] {\n  background: #fff7ed;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-icon-wrapper.bg-light-red[_ngcontent-%COMP%] {\n  background: #fef2f2;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-icon-wrapper.bg-light-purple[_ngcontent-%COMP%] {\n  background: #f5f3ff;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-icon-wrapper[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-icon-wrapper[_ngcontent-%COMP%]   .txt-green[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-icon-wrapper[_ngcontent-%COMP%]   .txt-blue[_ngcontent-%COMP%] {\n  color: #2563eb;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-icon-wrapper[_ngcontent-%COMP%]   .txt-orange[_ngcontent-%COMP%] {\n  color: #ea580c;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-icon-wrapper[_ngcontent-%COMP%]   .txt-red[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-icon-wrapper[_ngcontent-%COMP%]   .txt-purple[_ngcontent-%COMP%] {\n  color: #7c3aed;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-content-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-content-info[_ngcontent-%COMP%]   .kpi-title-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-content-info[_ngcontent-%COMP%]   .kpi-number-value[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #1e293b;\n  margin: 2px 0;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-content-info[_ngcontent-%COMP%]   .kpi-number-value.long-date[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-content-info[_ngcontent-%COMP%]   .kpi-subtext[_ngcontent-%COMP%] {\n  font-size: 0.725rem;\n  font-weight: 600;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-content-info[_ngcontent-%COMP%]   .text-green[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-content-info[_ngcontent-%COMP%]   .text-orange[_ngcontent-%COMP%] {\n  color: #ea580c;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%]   .kpi-card-item[_ngcontent-%COMP%]   .kpi-content-info[_ngcontent-%COMP%]   .text-red[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-header-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.25rem;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-header-title-row[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #1e293b;\n  margin: 0;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-header-title-row[_ngcontent-%COMP%]   .table-search-input-box[_ngcontent-%COMP%] {\n  position: relative;\n  min-width: 320px;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-header-title-row[_ngcontent-%COMP%]   .table-search-input-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 40px;\n  background: #f8fafc;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  padding: 0 1rem 0 2.5rem;\n  font-size: 0.85rem;\n  outline: none;\n  box-sizing: border-box;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-header-title-row[_ngcontent-%COMP%]   .table-search-input-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: #16a34a;\n  background: #ffffff;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-header-title-row[_ngcontent-%COMP%]   .table-search-input-box[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 10px;\n  top: 8px;\n  font-size: 20px;\n  color: #94a3b8;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-responsive-table-container[_ngcontent-%COMP%] {\n  width: 100%;\n  overflow-x: auto;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.875rem;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #475569;\n  font-weight: 600;\n  padding: 1rem;\n  border-bottom: 1px solid #e2e8f0;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border-bottom: 1px solid #f1f5f9;\n  color: #334155;\n  vertical-align: middle;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .status-badge-chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 4px 10px;\n  border-radius: 6px;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .status-badge-chip.chip-conforme[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #15803d;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .status-badge-chip.chip-analise[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #d97706;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .status-badge-chip.chip-alerta[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .actions-buttons-flex-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  justify-content: center;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .actions-buttons-flex-row[_ngcontent-%COMP%]   .btn-action-icon[_ngcontent-%COMP%] {\n  border: 1px solid #e2e8f0;\n  background: #ffffff;\n  border-radius: 6px;\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .actions-buttons-flex-row[_ngcontent-%COMP%]   .btn-action-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .actions-buttons-flex-row[_ngcontent-%COMP%]   .btn-action-icon.view[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .actions-buttons-flex-row[_ngcontent-%COMP%]   .btn-action-icon.view[_ngcontent-%COMP%]:hover {\n  background: #f0fdf4;\n  border-color: #16a34a;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .actions-buttons-flex-row[_ngcontent-%COMP%]   .btn-action-icon.edit[_ngcontent-%COMP%] {\n  color: #2563eb;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .actions-buttons-flex-row[_ngcontent-%COMP%]   .btn-action-icon.edit[_ngcontent-%COMP%]:hover {\n  background: #eff6ff;\n  border-color: #2563eb;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .actions-buttons-flex-row[_ngcontent-%COMP%]   .btn-action-icon.download[_ngcontent-%COMP%] {\n  color: #475569;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .vmg-native-table[_ngcontent-%COMP%]   .actions-buttons-flex-row[_ngcontent-%COMP%]   .btn-action-icon.download[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  border-color: #475569;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-pagination-footer-bar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-top: 1.25rem;\n  padding-top: 1rem;\n  border-top: 1px solid #f1f5f9;\n  font-size: 0.825rem;\n  color: #64748b;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-pagination-footer-bar[_ngcontent-%COMP%]   .pagination-nav-selectors[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  align-items: center;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-pagination-footer-bar[_ngcontent-%COMP%]   .pagination-nav-selectors[_ngcontent-%COMP%]   .btn-page-nav[_ngcontent-%COMP%] {\n  background: none;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-pagination-footer-bar[_ngcontent-%COMP%]   .pagination-nav-selectors[_ngcontent-%COMP%]   .btn-page-nav[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-pagination-footer-bar[_ngcontent-%COMP%]   .pagination-nav-selectors[_ngcontent-%COMP%]   .btn-page-nav[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-pagination-footer-bar[_ngcontent-%COMP%]   .pagination-nav-selectors[_ngcontent-%COMP%]   .btn-page-number[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  width: 32px;\n  height: 32px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-pagination-footer-bar[_ngcontent-%COMP%]   .pagination-nav-selectors[_ngcontent-%COMP%]   .btn-page-number.active[_ngcontent-%COMP%] {\n  background: #16a34a;\n  border-color: #16a34a;\n  color: #ffffff;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-table-card-wrapper[_ngcontent-%COMP%]   .table-pagination-footer-bar[_ngcontent-%COMP%]   .pagination-nav-selectors[_ngcontent-%COMP%]   .btn-page-number[_ngcontent-%COMP%]:hover:not(.active) {\n  background: #f8fafc;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-loading-overlay-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 3rem;\n  color: #64748b;\n}\n.consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-loading-overlay-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 0.5rem;\n  font-weight: 500;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (max-width: 1400px) {\n  .consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .consulta-glebas-main-container[_ngcontent-%COMP%]   .vmg-kpi-dashboard-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=consulta-gleba.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConsultaGlebaComponent, [{
    type: Component,
    args: [{ selector: "app-consulta-gleba", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatFormFieldModule,
      MatSelectModule,
      MatDatepickerModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      GlebaDetalheComponent
    ], template: `<div class="consulta-glebas-main-container">\r
\r
  <!-- SE\xC7\xC3O DE CARREGAMENTO ASS\xCDNCRONO -->\r
  @if (carregando()) {\r
    <div class="vmg-loading-overlay-box">\r
      <mat-spinner diameter="40"></mat-spinner>\r
      <p>Consultando livros de registros imut\xE1veis e PostGIS...</p>\r
    </div>\r
  }\r
\r
  @if (dadosPainel(); as painel) {\r
\r
\r
    <!-- SE\xC7\xC3O INFERIOR: TABELA DE RESULTADOS GERENCIAIS -->\r
    <div class="vmg-table-card-wrapper">\r
      <div class="table-header-title-row">\r
        <h3>Lista de Glebas</h3>\r
\r
        <!-- VINCULA\xC7\xC3O DA FUN\xC7\xC3O DE PESQUISA POR INPUT -->\r
        <div class="table-search-input-box">\r
          <input type="text"\r
                 [value]="termoBusca()"\r
                 (input)="atualizarTermoBusca($event)"\r
                 placeholder="Buscar gleba, cultura ou munic\xEDpio...">\r
          <mat-icon class="search-icon">search</mat-icon>\r
        </div>\r
      </div>\r
\r
      <div class="vmg-responsive-table-container">\r
        <table class="vmg-native-table">\r
          <thead>\r
          <tr>\r
            <th>C\xF3digo</th>\r
            <th>Nome da Gleba</th>\r
            <th>Munic\xEDpio</th>\r
            <th>Cultura Declarada</th>\r
            <th>\xC1rea (ha)</th>\r
            <th>Status</th>\r
            <th>\xDAltima Atualiza\xE7\xE3o</th>\r
            <th class="text-center">A\xE7\xF5es</th>\r
          </tr>\r
          </thead>\r
          <tbody>\r
          <!-- LA\xC7O DA TABELA ALTERADO PARA AS GLEBAS PAGINADAS REAL -->\r
            @for (gleba of glebasPaginadas(); track gleba.idGleba) {\r
              <tr>\r
                <td class="font-semibold text-slate-700">{{ gleba.codigo }}</td>\r
                <td>{{ gleba.nomeGleba }}</td>\r
                <td>{{ gleba.municipio }}</td>\r
                <td>{{ gleba.culturaDeclarada }}</td>\r
                <td class="font-medium text-slate-600">{{ gleba.areaHa | number:'1.2-2':'pt-BR' }}</td>\r
                <td>\r
                  <span class="status-badge-chip" [ngClass]="{\r
                    'chip-conforme': gleba.status === 'Conforme',\r
                    'chip-analise': gleba.status === 'Em analise' || gleba.status === 'Alerta',\r
                    'chip-alerta': gleba.status === 'Alerta'\r
                  }">\r
                    {{ gleba.status }}\r
                  </span>\r
                </td>\r
                <td class="text-sm text-slate-500">{{ gleba.ultimaAtualizacao }}</td>\r
                <td>\r
                  <div class="actions-buttons-flex-row">\r
                    <button class="btn-action-icon view" title="Visualizar" (click)="visualizarGleba(gleba.idGleba)">\r
                      <mat-icon>visibility</mat-icon>\r
                    </button>\r
\r
                    <button class="btn-action-icon edit" title="Alterar Cultura" (click)="editarGleba(gleba)">\r
                      <mat-icon>grass</mat-icon>\r
                    </button>\r
\r
                  </div>\r
                </td>\r
              </tr>\r
            } @empty {\r
              <tr>\r
                <td colspan="8" class="text-center text-slate-400" style="padding: 3rem 0;">\r
                  Nenhum talh\xE3o atende ao crit\xE9rio de busca informado.\r
                </td>\r
              </tr>\r
            }\r
          </tbody>\r
        </table>\r
      </div>\r
\r
      <!-- RODAP\xC9 DA TABELA TOTALMENTE FUNCIONAL -->\r
      <div class="table-pagination-footer-bar">\r
        <span class="pagination-counter-text">\r
          Mostrando de {{ ((paginaAtual() - 1) * itensPorPagina()) + 1 }} a\r
          {{ Math.min(paginaAtual() * itensPorPagina(), glebasFiltradas().length) }}\r
          de {{ glebasFiltradas().length }} glebas\r
        </span>\r
\r
        <!-- SELETOR DIN\xC2MICO DE REGISTROS POR P\xC1GINA (IGUAL AO PROT\xD3TIPO CORRIGIDO) -->\r
        <div class="pagination-sizer-flex-row" style="display: flex; align-items: center; gap: 8px;">\r
          <span style="font-size: 0.825rem; color: #64748b;">Exibir:</span>\r
          <mat-form-field appearance="outline" style="width: 80px; margin-bottom: -1.25rem;">\r
            <mat-select [value]="itensPorPagina()" (selectionChange)="alterarItensPorPagina($event)">\r
              @for (opcao of opcoesItensPorPagina; track opcao) {\r
                <mat-option [value]="opcao">{{ opcao }}</mat-option>\r
              }\r
            </mat-select>\r
          </mat-form-field>\r
        </div>\r
\r
        <div class="pagination-nav-selectors">\r
          <!-- Bot\xE3o Voltar -->\r
          <button class="btn-page-nav"\r
                  [disabled]="paginaAtual() === 1"\r
                  (click)="alterarPagina(paginaAtual() - 1)">\r
            <mat-icon>chevron_left</mat-icon>\r
          </button>\r
\r
          <!-- Renderiza\xE7\xE3o Din\xE2mica dos \xCDndices das P\xE1ginas -->\r
          @for (n of listaIndicesPaginas(); track n) {\r
            <button class="btn-page-number"\r
                    [ngClass]="{ 'active': paginaAtual() === n }"\r
                    (click)="alterarPagina(n)">\r
              {{ n }}\r
            </button>\r
          }\r
\r
          <!-- Bot\xE3o Avan\xE7ar -->\r
          <button class="btn-page-nav"\r
                  [disabled]="paginaAtual() === totalPaginas()"\r
                  (click)="alterarPagina(paginaAtual() + 1)">\r
            <mat-icon>chevron_right</mat-icon>\r
          </button>\r
        </div>\r
      </div>\r
\r
    </div>\r
  }\r
\r
  @if (glebaSelecionada()) {\r
    <app-gleba-detalhe [gleba]="glebaSelecionada()!"></app-gleba-detalhe>\r
  }\r
\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/produtor/consulta-gleba/consulta-gleba.scss */\n.consulta-glebas-main-container {\n  width: 100%;\n  box-sizing: border-box;\n  animation: fadeIn 0.35s ease-in-out;\n}\n.consulta-glebas-main-container .vmg-filter-bar-container {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1rem;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02);\n}\n.consulta-glebas-main-container .vmg-filter-bar-container .filter-actions-row {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.consulta-glebas-main-container .vmg-filter-bar-container .filter-actions-row .vmg-mat-field {\n  margin-bottom: -1.25rem;\n  min-width: 180px;\n}\n.consulta-glebas-main-container .vmg-filter-bar-container .filter-actions-row .vmg-btn-filter {\n  background-color: #16a34a !important;\n  color: #ffffff;\n  height: 48px;\n  border-radius: 8px;\n  font-weight: 600;\n}\n.consulta-glebas-main-container .vmg-filter-bar-container .filter-actions-row .vmg-btn-clear {\n  height: 48px;\n  border-radius: 8px;\n  border-color: #cbd5e1;\n  color: #475569;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  gap: 1.25rem;\n  margin-bottom: 1.5rem;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item {\n  background: #ffffff;\n  border-radius: 12px;\n  border: 1px solid #e2e8f0;\n  border-bottom-width: 3px;\n  padding: 1.25rem 1rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item.border-green {\n  border-bottom-color: #16a34a;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item.border-blue {\n  border-bottom-color: #2563eb;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item.border-orange {\n  border-bottom-color: #ea580c;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item.border-red {\n  border-bottom-color: #dc2626;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item.border-purple {\n  border-bottom-color: #7c3aed;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-icon-wrapper {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 46px;\n  height: 46px;\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-icon-wrapper.bg-light-green {\n  background: #f0fdf4;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-icon-wrapper.bg-light-blue {\n  background: #eff6ff;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-icon-wrapper.bg-light-orange {\n  background: #fff7ed;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-icon-wrapper.bg-light-red {\n  background: #fef2f2;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-icon-wrapper.bg-light-purple {\n  background: #f5f3ff;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-icon-wrapper mat-icon {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-icon-wrapper .txt-green {\n  color: #16a34a;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-icon-wrapper .txt-blue {\n  color: #2563eb;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-icon-wrapper .txt-orange {\n  color: #ea580c;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-icon-wrapper .txt-red {\n  color: #dc2626;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-icon-wrapper .txt-purple {\n  color: #7c3aed;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-content-info {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-content-info .kpi-title-label {\n  font-size: 0.75rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-content-info .kpi-number-value {\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #1e293b;\n  margin: 2px 0;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-content-info .kpi-number-value.long-date {\n  font-size: 1.15rem;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-content-info .kpi-subtext {\n  font-size: 0.725rem;\n  font-weight: 600;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-content-info .text-green {\n  color: #16a34a;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-content-info .text-orange {\n  color: #ea580c;\n}\n.consulta-glebas-main-container .vmg-kpi-dashboard-grid .kpi-card-item .kpi-content-info .text-red {\n  color: #dc2626;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.25rem;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row h3 {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #1e293b;\n  margin: 0;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box {\n  position: relative;\n  min-width: 320px;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box input {\n  width: 100%;\n  height: 40px;\n  background: #f8fafc;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  padding: 0 1rem 0 2.5rem;\n  font-size: 0.85rem;\n  outline: none;\n  box-sizing: border-box;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box input:focus {\n  border-color: #16a34a;\n  background: #ffffff;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box .search-icon {\n  position: absolute;\n  left: 10px;\n  top: 8px;\n  font-size: 20px;\n  color: #94a3b8;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container {\n  width: 100%;\n  overflow-x: auto;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.875rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table th {\n  background: #f8fafc;\n  color: #475569;\n  font-weight: 600;\n  padding: 1rem;\n  border-bottom: 1px solid #e2e8f0;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table td {\n  padding: 1rem;\n  border-bottom: 1px solid #f1f5f9;\n  color: #334155;\n  vertical-align: middle;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .status-badge-chip {\n  display: inline-block;\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 4px 10px;\n  border-radius: 6px;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .status-badge-chip.chip-conforme {\n  background: #dcfce7;\n  color: #15803d;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .status-badge-chip.chip-analise {\n  background: #fef3c7;\n  color: #d97706;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .status-badge-chip.chip-alerta {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .actions-buttons-flex-row {\n  display: flex;\n  gap: 0.5rem;\n  justify-content: center;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .actions-buttons-flex-row .btn-action-icon {\n  border: 1px solid #e2e8f0;\n  background: #ffffff;\n  border-radius: 6px;\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .actions-buttons-flex-row .btn-action-icon mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .actions-buttons-flex-row .btn-action-icon.view {\n  color: #16a34a;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .actions-buttons-flex-row .btn-action-icon.view:hover {\n  background: #f0fdf4;\n  border-color: #16a34a;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .actions-buttons-flex-row .btn-action-icon.edit {\n  color: #2563eb;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .actions-buttons-flex-row .btn-action-icon.edit:hover {\n  background: #eff6ff;\n  border-color: #2563eb;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .actions-buttons-flex-row .btn-action-icon.download {\n  color: #475569;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-native-table .actions-buttons-flex-row .btn-action-icon.download:hover {\n  background: #f1f5f9;\n  border-color: #475569;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-top: 1.25rem;\n  padding-top: 1rem;\n  border-top: 1px solid #f1f5f9;\n  font-size: 0.825rem;\n  color: #64748b;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors {\n  display: flex;\n  gap: 4px;\n  align-items: center;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav {\n  background: none;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav:hover {\n  background: #f8fafc;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  width: 32px;\n  height: 32px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number.active {\n  background: #16a34a;\n  border-color: #16a34a;\n  color: #ffffff;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number:hover:not(.active) {\n  background: #f8fafc;\n}\n.consulta-glebas-main-container .vmg-loading-overlay-box {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 3rem;\n  color: #64748b;\n}\n.consulta-glebas-main-container .vmg-loading-overlay-box p {\n  margin-top: 0.5rem;\n  font-weight: 500;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (max-width: 1400px) {\n  .consulta-glebas-main-container .vmg-kpi-dashboard-grid {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .consulta-glebas-main-container .vmg-kpi-dashboard-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=consulta-gleba.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConsultaGlebaComponent, { className: "ConsultaGlebaComponent", filePath: "src/app/pages/produtor/consulta-gleba/consulta-gleba.ts", lineNumber: 37 });
})();
export {
  ConsultaGlebaComponent
};
//# sourceMappingURL=chunk-UXDPMUXE.mjs.map
