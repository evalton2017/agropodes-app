import './polyfills.server.mjs';
import {
  VisualizarContestacaoModalComponent
} from "./chunk-JEGERKRL.mjs";
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableModule
} from "./chunk-AMHIWZGG.mjs";
import {
  MatTooltipModule
} from "./chunk-5ZTOSJ53.mjs";
import {
  MatTooltip
} from "./chunk-X5G3MUTL.mjs";
import "./chunk-KGMYWGD2.mjs";
import "./chunk-GRO5AIKX.mjs";
import "./chunk-JYTLS4M3.mjs";
import "./chunk-SKUKPQEI.mjs";
import {
  MatProgressSpinnerModule
} from "./chunk-AKAQXEPG.mjs";
import {
  ContestacaoService
} from "./chunk-72V4CRRL.mjs";
import {
  LoadingService
} from "./chunk-2O5O7FM5.mjs";
import "./chunk-GYQIIFLQ.mjs";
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
  PessoaService
} from "./chunk-JHUNV5Z3.mjs";
import "./chunk-AF4QVAWH.mjs";
import {
  CommonModule,
  DatePipe,
  NgClass
} from "./chunk-OF4M3TVI.mjs";
import {
  ChangeDetectorRef,
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-D6EDYFVF.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/contestacoes/components/acompanhamento-contestacao.component/acompanhamento-contestacao.component.ts
function AcompanhamentoContestacaoComponent_th_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 20);
    \u0275\u0275text(1, " ID ");
    \u0275\u0275elementEnd();
  }
}
function AcompanhamentoContestacaoComponent_td_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" #", element_r1.id_contestacao, " ");
  }
}
function AcompanhamentoContestacaoComponent_th_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 20);
    \u0275\u0275text(1, " Tipo ");
    \u0275\u0275elementEnd();
  }
}
function AcompanhamentoContestacaoComponent_td_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1, "Propriedade");
    \u0275\u0275elementEnd();
  }
}
function AcompanhamentoContestacaoComponent_td_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1, "Gleba");
    \u0275\u0275elementEnd();
  }
}
function AcompanhamentoContestacaoComponent_td_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 21);
    \u0275\u0275conditionalCreate(1, AcompanhamentoContestacaoComponent_td_13_Conditional_1_Template, 2, 0, "span", 22)(2, AcompanhamentoContestacaoComponent_td_13_Conditional_2_Template, 2, 0, "span", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(element_r2.id_propriedade ? 1 : element_r2.id_gleba ? 2 : -1);
  }
}
function AcompanhamentoContestacaoComponent_th_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 20);
    \u0275\u0275text(1, " Nome / Alvo ");
    \u0275\u0275elementEnd();
  }
}
function AcompanhamentoContestacaoComponent_td_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r3.nome_alvo, " ");
  }
}
function AcompanhamentoContestacaoComponent_th_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 20);
    \u0275\u0275text(1, " C\xF3digo CAR ");
    \u0275\u0275elementEnd();
  }
}
function AcompanhamentoContestacaoComponent_td_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r4.codigo_car || "N/A", " ");
  }
}
function AcompanhamentoContestacaoComponent_th_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 20);
    \u0275\u0275text(1, " Data Cadastro ");
    \u0275\u0275elementEnd();
  }
}
function AcompanhamentoContestacaoComponent_td_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, element_r5.data_criacao, "dd/MM/yyyy HH:mm"), " ");
  }
}
function AcompanhamentoContestacaoComponent_th_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 20);
    \u0275\u0275text(1, " Status ");
    \u0275\u0275elementEnd();
  }
}
function AcompanhamentoContestacaoComponent_td_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 21)(1, "span", 24);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "status-tag " + element_r6.status_contestacao.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r6.status_contestacao, " ");
  }
}
function AcompanhamentoContestacaoComponent_th_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, " A\xE7\xF5es ");
    \u0275\u0275elementEnd();
  }
}
function AcompanhamentoContestacaoComponent_td_28_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function AcompanhamentoContestacaoComponent_td_28_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const element_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r8 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r8.onCancelar(element_r8));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "cancel");
    \u0275\u0275elementEnd()();
  }
}
function AcompanhamentoContestacaoComponent_td_28_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function AcompanhamentoContestacaoComponent_td_28_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const element_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r8 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r8.onGerarRelatorio(element_r8.id_contestacao));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "picture_as_pdf");
    \u0275\u0275elementEnd()();
  }
}
function AcompanhamentoContestacaoComponent_td_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 26)(1, "div", 27)(2, "button", 28);
    \u0275\u0275listener("click", function AcompanhamentoContestacaoComponent_td_28_Template_button_click_2_listener() {
      const element_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r8 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r8.onVisualizar(element_r8.id_contestacao));
    });
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(5, AcompanhamentoContestacaoComponent_td_28_Conditional_5_Template, 3, 0, "button", 29);
    \u0275\u0275conditionalCreate(6, AcompanhamentoContestacaoComponent_td_28_Conditional_6_Template, 3, 0, "button", 30);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r8 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275conditional(element_r8.permite_cancelar ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(element_r8.permite_relatorio ? 6 : -1);
  }
}
function AcompanhamentoContestacaoComponent_tr_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 33);
  }
}
function AcompanhamentoContestacaoComponent_tr_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 34);
  }
}
function AcompanhamentoContestacaoComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "mat-icon");
    \u0275\u0275text(2, "assignment_late");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Nenhuma contesta\xE7\xE3o encontrada.");
    \u0275\u0275elementEnd()();
  }
}
function AcompanhamentoContestacaoComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-visualizar-contestacao-modal", 35);
    \u0275\u0275listener("fechar", function AcompanhamentoContestacaoComponent_Conditional_32_Template_app_visualizar_contestacao_modal_fechar_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r8 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r8.fecharModalDetalhes());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r8 = \u0275\u0275nextContext();
    \u0275\u0275property("contestacao", ctx_r8.contestacaoSelecionada);
  }
}
function AcompanhamentoContestacaoComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275listener("click", function AcompanhamentoContestacaoComponent_Conditional_33_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r8 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r8.fecharModalCancelar());
    });
    \u0275\u0275elementStart(1, "div", 37);
    \u0275\u0275listener("click", function AcompanhamentoContestacaoComponent_Conditional_33_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 38)(3, "mat-icon");
    \u0275\u0275text(4, "warning_amber");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "Confirmar Cancelamento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, " Deseja realmente cancelar a contesta\xE7\xE3o ");
    \u0275\u0275elementStart(9, "strong");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, "? Esta a\xE7\xE3o n\xE3o poder\xE1 ser desfeita. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 39)(13, "button", 40);
    \u0275\u0275listener("click", function AcompanhamentoContestacaoComponent_Conditional_33_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r8 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r8.fecharModalCancelar());
    });
    \u0275\u0275text(14, " Voltar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 41);
    \u0275\u0275listener("click", function AcompanhamentoContestacaoComponent_Conditional_33_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r8 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r8.confirmarCancelamento());
    });
    \u0275\u0275text(16, " Sim, Cancelar ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r8 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1("#", ctx_r8.contestacaoParaCancelar.id_contestacao);
  }
}
var AcompanhamentoContestacaoComponent = class _AcompanhamentoContestacaoComponent {
  contestacaoService;
  loadingService;
  cdr;
  listaContestacoes = [];
  carregando = true;
  pessoaService = inject(PessoaService);
  idProdutorLogado = this.pessoaService.idProdutorLogado;
  modalCancelarAberto = false;
  contestacaoParaCancelar;
  // Modal de Detalhes
  modalDetalhesAberto = false;
  contestacaoSelecionada;
  isBaixandoRelatorio = false;
  downloadEmAndamentoId = null;
  displayedColumns = [
    "id",
    "tipo",
    "alvo",
    "car",
    "data",
    "status",
    "acoes"
  ];
  constructor(contestacaoService, loadingService, cdr) {
    this.contestacaoService = contestacaoService;
    this.loadingService = loadingService;
    this.cdr = cdr;
  }
  ngOnInit() {
    this.carregarAcompanhamento();
  }
  carregarAcompanhamento() {
    this.carregando = true;
    this.loadingService.show();
    const idProdutor = this.idProdutorLogado();
    if (idProdutor) {
      this.contestacaoService.listarAcompanhamento(idProdutor).subscribe({
        next: (data) => {
          this.listaContestacoes = data;
          this.carregando = false;
          this.loadingService.hide();
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error("Erro ao carregar contesta\xE7\xF5es:", err);
          this.carregando = false;
          this.loadingService.hide();
          this.cdr.detectChanges();
        }
      });
    }
  }
  onVisualizar(idContestacao) {
    this.loadingService.show();
    this.contestacaoService.obterDetalhesContestacao(idContestacao).subscribe({
      next: (detalhes) => {
        this.contestacaoSelecionada = detalhes;
        this.modalDetalhesAberto = true;
        this.loadingService.hide();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Erro ao buscar detalhes da contesta\xE7\xE3o:", err);
        this.loadingService.hide();
      }
    });
  }
  onGerarRelatorio(idContestacao) {
    if (this.downloadEmAndamentoId === idContestacao)
      return;
    this.downloadEmAndamentoId = idContestacao;
    this.contestacaoService.downloadRelatorioPdf(idContestacao).subscribe({
      next: (blob) => {
        const urlBlob = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = urlBlob;
        link.download = `Relatorio_Contestacao_${idContestacao}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(urlBlob);
        this.downloadEmAndamentoId = null;
      },
      error: (err) => {
        console.error("Erro ao baixar o relat\xF3rio:", err);
        this.downloadEmAndamentoId = null;
      }
    });
  }
  fecharModalDetalhes() {
    this.modalDetalhesAberto = false;
    this.contestacaoSelecionada = void 0;
  }
  onCancelar(contestacao) {
    this.contestacaoParaCancelar = contestacao;
    this.modalCancelarAberto = true;
  }
  confirmarCancelamento() {
    if (!this.contestacaoParaCancelar)
      return;
    const id = this.contestacaoParaCancelar.id_contestacao;
    this.modalCancelarAberto = false;
    this.loadingService.show();
    this.contestacaoService.cancelarContestacao(id).subscribe({
      next: () => {
        this.contestacaoParaCancelar = void 0;
        this.carregarAcompanhamento();
      },
      error: (err) => {
        console.error("Erro ao cancelar contesta\xE7\xE3o:", err);
        this.contestacaoParaCancelar = void 0;
        this.loadingService.hide();
      }
    });
  }
  fecharModalCancelar() {
    this.modalCancelarAberto = false;
    this.contestacaoParaCancelar = void 0;
  }
  static \u0275fac = function AcompanhamentoContestacaoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AcompanhamentoContestacaoComponent)(\u0275\u0275directiveInject(ContestacaoService), \u0275\u0275directiveInject(LoadingService), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AcompanhamentoContestacaoComponent, selectors: [["app-acompanhamento-contestacao"]], decls: 34, vars: 6, consts: [[1, "acompanhamento-container"], [1, "header-section"], [1, "table-card"], ["mat-table", "", 1, "mat-elevation-z0", 3, "dataSource"], ["matColumnDef", "id"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "tipo"], ["matColumnDef", "alvo"], ["matColumnDef", "car"], ["matColumnDef", "data"], ["matColumnDef", "status"], ["matColumnDef", "acoes"], ["mat-header-cell", "", "class", "text-center", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "text-center", 4, "matCellDef"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], [1, "empty-state"], [3, "contestacao"], [1, "modal-overlay"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "badge", "badge-propriedade"], [1, "badge", "badge-gleba"], [3, "ngClass"], ["mat-header-cell", "", 1, "text-center"], ["mat-cell", "", 1, "text-center"], [1, "actions-wrapper"], ["mat-icon-button", "", "color", "primary", "matTooltip", "Visualizar Detalhes", 3, "click"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Cancelar Contesta\xE7\xE3o"], ["mat-icon-button", "", "matTooltip", "Baixar Relat\xF3rio PDF", 1, "btn-relatorio"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Cancelar Contesta\xE7\xE3o", 3, "click"], ["mat-icon-button", "", "matTooltip", "Baixar Relat\xF3rio PDF", 1, "btn-relatorio", 3, "click"], ["mat-header-row", ""], ["mat-row", ""], [3, "fechar", "contestacao"], [1, "modal-overlay", 3, "click"], [1, "confirm-modal-card", 3, "click"], [1, "modal-icon", "warning"], [1, "confirm-actions"], ["mat-button", "", 1, "btn-cancel", 3, "click"], ["mat-flat-button", "", 1, "btn-confirm-danger", 3, "click"]], template: function AcompanhamentoContestacaoComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Acompanhamento de Contesta\xE7\xF5es");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p");
      \u0275\u0275text(5, "Gerencie e acompanhe o status das contesta\xE7\xF5es de propriedades e glebas.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "div", 2)(7, "table", 3);
      \u0275\u0275elementContainerStart(8, 4);
      \u0275\u0275template(9, AcompanhamentoContestacaoComponent_th_9_Template, 2, 0, "th", 5)(10, AcompanhamentoContestacaoComponent_td_10_Template, 2, 1, "td", 6);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(11, 7);
      \u0275\u0275template(12, AcompanhamentoContestacaoComponent_th_12_Template, 2, 0, "th", 5)(13, AcompanhamentoContestacaoComponent_td_13_Template, 3, 1, "td", 6);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(14, 8);
      \u0275\u0275template(15, AcompanhamentoContestacaoComponent_th_15_Template, 2, 0, "th", 5)(16, AcompanhamentoContestacaoComponent_td_16_Template, 2, 1, "td", 6);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(17, 9);
      \u0275\u0275template(18, AcompanhamentoContestacaoComponent_th_18_Template, 2, 0, "th", 5)(19, AcompanhamentoContestacaoComponent_td_19_Template, 2, 1, "td", 6);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(20, 10);
      \u0275\u0275template(21, AcompanhamentoContestacaoComponent_th_21_Template, 2, 0, "th", 5)(22, AcompanhamentoContestacaoComponent_td_22_Template, 3, 4, "td", 6);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(23, 11);
      \u0275\u0275template(24, AcompanhamentoContestacaoComponent_th_24_Template, 2, 0, "th", 5)(25, AcompanhamentoContestacaoComponent_td_25_Template, 3, 2, "td", 6);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(26, 12);
      \u0275\u0275template(27, AcompanhamentoContestacaoComponent_th_27_Template, 2, 0, "th", 13)(28, AcompanhamentoContestacaoComponent_td_28_Template, 7, 2, "td", 14);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275template(29, AcompanhamentoContestacaoComponent_tr_29_Template, 1, 0, "tr", 15)(30, AcompanhamentoContestacaoComponent_tr_30_Template, 1, 0, "tr", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(31, AcompanhamentoContestacaoComponent_Conditional_31_Template, 5, 0, "div", 17);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(32, AcompanhamentoContestacaoComponent_Conditional_32_Template, 1, 1, "app-visualizar-contestacao-modal", 18);
      \u0275\u0275conditionalCreate(33, AcompanhamentoContestacaoComponent_Conditional_33_Template, 17, 1, "div", 19);
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275property("dataSource", ctx.listaContestacoes);
      \u0275\u0275advance(22);
      \u0275\u0275property("matHeaderRowDef", ctx.displayedColumns);
      \u0275\u0275advance();
      \u0275\u0275property("matRowDefColumns", ctx.displayedColumns);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.carregando && ctx.listaContestacoes.length === 0 ? 31 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.modalDetalhesAberto && ctx.contestacaoSelecionada ? 32 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.modalCancelarAberto && ctx.contestacaoParaCancelar ? 33 : -1);
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    MatTableModule,
    MatTable,
    MatHeaderCellDef,
    MatHeaderRowDef,
    MatColumnDef,
    MatCellDef,
    MatRowDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatButtonModule,
    MatButton,
    MatIconButton,
    MatIconModule,
    MatIcon,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatTooltip,
    VisualizarContestacaoModalComponent,
    DatePipe
  ], styles: ['@charset "UTF-8";\n\n\n\n.acompanhamento-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  background-color: #0b1913;\n  min-height: calc(100vh - 60px);\n  color: #e2e8f0;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .header-section[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #ffffff;\n  font-size: 1.5rem;\n  margin: 0 0 6px 0;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-size: 0.9rem;\n  margin: 0;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%] {\n  background: #0f231b;\n  border: 1px solid #1e4535;\n  border-radius: 12px;\n  overflow: hidden;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   table[_ngcontent-%COMP%] {\n  width: 100%;\n  background: transparent;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #142e23;\n  color: #a7f3d0;\n  font-weight: 600;\n  font-size: 0.85rem;\n  border-bottom: 1px solid #1e4535;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n  border-bottom: 1px solid #1e4535;\n  font-size: 0.88rem;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: #142e23;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  padding: 4px 10px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  text-transform: uppercase;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .badge-propriedade[_ngcontent-%COMP%] {\n  background-color: rgba(59, 130, 246, 0.2);\n  color: #60a5fa;\n  border: 1px solid #3b82f6;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .badge-gleba[_ngcontent-%COMP%] {\n  background-color: rgba(168, 85, 247, 0.2);\n  color: #c084fc;\n  border: 1px solid #a855f7;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .status-tag[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .status-tag.pendente[_ngcontent-%COMP%] {\n  background-color: rgba(234, 179, 8, 0.2);\n  color: #fde047;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .status-tag.concluido[_ngcontent-%COMP%], \n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .status-tag.deferido[_ngcontent-%COMP%] {\n  background-color: rgba(74, 222, 128, 0.2);\n  color: #4ade80;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .status-tag.indeferido[_ngcontent-%COMP%], \n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .status-tag.cancelado[_ngcontent-%COMP%] {\n  background-color: rgba(248, 113, 113, 0.2);\n  color: #f87171;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .actions-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 4px;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .actions-wrapper[_ngcontent-%COMP%]   .btn-relatorio[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%] {\n  padding: 40px;\n  text-align: center;\n  color: #64748b;\n}\n.acompanhamento-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background-color: rgba(0, 0, 0, 0.75);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 9999;\n  padding: 16px;\n}\n.modal-overlay[_ngcontent-%COMP%]   .confirm-modal-card[_ngcontent-%COMP%] {\n  background: #0f231b;\n  border: 1px solid #1e4535;\n  border-radius: 12px;\n  padding: 24px;\n  max-width: 400px;\n  width: 100%;\n  text-align: center;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);\n}\n.modal-overlay[_ngcontent-%COMP%]   .confirm-modal-card[_ngcontent-%COMP%]   .modal-icon.warning[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  margin: 0 auto 12px auto;\n  border-radius: 50%;\n  background-color: rgba(234, 179, 8, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay[_ngcontent-%COMP%]   .confirm-modal-card[_ngcontent-%COMP%]   .modal-icon.warning[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n  color: #fde047;\n}\n.modal-overlay[_ngcontent-%COMP%]   .confirm-modal-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 8px 0;\n  color: #ffffff;\n  font-size: 1.15rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .confirm-modal-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 20px 0;\n  color: #cbd5e1;\n  font-size: 0.88rem;\n  line-height: 1.4;\n}\n.modal-overlay[_ngcontent-%COMP%]   .confirm-modal-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.modal-overlay[_ngcontent-%COMP%]   .confirm-modal-card[_ngcontent-%COMP%]   .confirm-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: flex-end;\n}\n.modal-overlay[_ngcontent-%COMP%]   .confirm-modal-card[_ngcontent-%COMP%]   .confirm-actions[_ngcontent-%COMP%]   .btn-cancel[_ngcontent-%COMP%] {\n  color: #94a3b8 !important;\n  border: 1px solid #1e4535;\n}\n.modal-overlay[_ngcontent-%COMP%]   .confirm-modal-card[_ngcontent-%COMP%]   .confirm-actions[_ngcontent-%COMP%]   .btn-confirm-danger[_ngcontent-%COMP%] {\n  background-color: #ef4444 !important;\n  color: #ffffff !important;\n  font-weight: 600;\n}\n.modal-overlay[_ngcontent-%COMP%]   .confirm-modal-card[_ngcontent-%COMP%]   .confirm-actions[_ngcontent-%COMP%]   .btn-confirm-danger[_ngcontent-%COMP%]:hover {\n  background-color: #dc2626 !important;\n}\n/*# sourceMappingURL=acompanhamento-contestacao.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AcompanhamentoContestacaoComponent, [{
    type: Component,
    args: [{ selector: "app-acompanhamento-contestacao", standalone: true, imports: [
      CommonModule,
      MatTableModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatTooltipModule,
      VisualizarContestacaoModalComponent
    ], template: `<div class="acompanhamento-container">\r
  <div class="header-section">\r
    <h2>Acompanhamento de Contesta\xE7\xF5es</h2>\r
    <p>Gerencie e acompanhe o status das contesta\xE7\xF5es de propriedades e glebas.</p>\r
  </div>\r
\r
  <!-- Tabela de Contesta\xE7\xF5es -->\r
  <div class="table-card">\r
    <table mat-table [dataSource]="listaContestacoes" class="mat-elevation-z0">\r
\r
      <!-- ID -->\r
      <ng-container matColumnDef="id">\r
        <th mat-header-cell *matHeaderCellDef> ID </th>\r
        <td mat-cell *matCellDef="let element"> #{{ element.id_contestacao }} </td>\r
      </ng-container>\r
\r
      <!-- Coluna: Tipo (Propriedade ou Gleba) -->\r
      <ng-container matColumnDef="tipo">\r
        <th mat-header-cell *matHeaderCellDef> Tipo </th>\r
        <td mat-cell *matCellDef="let element">\r
          @if (element.id_propriedade) {\r
            <span class="badge badge-propriedade">Propriedade</span>\r
          } @else if (element.id_gleba) {\r
            <span class="badge badge-gleba">Gleba</span>\r
          }\r
        </td>\r
      </ng-container>\r
\r
      <!-- Alvo / Nome -->\r
      <ng-container matColumnDef="alvo">\r
        <th mat-header-cell *matHeaderCellDef> Nome / Alvo </th>\r
        <td mat-cell *matCellDef="let element"> {{ element.nome_alvo }} </td>\r
      </ng-container>\r
\r
      <!-- CAR -->\r
      <ng-container matColumnDef="car">\r
        <th mat-header-cell *matHeaderCellDef> C\xF3digo CAR </th>\r
        <td mat-cell *matCellDef="let element"> {{ element.codigo_car || 'N/A' }} </td>\r
      </ng-container>\r
\r
      <!-- Data -->\r
      <ng-container matColumnDef="data">\r
        <th mat-header-cell *matHeaderCellDef> Data Cadastro </th>\r
        <td mat-cell *matCellDef="let element"> {{ element.data_criacao | date:'dd/MM/yyyy HH:mm' }} </td>\r
      </ng-container>\r
\r
      <!-- Status -->\r
      <ng-container matColumnDef="status">\r
        <th mat-header-cell *matHeaderCellDef> Status </th>\r
        <td mat-cell *matCellDef="let element">\r
          <span [ngClass]="'status-tag ' + element.status_contestacao.toLowerCase()">\r
            {{ element.status_contestacao }}\r
          </span>\r
        </td>\r
      </ng-container>\r
\r
      <!-- A\xE7\xF5es -->\r
      <ng-container matColumnDef="acoes">\r
        <th mat-header-cell *matHeaderCellDef class="text-center"> A\xE7\xF5es </th>\r
        <td mat-cell *matCellDef="let element" class="text-center">\r
          <div class="actions-wrapper">\r
            <!-- 1. Detalhar / Visualizar (Sempre Dispon\xEDvel) -->\r
            <button mat-icon-button color="primary" matTooltip="Visualizar Detalhes" (click)="onVisualizar(element.id_contestacao)">\r
              <mat-icon>visibility</mat-icon>\r
            </button>\r
\r
            <!-- 2. Cancelar (Apenas se status == PENDENTE) -->\r
            @if (element.permite_cancelar) {\r
              <button mat-icon-button color="warn" matTooltip="Cancelar Contesta\xE7\xE3o" (click)="onCancelar(element)">\r
                <mat-icon>cancel</mat-icon>\r
              </button>\r
            }\r
\r
            <!-- 3. Relat\xF3rio (Apenas se CONCLUIDO e com Parecer) -->\r
            @if (element.permite_relatorio) {\r
              <button mat-icon-button class="btn-relatorio" matTooltip="Baixar Relat\xF3rio PDF" (click)="onGerarRelatorio(element.id_contestacao)">\r
                <mat-icon>picture_as_pdf</mat-icon>\r
              </button>\r
            }\r
          </div>\r
        </td>\r
      </ng-container>\r
\r
      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>\r
      <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>\r
    </table>\r
\r
    @if (!carregando && listaContestacoes.length === 0) {\r
      <div class="empty-state">\r
        <mat-icon>assignment_late</mat-icon>\r
        <p>Nenhuma contesta\xE7\xE3o encontrada.</p>\r
      </div>\r
    }\r
  </div>\r
</div>\r
\r
<!-- Modal de Detalhes -->\r
@if (modalDetalhesAberto && contestacaoSelecionada) {\r
  <app-visualizar-contestacao-modal\r
    [contestacao]="contestacaoSelecionada"\r
    (fechar)="fecharModalDetalhes()">\r
  </app-visualizar-contestacao-modal>\r
}\r
\r
@if (modalCancelarAberto && contestacaoParaCancelar) {\r
  <div class="modal-overlay" (click)="fecharModalCancelar()">\r
    <div class="confirm-modal-card" (click)="$event.stopPropagation()">\r
      <div class="modal-icon warning">\r
        <mat-icon>warning_amber</mat-icon>\r
      </div>\r
\r
      <h3>Confirmar Cancelamento</h3>\r
      <p>\r
        Deseja realmente cancelar a contesta\xE7\xE3o\r
        <strong>#{{ contestacaoParaCancelar.id_contestacao }}</strong>?\r
        Esta a\xE7\xE3o n\xE3o poder\xE1 ser desfeita.\r
      </p>\r
\r
      <div class="confirm-actions">\r
        <button mat-button class="btn-cancel" (click)="fecharModalCancelar()">\r
          Voltar\r
        </button>\r
        <button mat-flat-button class="btn-confirm-danger" (click)="confirmarCancelamento()">\r
          Sim, Cancelar\r
        </button>\r
      </div>\r
    </div>\r
  </div>\r
}\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/contestacoes/components/acompanhamento-contestacao.component/acompanhamento-contestacao.component.scss */\n.acompanhamento-container {\n  padding: 24px;\n  background-color: #0b1913;\n  min-height: calc(100vh - 60px);\n  color: #e2e8f0;\n}\n.acompanhamento-container .header-section {\n  margin-bottom: 24px;\n}\n.acompanhamento-container .header-section h2 {\n  color: #ffffff;\n  font-size: 1.5rem;\n  margin: 0 0 6px 0;\n}\n.acompanhamento-container .header-section p {\n  color: #94a3b8;\n  font-size: 0.9rem;\n  margin: 0;\n}\n.acompanhamento-container .table-card {\n  background: #0f231b;\n  border: 1px solid #1e4535;\n  border-radius: 12px;\n  overflow: hidden;\n}\n.acompanhamento-container .table-card table {\n  width: 100%;\n  background: transparent;\n}\n.acompanhamento-container .table-card table th {\n  background-color: #142e23;\n  color: #a7f3d0;\n  font-weight: 600;\n  font-size: 0.85rem;\n  border-bottom: 1px solid #1e4535;\n}\n.acompanhamento-container .table-card table td {\n  color: #cbd5e1;\n  border-bottom: 1px solid #1e4535;\n  font-size: 0.88rem;\n}\n.acompanhamento-container .table-card table tr:hover {\n  background-color: #142e23;\n}\n.acompanhamento-container .table-card .badge {\n  padding: 4px 10px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  text-transform: uppercase;\n}\n.acompanhamento-container .table-card .badge-propriedade {\n  background-color: rgba(59, 130, 246, 0.2);\n  color: #60a5fa;\n  border: 1px solid #3b82f6;\n}\n.acompanhamento-container .table-card .badge-gleba {\n  background-color: rgba(168, 85, 247, 0.2);\n  color: #c084fc;\n  border: 1px solid #a855f7;\n}\n.acompanhamento-container .table-card .status-tag {\n  padding: 4px 8px;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.acompanhamento-container .table-card .status-tag.pendente {\n  background-color: rgba(234, 179, 8, 0.2);\n  color: #fde047;\n}\n.acompanhamento-container .table-card .status-tag.concluido,\n.acompanhamento-container .table-card .status-tag.deferido {\n  background-color: rgba(74, 222, 128, 0.2);\n  color: #4ade80;\n}\n.acompanhamento-container .table-card .status-tag.indeferido,\n.acompanhamento-container .table-card .status-tag.cancelado {\n  background-color: rgba(248, 113, 113, 0.2);\n  color: #f87171;\n}\n.acompanhamento-container .table-card .actions-wrapper {\n  display: flex;\n  justify-content: center;\n  gap: 4px;\n}\n.acompanhamento-container .table-card .actions-wrapper .btn-relatorio {\n  color: #ef4444;\n}\n.acompanhamento-container .table-card .empty-state {\n  padding: 40px;\n  text-align: center;\n  color: #64748b;\n}\n.acompanhamento-container .table-card .empty-state mat-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n}\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background-color: rgba(0, 0, 0, 0.75);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 9999;\n  padding: 16px;\n}\n.modal-overlay .confirm-modal-card {\n  background: #0f231b;\n  border: 1px solid #1e4535;\n  border-radius: 12px;\n  padding: 24px;\n  max-width: 400px;\n  width: 100%;\n  text-align: center;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);\n}\n.modal-overlay .confirm-modal-card .modal-icon.warning {\n  width: 48px;\n  height: 48px;\n  margin: 0 auto 12px auto;\n  border-radius: 50%;\n  background-color: rgba(234, 179, 8, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal-overlay .confirm-modal-card .modal-icon.warning mat-icon {\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n  color: #fde047;\n}\n.modal-overlay .confirm-modal-card h3 {\n  margin: 0 0 8px 0;\n  color: #ffffff;\n  font-size: 1.15rem;\n}\n.modal-overlay .confirm-modal-card p {\n  margin: 0 0 20px 0;\n  color: #cbd5e1;\n  font-size: 0.88rem;\n  line-height: 1.4;\n}\n.modal-overlay .confirm-modal-card p strong {\n  color: #ffffff;\n}\n.modal-overlay .confirm-modal-card .confirm-actions {\n  display: flex;\n  gap: 12px;\n  justify-content: flex-end;\n}\n.modal-overlay .confirm-modal-card .confirm-actions .btn-cancel {\n  color: #94a3b8 !important;\n  border: 1px solid #1e4535;\n}\n.modal-overlay .confirm-modal-card .confirm-actions .btn-confirm-danger {\n  background-color: #ef4444 !important;\n  color: #ffffff !important;\n  font-weight: 600;\n}\n.modal-overlay .confirm-modal-card .confirm-actions .btn-confirm-danger:hover {\n  background-color: #dc2626 !important;\n}\n/*# sourceMappingURL=acompanhamento-contestacao.component.css.map */\n'] }]
  }], () => [{ type: ContestacaoService }, { type: LoadingService }, { type: ChangeDetectorRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AcompanhamentoContestacaoComponent, { className: "AcompanhamentoContestacaoComponent", filePath: "src/app/pages/contestacoes/components/acompanhamento-contestacao.component/acompanhamento-contestacao.component.ts", lineNumber: 32 });
})();
export {
  AcompanhamentoContestacaoComponent
};
//# sourceMappingURL=chunk-QE53BE7N.mjs.map
