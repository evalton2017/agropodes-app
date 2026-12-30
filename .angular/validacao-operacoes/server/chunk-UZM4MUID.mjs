import './polyfills.server.mjs';
import {
  ContestacaoMapaComponent
} from "./chunk-4L5U3QAT.mjs";
import {
  ContestacaoService
} from "./chunk-SCBVPY54.mjs";
import {
  LoadingService
} from "./chunk-U65FNHWJ.mjs";
import {
  ActivatedRoute,
  Router
} from "./chunk-MCXCNFK5.mjs";
import "./chunk-GYQIIFLQ.mjs";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-RR6GWJ4R.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-EL4POW7A.mjs";
import {
  MatButton,
  MatButtonModule
} from "./chunk-ELVNU3AU.mjs";
import "./chunk-GJ5EGX2Z.mjs";
import {
  PessoaService
} from "./chunk-FA2XUU27.mjs";
import "./chunk-AF4QVAWH.mjs";
import {
  CommonModule
} from "./chunk-UNMJMLMA.mjs";
import {
  ChangeDetectorRef,
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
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
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-W6DPN5J2.mjs";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// src/app/pages/contestacoes/components/cadastro-contestacao-propriedade/cadastro-contestacao-propriedade.component.ts
var _forTrack0 = ($index, $item) => $item.tipo_mapa739;
function CadastroContestacaoPropriedadeComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "h3");
    \u0275\u0275text(2, "Carregando detec\xE7\xF5es da propriedade...");
    \u0275\u0275elementEnd()();
  }
}
function CadastroContestacaoPropriedadeComponent_Conditional_1_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275listener("click", function CadastroContestacaoPropriedadeComponent_Conditional_1_For_16_Template_div_click_0_listener() {
      const conflito_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onToggleConflito(conflito_r3));
    });
    \u0275\u0275elementStart(1, "input", 15);
    \u0275\u0275listener("click", function CadastroContestacaoPropriedadeComponent_Conditional_1_For_16_Template_input_click_1_listener($event) {
      const conflito_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r3.onToggleConflito(conflito_r3));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 16)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const conflito_r3 = ctx.$implicit;
    \u0275\u0275classProp("selected", conflito_r3.selecionado);
    \u0275\u0275advance();
    \u0275\u0275property("checked", conflito_r3.selecionado);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(conflito_r3.tipo_mapa739);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(conflito_r3.tipo_cmn_5268);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xC1rea Sobreposta: ", conflito_r3.area_ha, " ha");
  }
}
function CadastroContestacaoPropriedadeComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 3)(2, "h3");
    \u0275\u0275text(3, "Contesta\xE7\xE3o da Propriedade");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 4)(5, "strong");
    \u0275\u0275text(6, "CAR:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7);
    \u0275\u0275element(8, "br");
    \u0275\u0275elementStart(9, "strong");
    \u0275\u0275text(10, "\xC1rea Total:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 5)(13, "h5");
    \u0275\u0275text(14, "Detec\xE7\xF5es Ambientais / Prodes");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(15, CadastroContestacaoPropriedadeComponent_Conditional_1_For_16_Template, 9, 6, "div", 6, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "form", 7);
    \u0275\u0275listener("ngSubmit", function CadastroContestacaoPropriedadeComponent_Conditional_1_Template_form_ngSubmit_17_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.salvarContestacao());
    });
    \u0275\u0275elementStart(18, "div", 8)(19, "label");
    \u0275\u0275text(20, "Motivo da Contesta\xE7\xE3o *");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "textarea", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 8)(23, "label");
    \u0275\u0275text(24, "Anexo / Documento T\xE9cnico (Opcional)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "input", 10);
    \u0275\u0275listener("change", function CadastroContestacaoPropriedadeComponent_Conditional_1_Template_input_change_25_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onArquivoSelecionado($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "button", 11);
    \u0275\u0275text(27, " Cadastrar Contesta\xE7\xE3o de Propriedade ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "div", 12)(29, "app-contestacao-mapa", 13);
    \u0275\u0275listener("poligonoDesenhado", function CadastroContestacaoPropriedadeComponent_Conditional_1_Template_app_contestacao_mapa_poligonoDesenhado_29_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onPoligonoAtualizado($event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r3.dadosPropriedade.codigo_car);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.dadosPropriedade.area_total_ha, " ha ");
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r3.dadosPropriedade.conflitos_detectados);
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r3.formContestacao);
    \u0275\u0275advance(12);
    \u0275\u0275property("geometriaGlebaWkt", ctx_r3.dadosPropriedade.geometria_propriedade_wkt)("conflitos", ctx_r3.dadosPropriedade.conflitos_detectados);
  }
}
function CadastroContestacaoPropriedadeComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 20);
    \u0275\u0275text(1, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "Contesta\xE7\xE3o Registrada!");
    \u0275\u0275elementEnd();
  }
}
function CadastroContestacaoPropriedadeComponent_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 21);
    \u0275\u0275text(1, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "Aten\xE7\xE3o");
    \u0275\u0275elementEnd();
  }
}
function CadastroContestacaoPropriedadeComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 17);
    \u0275\u0275conditionalCreate(2, CadastroContestacaoPropriedadeComponent_Conditional_2_Conditional_2_Template, 4, 0)(3, CadastroContestacaoPropriedadeComponent_Conditional_2_Conditional_3_Template, 4, 0);
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 18)(7, "button", 19);
    \u0275\u0275listener("click", function CadastroContestacaoPropriedadeComponent_Conditional_2_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.fecharModal());
    });
    \u0275\u0275text(8, " Entendido ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.modalSucesso ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.modalMensagem);
  }
}
var CadastroContestacaoPropriedadeComponent = class _CadastroContestacaoPropriedadeComponent {
  route;
  fb;
  loadingService;
  contestacaoService;
  cdr;
  router;
  idPropriedade;
  dadosPropriedade;
  carregandoDados = true;
  formContestacao;
  arquivoSelecionado;
  poligonoDesenhadoWkt = "";
  areaDemarcadaHa = 0;
  pessoaService = inject(PessoaService);
  idProdutorLogado = this.pessoaService.idProdutorLogado;
  // Modal feedback
  modalAberto = false;
  modalSucesso = false;
  modalMensagem = "";
  constructor(route, fb, loadingService, contestacaoService, cdr, router) {
    this.route = route;
    this.fb = fb;
    this.loadingService = loadingService;
    this.contestacaoService = contestacaoService;
    this.cdr = cdr;
    this.router = router;
    console.log("CHEGOU NO COMPONENTE DE CADASTRADO ");
  }
  ngOnInit() {
    const paramId = this.route.snapshot.paramMap.get("idPropriedade") || this.route.snapshot.paramMap.get("id");
    this.idPropriedade = Number(paramId);
    this.inicializarFormulario();
    if (this.idPropriedade && !isNaN(this.idPropriedade)) {
      this.carregarDeteccoesPropriedade();
    } else {
      this.carregandoDados = false;
      console.error("ID da propriedade inv\xE1lido ou n\xE3o encontrado na rota.");
    }
  }
  inicializarFormulario() {
    this.formContestacao = this.fb.group({
      descricao_motivo: ["", [Validators.required, Validators.minLength(10)]]
    });
  }
  carregarDeteccoesPropriedade() {
    this.carregandoDados = true;
    this.loadingService.show();
    this.contestacaoService.obterDetalhesConflitosPropriedade(this.idPropriedade).subscribe({
      next: (res) => {
        this.dadosPropriedade = __spreadProps(__spreadValues({}, res), {
          id_propriedade: res?.id_propriedade ?? this.idPropriedade,
          codigo_car: res?.codigo_car || "",
          nome_propriedade: res?.nome_propriedade || "Propriedade sem Nome",
          area_total_ha: res?.area_total_ha || 0,
          conflitos_detectados: (res?.conflitos_detectados || []).map((c, index) => __spreadProps(__spreadValues({}, c), {
            selecionado: index === 0
          }))
        });
        this.carregandoDados = false;
        this.loadingService.hide();
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Erro ao buscar detec\xE7\xF5es da propriedade", err);
        this.carregandoDados = false;
        this.loadingService.hide();
        this.modalSucesso = false;
        this.modalMensagem = "Erro ao carregar detec\xE7\xF5es da propriedade.";
        this.modalAberto = true;
        this.cdr.detectChanges();
      }
    });
  }
  onToggleConflito(conflito) {
    conflito.selecionado = !conflito.selecionado;
    if (this.dadosPropriedade) {
      this.dadosPropriedade = __spreadProps(__spreadValues({}, this.dadosPropriedade), {
        conflitos_detectados: [...this.dadosPropriedade.conflitos_detectados]
      });
    }
  }
  onArquivoSelecionado(event) {
    const file = event.target.files[0];
    if (file) {
      this.arquivoSelecionado = file;
    }
  }
  onPoligonoAtualizado(dados) {
    this.poligonoDesenhadoWkt = dados.wkt;
    this.areaDemarcadaHa = dados.areaHa;
  }
  salvarContestacao() {
    if (this.formContestacao.invalid || !this.poligonoDesenhadoWkt) {
      this.modalSucesso = false;
      this.modalMensagem = "Preencha a justificativa detalhadamente e desenhe o pol\xEDgono de contesta\xE7\xE3o no mapa.";
      this.modalAberto = true;
      this.cdr.detectChanges();
      return;
    }
    const conflitoSelecionado = this.dadosPropriedade?.conflitos_detectados.find((c) => c.selecionado);
    const formData = new FormData();
    formData.append("id_propriedade", this.idPropriedade.toString());
    formData.append("poligono_contestacao", this.poligonoDesenhadoWkt);
    if (conflitoSelecionado) {
      formData.append("poligono_detectado", conflitoSelecionado.geometria_wkt);
      formData.append("tamanho_area_detectada_ha", conflitoSelecionado.area_ha.toString());
    }
    formData.append("tamanho_area_demarcada_ha", this.areaDemarcadaHa.toString());
    formData.append("descricao_motivo", this.formContestacao.get("descricao_motivo")?.value);
    formData.append("analise_automatica_json", JSON.stringify(this.dadosPropriedade));
    if (this.arquivoSelecionado) {
      formData.append("documento", this.arquivoSelecionado, this.arquivoSelecionado.name);
    }
    this.contestacaoService.cadastrarContestacaoPropriedade(formData).subscribe({
      next: () => {
        this.modalSucesso = true;
        this.modalMensagem = "Sua contesta\xE7\xE3o de propriedade foi registrada com sucesso! Voc\xEA pode acompanhar o andamento desta solicita\xE7\xE3o na aba de An\xE1lises.";
        this.modalAberto = true;
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Erro ao cadastrar contesta\xE7\xE3o da propriedade", err);
        this.modalSucesso = false;
        const detalheErro = err.error?.detail || err.message || "Erro desconhecido no servidor";
        this.modalMensagem = `Erro ao registrar contesta\xE7\xE3o: ${detalheErro}`;
        this.modalAberto = true;
        this.cdr.detectChanges();
      }
    });
  }
  fecharModal() {
    const foiSucesso = this.modalSucesso;
    this.modalAberto = false;
    this.cdr.detectChanges();
    if (foiSucesso) {
      this.router.navigateByUrl("/acompanhamento-contestacao");
    }
  }
  static \u0275fac = function CadastroContestacaoPropriedadeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CadastroContestacaoPropriedadeComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(LoadingService), \u0275\u0275directiveInject(ContestacaoService), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CadastroContestacaoPropriedadeComponent, selectors: [["app-cadastro-contestacao-propriedade"]], decls: 3, vars: 2, consts: [[2, "padding", "40px", "color", "#4ade80", "text-align", "center"], [1, "contestacao-layout"], [1, "modal-overlay"], [1, "sidebar-panel"], [1, "prop-info"], [1, "conflitos-card-container"], [1, "conflito-item-card", 3, "selected"], [1, "contestacao-form", 3, "ngSubmit", "formGroup"], [1, "form-group"], ["formControlName", "descricao_motivo", "rows", "4", "placeholder", "Descreva detalhadamente a justificativa para a contesta\xE7\xE3o da propriedade..."], ["type", "file", "accept", "image/*,.pdf", 3, "change"], ["mat-flat-button", "", "type", "submit", 1, "submit-btn"], [1, "map-render-column"], [3, "poligonoDesenhado", "geometriaGlebaWkt", "conflitos"], [1, "conflito-item-card", 3, "click"], ["type", "checkbox", 3, "click", "checked"], [1, "conflito-info"], [1, "modal-content-card"], [1, "modal-actions"], ["mat-flat-button", "", 1, "submit-btn", 3, "click"], [1, "success-icon"], [1, "error-icon"]], template: function CadastroContestacaoPropriedadeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, CadastroContestacaoPropriedadeComponent_Conditional_0_Template, 3, 0, "div", 0)(1, CadastroContestacaoPropriedadeComponent_Conditional_1_Template, 30, 5, "div", 1);
      \u0275\u0275conditionalCreate(2, CadastroContestacaoPropriedadeComponent_Conditional_2_Template, 9, 2, "div", 2);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.carregandoDados ? 0 : ctx.dadosPropriedade ? 1 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.modalAberto ? 2 : -1);
    }
  }, dependencies: [
    CommonModule,
    ReactiveFormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    FormGroupDirective,
    FormControlName,
    MatButtonModule,
    MatButton,
    MatIconModule,
    MatIcon,
    ContestacaoMapaComponent
  ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  height: calc(100vh - 60px);\n  background-color: #0b1913;\n  color: #e2e8f0;\n  font-family: "Inter", sans-serif;\n  overflow: hidden;\n}\n.contestacao-layout[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  height: 100%;\n  box-sizing: border-box;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%] {\n  width: 420px;\n  min-width: 380px;\n  height: 100%;\n  background-color: #0f231b;\n  border-right: 1px solid #1a382c;\n  padding: 24px;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  overflow-y: auto;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #1e4535;\n  border-radius: 4px;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: #ffffff;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .prop-info[_ngcontent-%COMP%] {\n  background: #142e23;\n  padding: 12px 16px;\n  border-radius: 8px;\n  border-left: 4px solid #4ade80;\n  margin: 0;\n  font-size: 0.88rem;\n  line-height: 1.5;\n  color: #cbd5e1;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .prop-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .conflitos-card-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .conflitos-card-container[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0 0 4px 0;\n  font-size: 0.95rem;\n  font-weight: 600;\n  color: #a7f3d0;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .conflitos-card-container[_ngcontent-%COMP%]   .conflito-item-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  background-color: #142e23;\n  border: 1px solid #1e4535;\n  border-radius: 8px;\n  padding: 12px;\n  cursor: pointer;\n  transition: all 0.2s ease-in-out;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .conflitos-card-container[_ngcontent-%COMP%]   .conflito-item-card[_ngcontent-%COMP%]:hover {\n  border-color: #4ade80;\n  background-color: #1a382c;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .conflitos-card-container[_ngcontent-%COMP%]   .conflito-item-card.selected[_ngcontent-%COMP%] {\n  border-color: #4ade80;\n  background-color: #193f30;\n  box-shadow: 0 0 8px rgba(74, 222, 128, 0.15);\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .conflitos-card-container[_ngcontent-%COMP%]   .conflito-item-card[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  margin-top: 3px;\n  accent-color: #4ade80;\n  width: 16px;\n  height: 16px;\n  cursor: pointer;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .conflitos-card-container[_ngcontent-%COMP%]   .conflito-item-card[_ngcontent-%COMP%]   .conflito-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  word-break: break-word;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .conflitos-card-container[_ngcontent-%COMP%]   .conflito-item-card[_ngcontent-%COMP%]   .conflito-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: #ffffff;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .conflitos-card-container[_ngcontent-%COMP%]   .conflito-item-card[_ngcontent-%COMP%]   .conflito-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #f87171;\n  font-weight: 600;\n  text-transform: uppercase;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .conflitos-card-container[_ngcontent-%COMP%]   .conflito-item-card[_ngcontent-%COMP%]   .conflito-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #94a3b8;\n  margin-top: 4px;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .contestacao-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .contestacao-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .contestacao-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #cbd5e1;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .contestacao-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  background-color: #142e23;\n  border: 1px solid #1e4535;\n  border-radius: 8px;\n  padding: 12px;\n  color: #ffffff;\n  font-family: inherit;\n  font-size: 0.88rem;\n  resize: vertical;\n  box-sizing: border-box;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .contestacao-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #4ade80;\n  box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.2);\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .contestacao-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]::placeholder {\n  color: #64748b;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .contestacao-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[type=file][_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #94a3b8;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .contestacao-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[type=file][_ngcontent-%COMP%]::file-selector-button {\n  background-color: #1e4535;\n  color: #ffffff;\n  border: none;\n  padding: 8px 12px;\n  border-radius: 6px;\n  cursor: pointer;\n  margin-right: 10px;\n  transition: background 0.2s;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .contestacao-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[type=file][_ngcontent-%COMP%]::file-selector-button:hover {\n  background-color: #275944;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .contestacao-form[_ngcontent-%COMP%]   .submit-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  background-color: #4ade80 !important;\n  color: #052e16 !important;\n  font-weight: 700 !important;\n  padding: 12px !important;\n  border-radius: 8px !important;\n  font-size: 0.95rem !important;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .sidebar-panel[_ngcontent-%COMP%]   .contestacao-form[_ngcontent-%COMP%]   .submit-btn[_ngcontent-%COMP%]:hover {\n  background-color: #22c55e !important;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .map-render-column[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 100%;\n  position: relative;\n}\n.contestacao-layout[_ngcontent-%COMP%]   .map-render-column[_ngcontent-%COMP%]   app-contestacao-mapa[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.7);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 9999;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content-card[_ngcontent-%COMP%] {\n  background: #0f231b;\n  border: 1px solid #1e4535;\n  padding: 32px;\n  border-radius: 12px;\n  max-width: 420px;\n  width: 90%;\n  text-align: center;\n  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content-card[_ngcontent-%COMP%]   .success-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #4ade80;\n  margin-bottom: 12px;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content-card[_ngcontent-%COMP%]   .error-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #f87171;\n  margin-bottom: 12px;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 12px 0;\n  color: #ffffff;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n  font-size: 0.9rem;\n  line-height: 1.5;\n  margin-bottom: 24px;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content-card[_ngcontent-%COMP%]   .submit-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  background-color: #4ade80 !important;\n  color: #052e16 !important;\n  font-weight: 700 !important;\n}\n/*# sourceMappingURL=cadastro-contestacao-propriedade.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CadastroContestacaoPropriedadeComponent, [{
    type: Component,
    args: [{ selector: "app-cadastro-contestacao-propriedade", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatButtonModule,
      MatIconModule,
      ContestacaoMapaComponent
    ], template: '@if (carregandoDados) {\r\n  <div style="padding: 40px; color: #4ade80; text-align: center;">\r\n    <h3>Carregando detec\xE7\xF5es da propriedade...</h3>\r\n  </div>\r\n} @else if (dadosPropriedade) {\r\n  <div class="contestacao-layout">\r\n    <div class="sidebar-panel">\r\n      <h3>Contesta\xE7\xE3o da Propriedade</h3>\r\n      <p class="prop-info">\r\n        <strong>CAR:</strong> {{ dadosPropriedade.codigo_car }}<br>\r\n        <strong>\xC1rea Total:</strong> {{ dadosPropriedade.area_total_ha }} ha\r\n      </p>\r\n\r\n      <div class="conflitos-card-container">\r\n        <h5>Detec\xE7\xF5es Ambientais / Prodes</h5>\r\n        @for (conflito of dadosPropriedade.conflitos_detectados; track conflito.tipo_mapa739) {\r\n          <div\r\n            class="conflito-item-card"\r\n            [class.selected]="conflito.selecionado"\r\n            (click)="onToggleConflito(conflito)"\r\n          >\r\n            <input\r\n              type="checkbox"\r\n              [checked]="conflito.selecionado"\r\n              (click)="$event.stopPropagation(); onToggleConflito(conflito)"\r\n            >\r\n            <div class="conflito-info">\r\n              <strong>{{ conflito.tipo_mapa739 }}</strong>\r\n              <small>{{ conflito.tipo_cmn_5268 }}</small>\r\n              <span>\xC1rea Sobreposta: {{ conflito.area_ha }} ha</span>\r\n            </div>\r\n          </div>\r\n        }\r\n      </div>\r\n\r\n      <form [formGroup]="formContestacao" (ngSubmit)="salvarContestacao()" class="contestacao-form">\r\n        <div class="form-group">\r\n          <label>Motivo da Contesta\xE7\xE3o *</label>\r\n          <textarea\r\n            formControlName="descricao_motivo"\r\n            rows="4"\r\n            placeholder="Descreva detalhadamente a justificativa para a contesta\xE7\xE3o da propriedade..."\r\n          ></textarea>\r\n        </div>\r\n\r\n        <div class="form-group">\r\n          <label>Anexo / Documento T\xE9cnico (Opcional)</label>\r\n          <input type="file" (change)="onArquivoSelecionado($event)" accept="image/*,.pdf" />\r\n        </div>\r\n\r\n        <button mat-flat-button type="submit" class="submit-btn">\r\n          Cadastrar Contesta\xE7\xE3o de Propriedade\r\n        </button>\r\n      </form>\r\n    </div>\r\n\r\n    <div class="map-render-column">\r\n      <app-contestacao-mapa\r\n        [geometriaGlebaWkt]="dadosPropriedade.geometria_propriedade_wkt"\r\n        [conflitos]="dadosPropriedade.conflitos_detectados"\r\n        (poligonoDesenhado)="onPoligonoAtualizado($event)"\r\n      >\r\n      </app-contestacao-mapa>\r\n    </div>\r\n  </div>\r\n}\r\n\r\n@if (modalAberto) {\r\n  <div class="modal-overlay">\r\n    <div class="modal-content-card">\r\n      @if (modalSucesso) {\r\n        <mat-icon class="success-icon">check_circle</mat-icon>\r\n        <h3>Contesta\xE7\xE3o Registrada!</h3>\r\n      } @else {\r\n        <mat-icon class="error-icon">error</mat-icon>\r\n        <h3>Aten\xE7\xE3o</h3>\r\n      }\r\n\r\n      <p>{{ modalMensagem }}</p>\r\n\r\n      <div class="modal-actions">\r\n        <button mat-flat-button class="submit-btn" (click)="fecharModal()">\r\n          Entendido\r\n        </button>\r\n      </div>\r\n    </div>\r\n  </div>\r\n}\r\n', styles: ['@charset "UTF-8";\n\n/* src/app/pages/contestacoes/components/cadastro-contestacao-propriedade/cadastro-contestacao-propriedade.component.scss */\n:host {\n  display: block;\n  width: 100%;\n  height: calc(100vh - 60px);\n  background-color: #0b1913;\n  color: #e2e8f0;\n  font-family: "Inter", sans-serif;\n  overflow: hidden;\n}\n.contestacao-layout {\n  display: flex;\n  width: 100%;\n  height: 100%;\n  box-sizing: border-box;\n}\n.contestacao-layout .sidebar-panel {\n  width: 420px;\n  min-width: 380px;\n  height: 100%;\n  background-color: #0f231b;\n  border-right: 1px solid #1a382c;\n  padding: 24px;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  overflow-y: auto;\n}\n.contestacao-layout .sidebar-panel::-webkit-scrollbar {\n  width: 6px;\n}\n.contestacao-layout .sidebar-panel::-webkit-scrollbar-thumb {\n  background: #1e4535;\n  border-radius: 4px;\n}\n.contestacao-layout .sidebar-panel h3 {\n  margin: 0;\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: #ffffff;\n}\n.contestacao-layout .sidebar-panel .prop-info {\n  background: #142e23;\n  padding: 12px 16px;\n  border-radius: 8px;\n  border-left: 4px solid #4ade80;\n  margin: 0;\n  font-size: 0.88rem;\n  line-height: 1.5;\n  color: #cbd5e1;\n}\n.contestacao-layout .sidebar-panel .prop-info strong {\n  color: #ffffff;\n}\n.contestacao-layout .sidebar-panel .conflitos-card-container {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.contestacao-layout .sidebar-panel .conflitos-card-container h5 {\n  margin: 0 0 4px 0;\n  font-size: 0.95rem;\n  font-weight: 600;\n  color: #a7f3d0;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.contestacao-layout .sidebar-panel .conflitos-card-container .conflito-item-card {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  background-color: #142e23;\n  border: 1px solid #1e4535;\n  border-radius: 8px;\n  padding: 12px;\n  cursor: pointer;\n  transition: all 0.2s ease-in-out;\n}\n.contestacao-layout .sidebar-panel .conflitos-card-container .conflito-item-card:hover {\n  border-color: #4ade80;\n  background-color: #1a382c;\n}\n.contestacao-layout .sidebar-panel .conflitos-card-container .conflito-item-card.selected {\n  border-color: #4ade80;\n  background-color: #193f30;\n  box-shadow: 0 0 8px rgba(74, 222, 128, 0.15);\n}\n.contestacao-layout .sidebar-panel .conflitos-card-container .conflito-item-card input[type=checkbox] {\n  margin-top: 3px;\n  accent-color: #4ade80;\n  width: 16px;\n  height: 16px;\n  cursor: pointer;\n}\n.contestacao-layout .sidebar-panel .conflitos-card-container .conflito-item-card .conflito-info {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  word-break: break-word;\n}\n.contestacao-layout .sidebar-panel .conflitos-card-container .conflito-item-card .conflito-info strong {\n  font-size: 0.9rem;\n  color: #ffffff;\n}\n.contestacao-layout .sidebar-panel .conflitos-card-container .conflito-item-card .conflito-info small {\n  font-size: 0.75rem;\n  color: #f87171;\n  font-weight: 600;\n  text-transform: uppercase;\n}\n.contestacao-layout .sidebar-panel .conflitos-card-container .conflito-item-card .conflito-info span {\n  font-size: 0.8rem;\n  color: #94a3b8;\n  margin-top: 4px;\n}\n.contestacao-layout .sidebar-panel .contestacao-form {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.contestacao-layout .sidebar-panel .contestacao-form .form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.contestacao-layout .sidebar-panel .contestacao-form .form-group label {\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #cbd5e1;\n}\n.contestacao-layout .sidebar-panel .contestacao-form .form-group textarea {\n  width: 100%;\n  background-color: #142e23;\n  border: 1px solid #1e4535;\n  border-radius: 8px;\n  padding: 12px;\n  color: #ffffff;\n  font-family: inherit;\n  font-size: 0.88rem;\n  resize: vertical;\n  box-sizing: border-box;\n}\n.contestacao-layout .sidebar-panel .contestacao-form .form-group textarea:focus {\n  outline: none;\n  border-color: #4ade80;\n  box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.2);\n}\n.contestacao-layout .sidebar-panel .contestacao-form .form-group textarea::placeholder {\n  color: #64748b;\n}\n.contestacao-layout .sidebar-panel .contestacao-form .form-group input[type=file] {\n  font-size: 0.8rem;\n  color: #94a3b8;\n}\n.contestacao-layout .sidebar-panel .contestacao-form .form-group input[type=file]::file-selector-button {\n  background-color: #1e4535;\n  color: #ffffff;\n  border: none;\n  padding: 8px 12px;\n  border-radius: 6px;\n  cursor: pointer;\n  margin-right: 10px;\n  transition: background 0.2s;\n}\n.contestacao-layout .sidebar-panel .contestacao-form .form-group input[type=file]::file-selector-button:hover {\n  background-color: #275944;\n}\n.contestacao-layout .sidebar-panel .contestacao-form .submit-btn {\n  width: 100%;\n  background-color: #4ade80 !important;\n  color: #052e16 !important;\n  font-weight: 700 !important;\n  padding: 12px !important;\n  border-radius: 8px !important;\n  font-size: 0.95rem !important;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.contestacao-layout .sidebar-panel .contestacao-form .submit-btn:hover {\n  background-color: #22c55e !important;\n}\n.contestacao-layout .map-render-column {\n  flex: 1;\n  height: 100%;\n  position: relative;\n}\n.contestacao-layout .map-render-column app-contestacao-mapa {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.7);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 9999;\n}\n.modal-overlay .modal-content-card {\n  background: #0f231b;\n  border: 1px solid #1e4535;\n  padding: 32px;\n  border-radius: 12px;\n  max-width: 420px;\n  width: 90%;\n  text-align: center;\n  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);\n}\n.modal-overlay .modal-content-card .success-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #4ade80;\n  margin-bottom: 12px;\n}\n.modal-overlay .modal-content-card .error-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #f87171;\n  margin-bottom: 12px;\n}\n.modal-overlay .modal-content-card h3 {\n  margin: 0 0 12px 0;\n  color: #ffffff;\n}\n.modal-overlay .modal-content-card p {\n  color: #cbd5e1;\n  font-size: 0.9rem;\n  line-height: 1.5;\n  margin-bottom: 24px;\n}\n.modal-overlay .modal-content-card .submit-btn {\n  width: 100%;\n  background-color: #4ade80 !important;\n  color: #052e16 !important;\n  font-weight: 700 !important;\n}\n/*# sourceMappingURL=cadastro-contestacao-propriedade.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: FormBuilder }, { type: LoadingService }, { type: ContestacaoService }, { type: ChangeDetectorRef }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CadastroContestacaoPropriedadeComponent, { className: "CadastroContestacaoPropriedadeComponent", filePath: "src/app/pages/contestacoes/components/cadastro-contestacao-propriedade/cadastro-contestacao-propriedade.component.ts", lineNumber: 26 });
})();
export {
  CadastroContestacaoPropriedadeComponent
};
//# sourceMappingURL=chunk-UZM4MUID.mjs.map
