import './polyfills.server.mjs';
import {
  GlebaDetalheComponent
} from "./chunk-JVRPFPHM.mjs";
import {
  MatDatepickerModule
} from "./chunk-53SKWWLA.mjs";
import "./chunk-UXGCHMYK.mjs";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-OHQ6EHJQ.mjs";
import "./chunk-OLWPGBWJ.mjs";
import {
  MatOption
} from "./chunk-B2N4AQWW.mjs";
import {
  MatFormFieldModule
} from "./chunk-DL6DCQMU.mjs";
import "./chunk-X5G3MUTL.mjs";
import "./chunk-KGMYWGD2.mjs";
import "./chunk-GRO5AIKX.mjs";
import "./chunk-ULUOUH5H.mjs";
import {
  MatFormField
} from "./chunk-2RMEWGMP.mjs";
import {
  takeUntilDestroyed
} from "./chunk-JHIDLEU5.mjs";
import "./chunk-JYTLS4M3.mjs";
import "./chunk-SKUKPQEI.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-AKAQXEPG.mjs";
import {
  GlebaService
} from "./chunk-L6HUYMMI.mjs";
import {
  Router
} from "./chunk-XAMIG3WM.mjs";
import "./chunk-GYQIIFLQ.mjs";
import {
  ReactiveFormsModule
} from "./chunk-TCLG53A5.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-ASAWKJB6.mjs";
import {
  MatButtonModule
} from "./chunk-EI4IHVXM.mjs";
import "./chunk-2DLQOQ5H.mjs";
import {
  PessoaService
} from "./chunk-JHUNV5Z3.mjs";
import "./chunk-AF4QVAWH.mjs";
import {
  CommonModule,
  DecimalPipe,
  NgClass
} from "./chunk-OF4M3TVI.mjs";
import {
  Component,
  DestroyRef,
  ViewEncapsulation,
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
  ɵɵtextInterpolate3
} from "./chunk-D6EDYFVF.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/contestacoes/produtor/contestacaoes-produtor/contestacao-produtor.ts
var _c0 = (a0, a1, a2) => ({ "chip-conforme": a0, "chip-analise": a1, "chip-alerta": a2 });
var _c1 = (a0) => ({ "active": a0 });
var _forTrack0 = ($index, $item) => $item.idGleba;
function ContestacaoProdutorComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "mat-spinner", 4);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Consultando livros de registros imut\xE1veis e PostGIS...");
    \u0275\u0275elementEnd()();
  }
}
function ContestacaoProdutorComponent_Conditional_2_For_30_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function ContestacaoProdutorComponent_Conditional_2_For_30_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const gleba_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.criarContestacao(gleba_r5.idGleba));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "add_circle_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "button", 29);
    \u0275\u0275listener("click", function ContestacaoProdutorComponent_Conditional_2_For_30_Conditional_19_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const gleba_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelarContestacao(gleba_r5.idGleba));
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "block");
    \u0275\u0275elementEnd()();
  }
}
function ContestacaoProdutorComponent_Conditional_2_For_30_Template(rf, ctx) {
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
    \u0275\u0275elementStart(17, "td")(18, "div", 26);
    \u0275\u0275conditionalCreate(19, ContestacaoProdutorComponent_Conditional_2_For_30_Conditional_19_Template, 6, 0);
    \u0275\u0275elementStart(20, "button", 27);
    \u0275\u0275listener("click", function ContestacaoProdutorComponent_Conditional_2_For_30_Template_button_click_20_listener() {
      const gleba_r5 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.visualizarGleba(gleba_r5.idGleba));
    });
    \u0275\u0275elementStart(21, "mat-icon");
    \u0275\u0275text(22, "visibility");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const gleba_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(gleba_r5.codigo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(gleba_r5.nomeGleba);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(gleba_r5.municipio);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(gleba_r5.culturaDeclarada);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind3(11, 9, gleba_r5.areaHa, "1.2-2", "pt-BR"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(13, _c0, gleba_r5.status === "Conforme", gleba_r5.status === "Em analise" || gleba_r5.status === "Alerta", gleba_r5.status === "Alerta"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", gleba_r5.status, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(gleba_r5.ultimaAtualizacao);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(gleba_r5.status !== "Conforme" ? 19 : -1);
  }
}
function ContestacaoProdutorComponent_Conditional_2_ForEmpty_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 30);
    \u0275\u0275text(2, " Nenhuma gleba encontrada para o produtor logado. ");
    \u0275\u0275elementEnd()();
  }
}
function ContestacaoProdutorComponent_Conditional_2_For_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opcao_r6 = ctx.$implicit;
    \u0275\u0275property("value", opcao_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opcao_r6);
  }
}
function ContestacaoProdutorComponent_Conditional_2_For_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function ContestacaoProdutorComponent_Conditional_2_For_47_Template_button_click_0_listener() {
      const n_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.alterarPagina(n_r8));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(2, _c1, ctx_r1.paginaAtual() === n_r8));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", n_r8, " ");
  }
}
function ContestacaoProdutorComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 5)(2, "h3");
    \u0275\u0275text(3, "Gerenciamento de Contesta\xE7\xF5es de Glebas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 6)(5, "input", 7);
    \u0275\u0275listener("input", function ContestacaoProdutorComponent_Conditional_2_Template_input_input_5_listener($event) {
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
    \u0275\u0275repeaterCreate(29, ContestacaoProdutorComponent_Conditional_2_For_30_Template, 23, 17, "tr", null, _forTrack0, false, ContestacaoProdutorComponent_Conditional_2_ForEmpty_31_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 12)(33, "span", 13);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 14)(36, "span", 15);
    \u0275\u0275text(37, "Exibir:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "mat-form-field", 16)(39, "mat-select", 17);
    \u0275\u0275listener("selectionChange", function ContestacaoProdutorComponent_Conditional_2_Template_mat_select_selectionChange_39_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.alterarItensPorPagina($event));
    });
    \u0275\u0275repeaterCreate(40, ContestacaoProdutorComponent_Conditional_2_For_41_Template, 2, 2, "mat-option", 18, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(42, "div", 19)(43, "button", 20);
    \u0275\u0275listener("click", function ContestacaoProdutorComponent_Conditional_2_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.alterarPagina(ctx_r1.paginaAtual() - 1));
    });
    \u0275\u0275elementStart(44, "mat-icon");
    \u0275\u0275text(45, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(46, ContestacaoProdutorComponent_Conditional_2_For_47_Template, 2, 4, "button", 21, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(48, "button", 20);
    \u0275\u0275listener("click", function ContestacaoProdutorComponent_Conditional_2_Template_button_click_48_listener() {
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
function ContestacaoProdutorComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-gleba-detalhe", 3);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("gleba", ctx_r1.glebaSelecionada());
  }
}
var ContestacaoProdutorComponent = class _ContestacaoProdutorComponent {
  produtorService = inject(GlebaService);
  pessoaService = inject(PessoaService);
  destroyRef = inject(DestroyRef);
  router = inject(Router);
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  dadosPainel = signal(null, ...ngDevMode ? [{ debugName: "dadosPainel" }] : []);
  produtorLogado = computed(() => this.pessoaService.produtorAtual(), ...ngDevMode ? [{ debugName: "produtorLogado" }] : []);
  glebaSelecionada = signal(null, ...ngDevMode ? [{ debugName: "glebaSelecionada" }] : []);
  termoBusca = signal("", ...ngDevMode ? [{ debugName: "termoBusca" }] : []);
  paginaAtual = signal(1, ...ngDevMode ? [{ debugName: "paginaAtual" }] : []);
  itensPorPagina = signal(5, ...ngDevMode ? [{ debugName: "itensPorPagina" }] : []);
  opcoesItensPorPagina = [5, 10, 20, 50];
  glebasFiltradas = computed(() => {
    const painel = this.dadosPainel();
    if (!painel)
      return [];
    const busca = this.termoBusca().toLowerCase().trim();
    if (!busca)
      return painel.glebas;
    return painel.glebas.filter((g) => g.codigo.toLowerCase().includes(busca) || g.nomeGleba.toLowerCase().includes(busca) || g.municipio.toLowerCase().includes(busca) || g.culturaDeclarada.toLowerCase().includes(busca));
  }, ...ngDevMode ? [{ debugName: "glebasFiltradas" }] : []);
  glebasPaginadas = computed(() => {
    const filtradas = this.glebasFiltradas();
    const tamanhoPagina = this.itensPorPagina();
    const indiceInicio = (this.paginaAtual() - 1) * tamanhoPagina;
    return filtradas.slice(indiceInicio, indiceInicio + tamanhoPagina);
  }, ...ngDevMode ? [{ debugName: "glebasPaginadas" }] : []);
  totalPaginas = computed(() => {
    return Math.ceil(this.glebasFiltradas().length / this.itensPorPagina()) || 1;
  }, ...ngDevMode ? [{ debugName: "totalPaginas" }] : []);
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
        console.error("Erro ao buscar painel de glebas:", err);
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
  criarContestacao(idGleba) {
    this.router.navigateByUrl(`/cadastrar-contestacao/${idGleba}`);
  }
  cancelarContestacao(idGleba) {
    console.log(`Solicitar cancelamento da contesta\xE7\xE3o da gleba: ${idGleba}`);
  }
  Math = Math;
  static \u0275fac = function ContestacaoProdutorComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ContestacaoProdutorComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ContestacaoProdutorComponent, selectors: [["app-contestacao-produtor"]], decls: 4, vars: 3, consts: [[1, "consulta-glebas-main-container"], [1, "vmg-loading-overlay-box"], [1, "vmg-table-card-wrapper"], [3, "gleba"], ["diameter", "40"], [1, "table-header-title-row"], [1, "table-search-input-box"], ["type", "text", "placeholder", "Buscar gleba, munic\xEDpio ou status...", 3, "input", "value"], [1, "search-icon"], [1, "vmg-responsive-table-container"], [1, "vmg-native-table"], [1, "text-center"], [1, "table-pagination-footer-bar"], [1, "pagination-counter-text"], [1, "pagination-sizer-flex-row", 2, "display", "flex", "align-items", "center", "gap", "8px"], [2, "font-size", "0.825rem", "color", "#64748b"], ["appearance", "outline", 2, "width", "80px", "margin-bottom", "-1.25rem"], [3, "selectionChange", "value"], [3, "value"], [1, "pagination-nav-selectors"], [1, "btn-page-nav", 3, "click", "disabled"], [1, "btn-page-number", 3, "ngClass"], [1, "font-semibold", "text-slate-700"], [1, "font-medium", "text-slate-600"], [1, "status-badge-chip", 3, "ngClass"], [1, "text-sm", "text-slate-500"], [1, "actions-buttons-flex-row"], ["title", "Visualizar", 1, "btn-action-icon", "view", 3, "click"], ["title", "Criar Contesta\xE7\xE3o", 1, "btn-action-icon", "edit", 3, "click"], ["title", "Cancelar Contesta\xE7\xE3o", 1, "btn-action-icon", "cancel", 3, "click"], ["colspan", "8", 1, "text-center", "text-slate-400", 2, "padding", "3rem 0"], [1, "btn-page-number", 3, "click", "ngClass"]], template: function ContestacaoProdutorComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, ContestacaoProdutorComponent_Conditional_1_Template, 4, 0, "div", 1);
      \u0275\u0275conditionalCreate(2, ContestacaoProdutorComponent_Conditional_2_Template, 51, 8, "div", 2);
      \u0275\u0275conditionalCreate(3, ContestacaoProdutorComponent_Conditional_3_Template, 1, 1, "app-gleba-detalhe", 3);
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
  ], styles: ['@charset "UTF-8";\n\n/* src/app/pages/contestacoes/produtor/contestacaoes-produtor/contestacao-produtor.scss */\n:host {\n  display: block;\n  background-color: #122119;\n  min-height: 100vh;\n}\n.consulta-glebas-main-container {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  padding: 1.5rem;\n  background-color: #122119;\n  box-sizing: border-box;\n}\n.consulta-glebas-main-container .vmg-loading-overlay-box {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  background: rgba(255, 255, 255, 0.9);\n  border-radius: 12px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);\n  gap: 1rem;\n  z-index: 10;\n}\n.consulta-glebas-main-container .vmg-loading-overlay-box p {\n  font-size: 0.95rem;\n  color: #1b3b2b;\n  font-weight: 600;\n  margin: 0;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper {\n  background: #eef5f1;\n  border-radius: 12px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n  border: 1px solid #c8dcd1;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  padding: 1.25rem 1.5rem;\n  border-bottom: 1px solid #d2e3d9;\n  gap: 1rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row h3 {\n  font-size: 1.125rem;\n  font-weight: 700;\n  color: #1b3b2b;\n  margin: 0;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box {\n  position: relative;\n  display: flex;\n  align-items: center;\n  max-width: 320px;\n  width: 100%;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box input {\n  width: 100%;\n  padding: 0.625rem 0.875rem 0.625rem 2.5rem;\n  font-size: 0.875rem;\n  color: #1b3b2b;\n  background-color: #ffffff;\n  border: 1px solid #b4ccc0;\n  border-radius: 8px;\n  outline: none;\n  transition: all 0.2s ease;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box input::placeholder {\n  color: #718096;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box input:focus {\n  background-color: #ffffff;\n  border-color: #1b3b2b;\n  box-shadow: 0 0 0 3px rgba(27, 59, 43, 0.15);\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box .search-icon {\n  position: absolute;\n  left: 0.75rem;\n  color: #4a5568;\n  font-size: 1.25rem;\n  width: 1.25rem;\n  height: 1.25rem;\n  pointer-events: none;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container {\n  width: 100%;\n  overflow-x: auto;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.875rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table thead {\n  background-color: #dcece3;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table thead tr th {\n  padding: 0.875rem 1.25rem;\n  font-weight: 700;\n  color: #163324 !important;\n  text-transform: uppercase;\n  font-size: 0.75rem;\n  letter-spacing: 0.05em;\n  border-bottom: 2px solid #b4ccc0;\n  white-space: nowrap;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table thead tr th.text-center {\n  text-align: center;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr {\n  border-bottom: 1px solid #e1ede6;\n  transition: background-color 0.15s ease;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr:hover {\n  background-color: #e4efe9;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td {\n  padding: 1rem 1.25rem;\n  color: #22382c !important;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td.font-semibold {\n  font-weight: 700;\n  color: #10241a !important;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td.text-center {\n  text-align: center;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .status-badge-chip {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.25rem 0.75rem;\n  border-radius: 9999px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  line-height: 1.2;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .status-badge-chip.chip-conforme {\n  background-color: #dcfce7;\n  color: #166534;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .status-badge-chip.chip-analise {\n  background-color: #fef9c3;\n  color: #854d0e;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .status-badge-chip.chip-alerta {\n  background-color: #fee2e2;\n  color: #991b1b;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 6px;\n  border: 1px solid #b4ccc0;\n  background: #ffffff;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon mat-icon {\n  font-size: 1.125rem;\n  width: 1.125rem;\n  height: 1.125rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon.view {\n  color: #0284c7;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon.view:hover {\n  background-color: #e0f2fe;\n  border-color: #0284c7;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon.edit {\n  color: #16a34a;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon.edit:hover {\n  background-color: #dcfce7;\n  border-color: #16a34a;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon.cancel {\n  color: #dc2626;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon.cancel:hover {\n  background-color: #fee2e2;\n  border-color: #dc2626;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  padding: 1rem 1.5rem;\n  border-top: 1px solid #d2e3d9;\n  background-color: #e8f1ec;\n  gap: 1rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-counter-text {\n  font-size: 0.875rem;\n  color: #3b5245;\n  font-weight: 500;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors {\n  display: flex;\n  align-items: center;\n  gap: 0.375rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav,\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 32px;\n  height: 32px;\n  padding: 0 0.5rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #1b3b2b;\n  background-color: #ffffff;\n  border: 1px solid #b4ccc0;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav:hover:not(:disabled),\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number:hover:not(:disabled) {\n  background-color: #dcece3;\n  border-color: #1b3b2b;\n  color: #1b3b2b;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav:disabled,\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav.active,\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number.active {\n  background-color: #1b3b2b;\n  border-color: #1b3b2b;\n  color: #ffffff;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav mat-icon,\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number mat-icon {\n  font-size: 1.125rem;\n  width: 1.125rem;\n  height: 1.125rem;\n}\n.submit-btn {\n  width: 100%;\n  background-color: #1e3a2f !important;\n  color: #ffffff !important;\n  font-weight: 600;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid rgba(74, 222, 128, 0.3);\n  transition: all 0.3s ease;\n  margin-top: 16px;\n}\n.submit-btn:hover {\n  background-color: #274d3e !important;\n  border-color: #4ade80;\n  box-shadow: 0 4px 12px rgba(46, 125, 50, 0.3);\n}\n.submit-btn:disabled {\n  background-color: #162c22 !important;\n  color: #6b7280 !important;\n  border-color: transparent;\n}\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.7);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 9999;\n}\n.modal-content-card {\n  background: #0b1f15;\n  border: 1px solid rgba(46, 125, 50, 0.5);\n  padding: 24px;\n  border-radius: 12px;\n  width: 100%;\n  max-width: 400px;\n  text-align: center;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);\n  color: #e2e8f0;\n}\n.modal-content-card mat-icon {\n  font-size: 48px;\n  height: 48px;\n  width: 48px;\n  margin-bottom: 12px;\n}\n.modal-content-card mat-icon.success-icon {\n  color: #4ade80;\n}\n.modal-content-card mat-icon.error-icon {\n  color: #ef4444;\n}\n.modal-content-card h3 {\n  margin: 0 0 12px 0;\n  color: #ffffff;\n  font-size: 1.25rem;\n}\n.modal-content-card p {\n  font-size: 0.9rem;\n  color: #94a3b8;\n  margin-bottom: 20px;\n  line-height: 1.4;\n}\n.modal-content-card .modal-actions {\n  display: flex;\n  justify-content: center;\n  gap: 12px;\n}\n/*# sourceMappingURL=contestacao-produtor.css.map */\n'], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ContestacaoProdutorComponent, [{
    type: Component,
    args: [{ selector: "app-contestacao-produtor", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatFormFieldModule,
      MatSelectModule,
      MatDatepickerModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      GlebaDetalheComponent
    ], encapsulation: ViewEncapsulation.None, template: `<div class="consulta-glebas-main-container">\r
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
    <!-- SE\xC7\xC3O INFERIOR: TABELA DE RESULTADOS GERENCIAIS -->\r
    <div class="vmg-table-card-wrapper">\r
      <div class="table-header-title-row">\r
        <h3>Gerenciamento de Contesta\xE7\xF5es de Glebas</h3>\r
\r
        <!-- VINCULA\xC7\xC3O DA FUN\xC7\xC3O DE PESQUISA POR INPUT -->\r
        <div class="table-search-input-box">\r
          <input type="text"\r
                 [value]="termoBusca()"\r
                 (input)="atualizarTermoBusca($event)"\r
                 placeholder="Buscar gleba, munic\xEDpio ou status...">\r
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
                    <!-- Bot\xF5es de Criar e Cancelar: Vis\xEDveis APENAS se status DIFERENTE de Conforme -->\r
                    @if (gleba.status !== 'Conforme') {\r
                      <button class="btn-action-icon edit" title="Criar Contesta\xE7\xE3o" (click)="criarContestacao(gleba.idGleba)">\r
                        <mat-icon>add_circle_outline</mat-icon>\r
                      </button>\r
                      <button class="btn-action-icon cancel" title="Cancelar Contesta\xE7\xE3o" (click)="cancelarContestacao(gleba.idGleba)">\r
                        <mat-icon>block</mat-icon>\r
                      </button>\r
                    }\r
                    <!-- Bot\xE3o Visualizar: Dispon\xEDvel para todos -->\r
                    <button class="btn-action-icon view" title="Visualizar" (click)="visualizarGleba(gleba.idGleba)">\r
                      <mat-icon>visibility</mat-icon>\r
                    </button>\r
                  </div>\r
                </td>\r
              </tr>\r
            } @empty {\r
              <tr>\r
                <td colspan="8" class="text-center text-slate-400" style="padding: 3rem 0;">\r
                  Nenhuma gleba encontrada para o produtor logado.\r
                </td>\r
              </tr>\r
            }\r
          </tbody>\r
        </table>\r
      </div>\r
\r
      <!-- RODAP\xC9 DA TABELA -->\r
      <div class="table-pagination-footer-bar">\r
        <span class="pagination-counter-text">\r
          Mostrando de {{ ((paginaAtual() - 1) * itensPorPagina()) + 1 }} a\r
          {{ Math.min(paginaAtual() * itensPorPagina(), glebasFiltradas().length) }}\r
          de {{ glebasFiltradas().length }} glebas\r
        </span>\r
\r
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
          <button class="btn-page-nav"\r
                  [disabled]="paginaAtual() === 1"\r
                  (click)="alterarPagina(paginaAtual() - 1)">\r
            <mat-icon>chevron_left</mat-icon>\r
          </button>\r
\r
          @for (n of listaIndicesPaginas(); track n) {\r
            <button class="btn-page-number"\r
                    [ngClass]="{ 'active': paginaAtual() === n }"\r
                    (click)="alterarPagina(n)">\r
              {{ n }}\r
            </button>\r
          }\r
\r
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
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/contestacoes/produtor/contestacaoes-produtor/contestacao-produtor.scss */\n:host {\n  display: block;\n  background-color: #122119;\n  min-height: 100vh;\n}\n.consulta-glebas-main-container {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  padding: 1.5rem;\n  background-color: #122119;\n  box-sizing: border-box;\n}\n.consulta-glebas-main-container .vmg-loading-overlay-box {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  background: rgba(255, 255, 255, 0.9);\n  border-radius: 12px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);\n  gap: 1rem;\n  z-index: 10;\n}\n.consulta-glebas-main-container .vmg-loading-overlay-box p {\n  font-size: 0.95rem;\n  color: #1b3b2b;\n  font-weight: 600;\n  margin: 0;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper {\n  background: #eef5f1;\n  border-radius: 12px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n  border: 1px solid #c8dcd1;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  padding: 1.25rem 1.5rem;\n  border-bottom: 1px solid #d2e3d9;\n  gap: 1rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row h3 {\n  font-size: 1.125rem;\n  font-weight: 700;\n  color: #1b3b2b;\n  margin: 0;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box {\n  position: relative;\n  display: flex;\n  align-items: center;\n  max-width: 320px;\n  width: 100%;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box input {\n  width: 100%;\n  padding: 0.625rem 0.875rem 0.625rem 2.5rem;\n  font-size: 0.875rem;\n  color: #1b3b2b;\n  background-color: #ffffff;\n  border: 1px solid #b4ccc0;\n  border-radius: 8px;\n  outline: none;\n  transition: all 0.2s ease;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box input::placeholder {\n  color: #718096;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box input:focus {\n  background-color: #ffffff;\n  border-color: #1b3b2b;\n  box-shadow: 0 0 0 3px rgba(27, 59, 43, 0.15);\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-header-title-row .table-search-input-box .search-icon {\n  position: absolute;\n  left: 0.75rem;\n  color: #4a5568;\n  font-size: 1.25rem;\n  width: 1.25rem;\n  height: 1.25rem;\n  pointer-events: none;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container {\n  width: 100%;\n  overflow-x: auto;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 0.875rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table thead {\n  background-color: #dcece3;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table thead tr th {\n  padding: 0.875rem 1.25rem;\n  font-weight: 700;\n  color: #163324 !important;\n  text-transform: uppercase;\n  font-size: 0.75rem;\n  letter-spacing: 0.05em;\n  border-bottom: 2px solid #b4ccc0;\n  white-space: nowrap;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table thead tr th.text-center {\n  text-align: center;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr {\n  border-bottom: 1px solid #e1ede6;\n  transition: background-color 0.15s ease;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr:hover {\n  background-color: #e4efe9;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td {\n  padding: 1rem 1.25rem;\n  color: #22382c !important;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td.font-semibold {\n  font-weight: 700;\n  color: #10241a !important;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td.text-center {\n  text-align: center;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .status-badge-chip {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.25rem 0.75rem;\n  border-radius: 9999px;\n  font-size: 0.75rem;\n  font-weight: 700;\n  line-height: 1.2;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .status-badge-chip.chip-conforme {\n  background-color: #dcfce7;\n  color: #166534;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .status-badge-chip.chip-analise {\n  background-color: #fef9c3;\n  color: #854d0e;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .status-badge-chip.chip-alerta {\n  background-color: #fee2e2;\n  color: #991b1b;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 6px;\n  border: 1px solid #b4ccc0;\n  background: #ffffff;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon mat-icon {\n  font-size: 1.125rem;\n  width: 1.125rem;\n  height: 1.125rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon.view {\n  color: #0284c7;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon.view:hover {\n  background-color: #e0f2fe;\n  border-color: #0284c7;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon.edit {\n  color: #16a34a;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon.edit:hover {\n  background-color: #dcfce7;\n  border-color: #16a34a;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon.cancel {\n  color: #dc2626;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .vmg-responsive-table-container .vmg-native-table tbody tr td .actions-buttons-flex-row .btn-action-icon.cancel:hover {\n  background-color: #fee2e2;\n  border-color: #dc2626;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  padding: 1rem 1.5rem;\n  border-top: 1px solid #d2e3d9;\n  background-color: #e8f1ec;\n  gap: 1rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-counter-text {\n  font-size: 0.875rem;\n  color: #3b5245;\n  font-weight: 500;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors {\n  display: flex;\n  align-items: center;\n  gap: 0.375rem;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav,\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 32px;\n  height: 32px;\n  padding: 0 0.5rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #1b3b2b;\n  background-color: #ffffff;\n  border: 1px solid #b4ccc0;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav:hover:not(:disabled),\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number:hover:not(:disabled) {\n  background-color: #dcece3;\n  border-color: #1b3b2b;\n  color: #1b3b2b;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav:disabled,\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav.active,\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number.active {\n  background-color: #1b3b2b;\n  border-color: #1b3b2b;\n  color: #ffffff;\n}\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-nav mat-icon,\n.consulta-glebas-main-container .vmg-table-card-wrapper .table-pagination-footer-bar .pagination-nav-selectors .btn-page-number mat-icon {\n  font-size: 1.125rem;\n  width: 1.125rem;\n  height: 1.125rem;\n}\n.submit-btn {\n  width: 100%;\n  background-color: #1e3a2f !important;\n  color: #ffffff !important;\n  font-weight: 600;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid rgba(74, 222, 128, 0.3);\n  transition: all 0.3s ease;\n  margin-top: 16px;\n}\n.submit-btn:hover {\n  background-color: #274d3e !important;\n  border-color: #4ade80;\n  box-shadow: 0 4px 12px rgba(46, 125, 50, 0.3);\n}\n.submit-btn:disabled {\n  background-color: #162c22 !important;\n  color: #6b7280 !important;\n  border-color: transparent;\n}\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.7);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 9999;\n}\n.modal-content-card {\n  background: #0b1f15;\n  border: 1px solid rgba(46, 125, 50, 0.5);\n  padding: 24px;\n  border-radius: 12px;\n  width: 100%;\n  max-width: 400px;\n  text-align: center;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);\n  color: #e2e8f0;\n}\n.modal-content-card mat-icon {\n  font-size: 48px;\n  height: 48px;\n  width: 48px;\n  margin-bottom: 12px;\n}\n.modal-content-card mat-icon.success-icon {\n  color: #4ade80;\n}\n.modal-content-card mat-icon.error-icon {\n  color: #ef4444;\n}\n.modal-content-card h3 {\n  margin: 0 0 12px 0;\n  color: #ffffff;\n  font-size: 1.25rem;\n}\n.modal-content-card p {\n  font-size: 0.9rem;\n  color: #94a3b8;\n  margin-bottom: 20px;\n  line-height: 1.4;\n}\n.modal-content-card .modal-actions {\n  display: flex;\n  justify-content: center;\n  gap: 12px;\n}\n/*# sourceMappingURL=contestacao-produtor.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ContestacaoProdutorComponent, { className: "ContestacaoProdutorComponent", filePath: "src/app/pages/contestacoes/produtor/contestacaoes-produtor/contestacao-produtor.ts", lineNumber: 38 });
})();
export {
  ContestacaoProdutorComponent
};
//# sourceMappingURL=chunk-KFT4CP4P.mjs.map
