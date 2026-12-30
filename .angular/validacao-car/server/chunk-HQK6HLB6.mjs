import './polyfills.server.mjs';
import {
  ContestacaoMapaComponent
} from "./chunk-3RTVOIAY.mjs";
import {
  ContestacaoService
} from "./chunk-XMVWXKV2.mjs";
import {
  LoadingService
} from "./chunk-U65FNHWJ.mjs";
import {
  ActivatedRoute,
  Router
} from "./chunk-62YVEFXO.mjs";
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
  DecimalPipe
} from "./chunk-3WEWMDMD.mjs";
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
  ɵɵpipe,
  ɵɵpipeBind3,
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

// src/app/pages/contestacoes/components/cadastro-contestacao/cadastro-contestacao.ts
var _forTrack0 = ($index, $item) => $item.tipo_mapa739;
var _forTrack1 = ($index, $item) => $item.name;
function CadastroContestacaoComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "h3");
    \u0275\u0275text(2, "Carregando dados geoespaciais da Gleba...");
    \u0275\u0275elementEnd()();
  }
}
function CadastroContestacaoComponent_Conditional_1_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275listener("click", function CadastroContestacaoComponent_Conditional_1_For_15_Template_div_click_0_listener() {
      const conflito_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onToggleConflito(conflito_r3));
    });
    \u0275\u0275elementStart(1, "input", 23);
    \u0275\u0275listener("click", function CadastroContestacaoComponent_Conditional_1_For_15_Template_input_click_1_listener($event) {
      const conflito_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r3.onToggleConflito(conflito_r3));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 24)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 25);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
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
    \u0275\u0275textInterpolate1("\xC1rea: ", \u0275\u0275pipeBind3(9, 6, conflito_r3.area_ha, "1.2-4", "pt-BR"), " ha");
  }
}
function CadastroContestacaoComponent_Conditional_1_ForEmpty_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1, "Nenhum conflito autom\xE1tico mapeado. Utilize o mapa ao lado para desenhar a \xE1rea contestada.");
    \u0275\u0275elementEnd();
  }
}
function CadastroContestacaoComponent_Conditional_1_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "mat-icon");
    \u0275\u0275text(2, "edit_location_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("\xC1rea Demarcada no Mapa: ", \u0275\u0275pipeBind3(5, 1, ctx_r3.areaDemarcadaHa, "1.2-4", "pt-BR"), " ha");
  }
}
function CadastroContestacaoComponent_Conditional_1_Conditional_31_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 26)(1, "span", 27)(2, "mat-icon");
    \u0275\u0275text(3, "attach_file");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 28);
    \u0275\u0275listener("click", function CadastroContestacaoComponent_Conditional_1_Conditional_31_For_2_Template_button_click_5_listener() {
      const \u0275$index_87_r6 = \u0275\u0275restoreView(_r5).$index;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.removerArquivo(\u0275$index_87_r6));
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const file_r7 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", file_r7.name);
  }
}
function CadastroContestacaoComponent_Conditional_1_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 18);
    \u0275\u0275repeaterCreate(1, CadastroContestacaoComponent_Conditional_1_Conditional_31_For_2_Template, 8, 1, "li", 26, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.arquivosAnexos);
  }
}
function CadastroContestacaoComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 3)(2, "div", 4)(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 5)(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 6);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 7)(12, "h5");
    \u0275\u0275text(13, "Detec\xE7\xF5es de Conflito Ambientais");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(14, CadastroContestacaoComponent_Conditional_1_For_15_Template, 10, 10, "div", 8, _forTrack0, false, CadastroContestacaoComponent_Conditional_1_ForEmpty_16_Template, 2, 0, "div", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "form", 10);
    \u0275\u0275listener("ngSubmit", function CadastroContestacaoComponent_Conditional_1_Template_form_ngSubmit_17_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.salvarContestacao());
    });
    \u0275\u0275elementStart(18, "div", 11)(19, "label", 12);
    \u0275\u0275text(20, "Motivo e Justificativa T\xE9cnica *");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "textarea", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(22, CadastroContestacaoComponent_Conditional_1_Conditional_22_Template, 6, 5, "div", 14);
    \u0275\u0275elementStart(23, "div", 15)(24, "label", 12);
    \u0275\u0275text(25, "Anexar Laudos T\xE9cnicos ou Fotos Comprobat\xF3rias");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "input", 16);
    \u0275\u0275listener("change", function CadastroContestacaoComponent_Conditional_1_Template_input_change_26_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onFilesSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "label", 17)(28, "mat-icon");
    \u0275\u0275text(29, "cloud_upload");
    \u0275\u0275elementEnd();
    \u0275\u0275text(30, " Selecionar Arquivos ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(31, CadastroContestacaoComponent_Conditional_1_Conditional_31_Template, 3, 0, "ul", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "button", 19)(33, "mat-icon");
    \u0275\u0275text(34, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275text(35, " Cadastrar Contesta\xE7\xE3o da Gleba ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 20)(37, "app-contestacao-mapa", 21);
    \u0275\u0275listener("poligonoDesenhado", function CadastroContestacaoComponent_Conditional_1_Template_app_contestacao_mapa_poligonoDesenhado_37_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onPoligonoAtualizado($event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("CONTESTA\xC7\xC3O DA GLEBA ", ctx_r3.dadosGleba.id_gleba);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Safra: ", ctx_r3.dadosGleba.safra_recente || "2025/2026");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xC1rea Gleba: ", \u0275\u0275pipeBind3(10, 9, ctx_r3.dadosGleba.area_total_ha, "1.2-4", "pt-BR"), " ha");
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r3.dadosGleba.conflitos_detectados);
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx_r3.formContestacao);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r3.areaDemarcadaHa > 0 ? 22 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r3.arquivosAnexos.length > 0 ? 31 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("geometriaGlebaWkt", ctx_r3.dadosGleba.geometria_gleba_wkt)("conflitos", ctx_r3.dadosGleba.conflitos_detectados);
  }
}
function CadastroContestacaoComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 32);
    \u0275\u0275text(1, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "Contesta\xE7\xE3o Registrada!");
    \u0275\u0275elementEnd();
  }
}
function CadastroContestacaoComponent_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 33);
    \u0275\u0275text(1, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "Aten\xE7\xE3o");
    \u0275\u0275elementEnd();
  }
}
function CadastroContestacaoComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 29);
    \u0275\u0275conditionalCreate(2, CadastroContestacaoComponent_Conditional_2_Conditional_2_Template, 4, 0)(3, CadastroContestacaoComponent_Conditional_2_Conditional_3_Template, 4, 0);
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 30)(7, "button", 31);
    \u0275\u0275listener("click", function CadastroContestacaoComponent_Conditional_2_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r8);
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
var CadastroContestacaoComponent = class _CadastroContestacaoComponent {
  route;
  fb;
  loadingService;
  contestacaoService;
  cdr;
  router;
  idGleba;
  dadosGleba;
  carregandoDados = true;
  formContestacao;
  arquivosAnexos = [];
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
  }
  ngOnInit() {
    const paramId = this.route.snapshot.paramMap.get("idGleba") || this.route.snapshot.paramMap.get("id");
    this.idGleba = Number(paramId);
    this.inicializarFormulario();
    if (this.idGleba && !isNaN(this.idGleba)) {
      this.carregarConflitos();
    } else {
      this.carregandoDados = false;
      console.error("ID da gleba inv\xE1lido ou n\xE3o encontrado na rota.");
    }
  }
  inicializarFormulario() {
    this.formContestacao = this.fb.group({
      descricao_motivo: ["", [Validators.required, Validators.minLength(10)]]
    });
  }
  carregarConflitos() {
    this.carregandoDados = true;
    this.loadingService.show();
    this.contestacaoService.obterDetalhesConflitosGleba(this.idGleba).subscribe({
      next: (res) => {
        const conflitosValidos = (res?.conflitos_detectados || []).filter((c) => Number(c.area_ha) > 0);
        this.dadosGleba = __spreadProps(__spreadValues({}, res), {
          id_gleba: res?.id_gleba ?? this.idGleba,
          safra_recente: res?.safra_recente || "",
          area_total_ha: res?.area_total_ha || 0,
          conflitos_detectados: conflitosValidos.map((c, index) => __spreadProps(__spreadValues({}, c), {
            selecionado: index === 0
            // Seleciona automaticamente o primeiro conflito real (maior área)
          }))
        });
        this.carregandoDados = false;
        this.loadingService.hide();
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Erro ao buscar conflitos da gleba:", err);
        this.carregandoDados = false;
        this.loadingService.hide();
        this.modalSucesso = false;
        this.modalMensagem = "Erro ao carregar detec\xE7\xF5es da gleba.";
        this.modalAberto = true;
        this.cdr.detectChanges();
      }
    });
  }
  onToggleConflito(conflito) {
    conflito.selecionado = !conflito.selecionado;
    if (this.dadosGleba) {
      this.dadosGleba = __spreadProps(__spreadValues({}, this.dadosGleba), {
        conflitos_detectados: [...this.dadosGleba.conflitos_detectados]
      });
    }
  }
  onFilesSelected(event) {
    if (event.target.files && event.target.files.length > 0) {
      const novos = Array.from(event.target.files);
      this.arquivosAnexos = [...this.arquivosAnexos, ...novos];
    }
  }
  removerArquivo(index) {
    this.arquivosAnexos.splice(index, 1);
  }
  onPoligonoAtualizado(dados) {
    this.poligonoDesenhadoWkt = dados.wkt;
    this.areaDemarcadaHa = dados.areaHa;
    this.cdr.markForCheck();
  }
  salvarContestacao() {
    const conflitoSelecionado = this.dadosGleba?.conflitos_detectados.find((c) => c.selecionado);
    if (this.formContestacao.invalid) {
      this.modalSucesso = false;
      this.modalMensagem = "Informe detalhadamente a justificativa t\xE9cnica para a contesta\xE7\xE3o (m\xEDnimo de 10 caracteres).";
      this.modalAberto = true;
      return;
    }
    if (!conflitoSelecionado && !this.poligonoDesenhadoWkt) {
      this.modalSucesso = false;
      this.modalMensagem = "Selecione ao menos uma detec\xE7\xE3o de conflito ou desenhe o pol\xEDgono de contesta\xE7\xE3o dentro dos limites da Gleba.";
      this.modalAberto = true;
      return;
    }
    const poligonoFinal = this.poligonoDesenhadoWkt || conflitoSelecionado?.geometria_wkt || this.dadosGleba?.geometria_gleba_wkt || "";
    const areaFinalHa = this.areaDemarcadaHa > 0 ? this.areaDemarcadaHa : conflitoSelecionado?.area_ha || this.dadosGleba?.area_total_ha || 0;
    const formData = new FormData();
    formData.append("id_gleba", this.idGleba.toString());
    formData.append("poligono_contestacao", poligonoFinal);
    formData.append("tamanho_area_demarcada_ha", areaFinalHa.toString());
    formData.append("descricao_motivo", this.formContestacao.get("descricao_motivo")?.value);
    if (conflitoSelecionado) {
      formData.append("poligono_detectado", conflitoSelecionado.geometria_wkt || "");
      formData.append("tamanho_area_detectada_ha", (conflitoSelecionado.area_ha || 0).toString());
    }
    formData.append("analise_automatica_json", JSON.stringify(this.dadosGleba));
    if (this.arquivosAnexos.length > 0) {
      formData.append("documento", this.arquivosAnexos[0], this.arquivosAnexos[0].name);
    }
    this.contestacaoService.cadastrarContestacao(formData).subscribe({
      next: () => {
        this.modalSucesso = true;
        this.modalMensagem = "Sua contesta\xE7\xE3o foi registrada com sucesso! Voc\xEA pode acompanhar o andamento desta solicita\xE7\xE3o diretamente na aba de An\xE1lises.";
        this.modalAberto = true;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Erro ao cadastrar contesta\xE7\xE3o:", err);
        this.modalSucesso = false;
        const detalheErro = err.error?.detail || err.message || "Erro no servidor";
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
      this.router.navigateByUrl("/contestacao-produtor");
    }
  }
  static \u0275fac = function CadastroContestacaoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CadastroContestacaoComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(LoadingService), \u0275\u0275directiveInject(ContestacaoService), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CadastroContestacaoComponent, selectors: [["app-cadastro-contestacao"]], decls: 3, vars: 2, consts: [[2, "padding", "40px", "color", "#86efac", "text-align", "center"], [1, "contestacao-layout"], [1, "modal-overlay"], [1, "sidebar-panel"], [1, "panel-header"], [1, "gleba-badge-info", "font-mono"], [1, "ml-2"], [1, "conflitos-card-container"], [1, "conflito-item-card", 3, "selected"], [1, "empty-box"], [1, "contestacao-form", "mt-3", 3, "ngSubmit", "formGroup"], [1, "form-group"], [1, "input-label"], ["formControlName", "descricao_motivo", "rows", "4", "placeholder", "Descreva detalhadamente a justificativa para a contesta\xE7\xE3o da \xE1rea...", 1, "textarea-florestal"], [1, "drawn-status-badge", "mt-2"], [1, "upload-section", "mt-3"], ["type", "file", "multiple", "", "id", "fileInputGleba", "accept", ".pdf,image/*", 1, "hidden-input", 3, "change"], ["for", "fileInputGleba", 1, "btn-choose-files"], [1, "file-list", "mt-2"], ["mat-flat-button", "", "type", "submit", 1, "submit-btn", "mt-4"], [1, "map-render-column"], [3, "poligonoDesenhado", "geometriaGlebaWkt", "conflitos"], [1, "conflito-item-card", 3, "click"], ["type", "checkbox", 3, "click", "checked"], [1, "conflito-info"], [1, "area-tag"], [1, "file-item"], [1, "truncate", "max-w-[85%]"], ["type", "button", 1, "btn-remove-file", 3, "click"], [1, "modal-content-card"], [1, "modal-actions"], ["mat-flat-button", "", 1, "submit-btn", 3, "click"], [1, "success-icon"], [1, "error-icon"]], template: function CadastroContestacaoComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, CadastroContestacaoComponent_Conditional_0_Template, 3, 0, "div", 0)(1, CadastroContestacaoComponent_Conditional_1_Template, 38, 13, "div", 1);
      \u0275\u0275conditionalCreate(2, CadastroContestacaoComponent_Conditional_2_Template, 9, 2, "div", 2);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.carregandoDados ? 0 : ctx.dadosGleba ? 1 : -1);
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
    ContestacaoMapaComponent,
    DecimalPipe
  ], styles: ['@charset "UTF-8";\n\n\n\n.contestacao-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 440px 1fr;\n  gap: 20px;\n  padding: 20px;\n  height: calc(100vh - 100px);\n  box-sizing: border-box;\n  background-color: #0b1f15;\n  color: #e2e8f0;\n}\n@media (max-width: 1024px) {\n  .contestacao-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    height: auto;\n  }\n}\n.sidebar-panel[_ngcontent-%COMP%] {\n  background: rgba(15, 38, 27, 0.95);\n  border: 1px solid rgba(46, 125, 50, 0.3);\n  border-radius: 12px;\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  overflow-y: auto;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);\n}\n.sidebar-panel[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.sidebar-panel[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.sidebar-panel[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid rgba(46, 125, 50, 0.3);\n  padding-bottom: 12px;\n}\n.sidebar-panel[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 6px 0;\n  font-size: 1.15rem;\n  color: #4ade80;\n  font-weight: 700;\n}\n.sidebar-panel[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%]   .gleba-badge-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 0.8rem;\n  color: #a0f025;\n  font-weight: 600;\n}\n.sidebar-panel[_ngcontent-%COMP%]   .panel-header[_ngcontent-%COMP%]   .gleba-badge-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: rgba(160, 240, 37, 0.1);\n  padding: 3px 8px;\n  border-radius: 4px;\n  border: 1px solid rgba(160, 240, 37, 0.2);\n}\n.conflitos-card-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  max-height: 220px;\n  overflow-y: auto;\n  padding-right: 4px;\n}\n.conflitos-card-container[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 5px;\n}\n.conflitos-card-container[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.conflitos-card-container[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0 0 4px 0;\n  font-size: 0.85rem;\n  color: #cbd5e1;\n  font-weight: 600;\n}\n.conflito-item-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  background: rgba(22, 53, 38, 0.6);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  padding: 10px 12px;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.conflito-item-card[_ngcontent-%COMP%]:hover {\n  background: rgba(30, 71, 51, 0.8);\n  border-color: #4ade80;\n}\n.conflito-item-card.selected[_ngcontent-%COMP%] {\n  background: rgba(46, 125, 50, 0.25);\n  border-color: #ffe600;\n}\n.conflito-item-card.selected[_ngcontent-%COMP%]   .conflito-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffe600;\n}\n.conflito-item-card[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  margin-top: 3px;\n  accent-color: #4ade80;\n  cursor: pointer;\n}\n.conflito-item-card[_ngcontent-%COMP%]   .conflito-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1;\n}\n.conflito-item-card[_ngcontent-%COMP%]   .conflito-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: #f8fafc;\n}\n.conflito-item-card[_ngcontent-%COMP%]   .conflito-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #94a3b8;\n}\n.conflito-item-card[_ngcontent-%COMP%]   .conflito-info[_ngcontent-%COMP%]   .area-tag[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #4ade80;\n  font-weight: 600;\n  margin-top: 2px;\n}\n.contestacao-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  border-top: 1px solid rgba(46, 125, 50, 0.3);\n  padding-top: 12px;\n}\n.contestacao-form[_ngcontent-%COMP%]   .input-label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #cbd5e1;\n  display: block;\n  margin-bottom: 4px;\n}\n.contestacao-form[_ngcontent-%COMP%]   .textarea-florestal[_ngcontent-%COMP%] {\n  width: 100%;\n  background: #07160f;\n  border: 1px solid rgba(255, 255, 255, 0.15);\n  border-radius: 6px;\n  padding: 10px;\n  color: #ffffff;\n  font-size: 0.85rem;\n  resize: vertical;\n  outline: none;\n  box-sizing: border-box;\n}\n.contestacao-form[_ngcontent-%COMP%]   .textarea-florestal[_ngcontent-%COMP%]:focus {\n  border-color: #4ade80;\n  box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.15);\n}\n.contestacao-form[_ngcontent-%COMP%]   .drawn-status-badge[_ngcontent-%COMP%] {\n  background: rgba(0, 191, 255, 0.15);\n  border: 1px solid #00bfff;\n  color: #00bfff;\n  font-size: 0.78rem;\n  font-weight: 600;\n  padding: 8px 12px;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.contestacao-form[_ngcontent-%COMP%]   .drawn-status-badge[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.contestacao-form[_ngcontent-%COMP%]   .upload-section[_ngcontent-%COMP%]   .hidden-input[_ngcontent-%COMP%] {\n  display: none;\n}\n.contestacao-form[_ngcontent-%COMP%]   .upload-section[_ngcontent-%COMP%]   .btn-choose-files[_ngcontent-%COMP%] {\n  background: #07160f;\n  border: 1px dashed rgba(74, 222, 128, 0.4);\n  color: #cbd5e1;\n  padding: 10px 14px;\n  border-radius: 6px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: all 0.2s ease;\n}\n.contestacao-form[_ngcontent-%COMP%]   .upload-section[_ngcontent-%COMP%]   .btn-choose-files[_ngcontent-%COMP%]:hover {\n  border-color: #4ade80;\n  color: #ffffff;\n  background: rgba(74, 222, 128, 0.05);\n}\n.contestacao-form[_ngcontent-%COMP%]   .upload-section[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 6px 0 0 0;\n}\n.contestacao-form[_ngcontent-%COMP%]   .upload-section[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%]   .file-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: #07160f;\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  padding: 6px 10px;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  margin-bottom: 4px;\n}\n.contestacao-form[_ngcontent-%COMP%]   .upload-section[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%]   .file-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: #e2e8f0;\n}\n.contestacao-form[_ngcontent-%COMP%]   .upload-section[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%]   .file-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  color: #4ade80;\n}\n.contestacao-form[_ngcontent-%COMP%]   .upload-section[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%]   .file-item[_ngcontent-%COMP%]   .btn-remove-file[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #ef4444;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n}\n.contestacao-form[_ngcontent-%COMP%]   .upload-section[_ngcontent-%COMP%]   .file-list[_ngcontent-%COMP%]   .file-item[_ngcontent-%COMP%]   .btn-remove-file[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.submit-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 44px;\n  background: #2e7d32 !important;\n  color: #ffffff !important;\n  font-weight: 700 !important;\n  font-size: 0.88rem !important;\n  border-radius: 8px !important;\n  cursor: pointer;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 8px !important;\n  transition: all 0.2s ease !important;\n}\n.submit-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #1b5e20 !important;\n  box-shadow: 0 0 12px rgba(46, 125, 50, 0.4);\n}\n.submit-btn[_ngcontent-%COMP%]:disabled {\n  background: rgba(255, 255, 255, 0.1) !important;\n  color: rgba(255, 255, 255, 0.3) !important;\n  cursor: not-allowed;\n}\n.map-render-column[_ngcontent-%COMP%] {\n  background: rgba(15, 38, 27, 0.95);\n  border: 1px solid rgba(46, 125, 50, 0.3);\n  border-radius: 12px;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  position: relative;\n  min-height: 450px;\n}\n.empty-box[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #94a3b8;\n  font-size: 0.78rem;\n  padding: 16px;\n  font-style: italic;\n  background: rgba(7, 22, 15, 0.5);\n  border-radius: 6px;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed !important;\n  top: 0 !important;\n  left: 0 !important;\n  width: 100vw !important;\n  height: 100vh !important;\n  background: rgba(0, 0, 0, 0.75) !important;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 99999 !important;\n}\n.modal-content-card[_ngcontent-%COMP%] {\n  background-color: #0b1f15 !important;\n  border: 1px solid rgba(46, 125, 50, 0.5) !important;\n  padding: 32px 24px !important;\n  border-radius: 12px !important;\n  width: 90% !important;\n  max-width: 450px !important;\n  max-height: 85vh !important;\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  text-align: center !important;\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.8) !important;\n  color: #e2e8f0 !important;\n  box-sizing: border-box !important;\n}\n.modal-content-card[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 48px !important;\n  height: 48px !important;\n  width: 48px !important;\n  margin-bottom: 16px !important;\n}\n.modal-content-card[_ngcontent-%COMP%]   mat-icon.success-icon[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n}\n.modal-content-card[_ngcontent-%COMP%]   mat-icon.error-icon[_ngcontent-%COMP%] {\n  color: #ef4444 !important;\n}\n.modal-content-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 12px 0 !important;\n  color: #ffffff !important;\n  font-size: 1.25rem !important;\n  font-weight: 700 !important;\n}\n.modal-content-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.88rem !important;\n  color: #94a3b8 !important;\n  margin-bottom: 24px !important;\n  line-height: 1.5 !important;\n  word-break: break-word !important;\n  overflow-y: auto !important;\n  max-height: 250px !important;\n  text-align: left !important;\n  width: 100% !important;\n}\n.modal-content-card[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%] {\n  display: flex !important;\n  justify-content: center !important;\n  width: 100% !important;\n  margin-top: auto !important;\n}\n/*# sourceMappingURL=cadastro-contestacao.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CadastroContestacaoComponent, [{
    type: Component,
    args: [{ selector: "app-cadastro-contestacao", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatButtonModule,
      MatIconModule,
      ContestacaoMapaComponent
    ], template: `@if (carregandoDados) {\r
  <div style="padding: 40px; color: #86efac; text-align: center;">\r
    <h3>Carregando dados geoespaciais da Gleba...</h3>\r
  </div>\r
} @else if (dadosGleba) {\r
  <div class="contestacao-layout">\r
\r
    <!-- Painel Lateral: M\xE9tricas, Conflitos e Formul\xE1rio -->\r
    <div class="sidebar-panel">\r
      <div class="panel-header">\r
        <h3>CONTESTA\xC7\xC3O DA GLEBA {{ dadosGleba.id_gleba }}</h3>\r
        <div class="gleba-badge-info font-mono">\r
          <span>Safra: {{ dadosGleba.safra_recente || '2025/2026' }}</span>\r
          <span class="ml-2">\xC1rea Gleba: {{ dadosGleba.area_total_ha | number:'1.2-4':'pt-BR' }} ha</span>\r
        </div>\r
      </div>\r
\r
      <!-- Card com Detec\xE7\xF5es Encontradas -->\r
      <div class="conflitos-card-container">\r
        <h5>Detec\xE7\xF5es de Conflito Ambientais</h5>\r
        @for (conflito of dadosGleba.conflitos_detectados; track conflito.tipo_mapa739) {\r
          <div class="conflito-item-card" [class.selected]="conflito.selecionado" (click)="onToggleConflito(conflito)">\r
            <input type="checkbox" [checked]="conflito.selecionado" (click)="$event.stopPropagation(); onToggleConflito(conflito)">\r
            <div class="conflito-info">\r
              <strong>{{ conflito.tipo_mapa739 }}</strong>\r
              <small>{{ conflito.tipo_cmn_5268 }}</small>\r
              <span class="area-tag">\xC1rea: {{ conflito.area_ha | number:'1.2-4':'pt-BR' }} ha</span>\r
            </div>\r
          </div>\r
        } @empty {\r
          <div class="empty-box">Nenhum conflito autom\xE1tico mapeado. Utilize o mapa ao lado para desenhar a \xE1rea contestada.</div>\r
        }\r
      </div>\r
\r
      <!-- Formul\xE1rio de Justificativa e Anexos -->\r
      <form [formGroup]="formContestacao" (ngSubmit)="salvarContestacao()" class="contestacao-form mt-3">\r
        <div class="form-group">\r
          <label class="input-label">Motivo e Justificativa T\xE9cnica *</label>\r
          <textarea\r
            formControlName="descricao_motivo"\r
            rows="4"\r
            class="textarea-florestal"\r
            placeholder="Descreva detalhadamente a justificativa para a contesta\xE7\xE3o da \xE1rea..."\r
          ></textarea>\r
        </div>\r
\r
        <!-- Indicador do Desenho Ativo -->\r
        @if (areaDemarcadaHa > 0) {\r
          <div class="drawn-status-badge mt-2">\r
            <mat-icon>edit_location_alt</mat-icon>\r
            <span>\xC1rea Demarcada no Mapa: {{ areaDemarcadaHa | number:'1.2-4':'pt-BR' }} ha</span>\r
          </div>\r
        }\r
\r
        <!-- Upload de Fotos / PDFs -->\r
        <div class="upload-section mt-3">\r
          <label class="input-label">Anexar Laudos T\xE9cnicos ou Fotos Comprobat\xF3rias</label>\r
          <input type="file" multiple id="fileInputGleba" class="hidden-input" (change)="onFilesSelected($event)" accept=".pdf,image/*" />\r
          <label for="fileInputGleba" class="btn-choose-files">\r
            <mat-icon>cloud_upload</mat-icon> Selecionar Arquivos\r
          </label>\r
\r
          @if (arquivosAnexos.length > 0) {\r
            <ul class="file-list mt-2">\r
              @for (file of arquivosAnexos; track file.name; let i = $index) {\r
                <li class="file-item">\r
                  <span class="truncate max-w-[85%]"><mat-icon>attach_file</mat-icon> {{ file.name }}</span>\r
                  <button type="button" class="btn-remove-file" (click)="removerArquivo(i)"><mat-icon>close</mat-icon></button>\r
                </li>\r
              }\r
            </ul>\r
          }\r
        </div>\r
\r
        <button mat-flat-button type="submit" class="submit-btn mt-4">\r
          <mat-icon>send</mat-icon> Cadastrar Contesta\xE7\xE3o da Gleba\r
        </button>\r
      </form>\r
    </div>\r
\r
    <!-- Painel do Mapa Interativo com Valida\xE7\xE3o de Pol\xEDgono -->\r
    <div class="map-render-column">\r
      <app-contestacao-mapa\r
        [geometriaGlebaWkt]="dadosGleba.geometria_gleba_wkt"\r
        [conflitos]="dadosGleba.conflitos_detectados"\r
        (poligonoDesenhado)="onPoligonoAtualizado($event)">\r
      </app-contestacao-mapa>\r
    </div>\r
  </div>\r
}\r
\r
<!-- Modal de Feedback (Sucesso / Erro) -->\r
@if (modalAberto) {\r
  <div class="modal-overlay">\r
    <div class="modal-content-card">\r
      @if (modalSucesso) {\r
        <mat-icon class="success-icon">check_circle</mat-icon>\r
        <h3>Contesta\xE7\xE3o Registrada!</h3>\r
      } @else {\r
        <mat-icon class="error-icon">error</mat-icon>\r
        <h3>Aten\xE7\xE3o</h3>\r
      }\r
\r
      <p>{{ modalMensagem }}</p>\r
\r
      <div class="modal-actions">\r
        <button mat-flat-button class="submit-btn" (click)="fecharModal()">\r
          Entendido\r
        </button>\r
      </div>\r
    </div>\r
  </div>\r
}\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/contestacoes/components/cadastro-contestacao/cadastro-contestacao.component.scss */\n.contestacao-layout {\n  display: grid;\n  grid-template-columns: 440px 1fr;\n  gap: 20px;\n  padding: 20px;\n  height: calc(100vh - 100px);\n  box-sizing: border-box;\n  background-color: #0b1f15;\n  color: #e2e8f0;\n}\n@media (max-width: 1024px) {\n  .contestacao-layout {\n    grid-template-columns: 1fr;\n    height: auto;\n  }\n}\n.sidebar-panel {\n  background: rgba(15, 38, 27, 0.95);\n  border: 1px solid rgba(46, 125, 50, 0.3);\n  border-radius: 12px;\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  overflow-y: auto;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);\n}\n.sidebar-panel::-webkit-scrollbar {\n  width: 6px;\n}\n.sidebar-panel::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.sidebar-panel .panel-header {\n  border-bottom: 1px solid rgba(46, 125, 50, 0.3);\n  padding-bottom: 12px;\n}\n.sidebar-panel .panel-header h3 {\n  margin: 0 0 6px 0;\n  font-size: 1.15rem;\n  color: #4ade80;\n  font-weight: 700;\n}\n.sidebar-panel .panel-header .gleba-badge-info {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 0.8rem;\n  color: #a0f025;\n  font-weight: 600;\n}\n.sidebar-panel .panel-header .gleba-badge-info span {\n  background: rgba(160, 240, 37, 0.1);\n  padding: 3px 8px;\n  border-radius: 4px;\n  border: 1px solid rgba(160, 240, 37, 0.2);\n}\n.conflitos-card-container {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  max-height: 220px;\n  overflow-y: auto;\n  padding-right: 4px;\n}\n.conflitos-card-container::-webkit-scrollbar {\n  width: 5px;\n}\n.conflitos-card-container::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.conflitos-card-container h5 {\n  margin: 0 0 4px 0;\n  font-size: 0.85rem;\n  color: #cbd5e1;\n  font-weight: 600;\n}\n.conflito-item-card {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  background: rgba(22, 53, 38, 0.6);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  padding: 10px 12px;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.conflito-item-card:hover {\n  background: rgba(30, 71, 51, 0.8);\n  border-color: #4ade80;\n}\n.conflito-item-card.selected {\n  background: rgba(46, 125, 50, 0.25);\n  border-color: #ffe600;\n}\n.conflito-item-card.selected .conflito-info strong {\n  color: #ffe600;\n}\n.conflito-item-card input[type=checkbox] {\n  margin-top: 3px;\n  accent-color: #4ade80;\n  cursor: pointer;\n}\n.conflito-item-card .conflito-info {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1;\n}\n.conflito-item-card .conflito-info strong {\n  font-size: 0.82rem;\n  color: #f8fafc;\n}\n.conflito-item-card .conflito-info small {\n  font-size: 0.72rem;\n  color: #94a3b8;\n}\n.conflito-item-card .conflito-info .area-tag {\n  font-size: 0.75rem;\n  color: #4ade80;\n  font-weight: 600;\n  margin-top: 2px;\n}\n.contestacao-form {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  border-top: 1px solid rgba(46, 125, 50, 0.3);\n  padding-top: 12px;\n}\n.contestacao-form .input-label {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #cbd5e1;\n  display: block;\n  margin-bottom: 4px;\n}\n.contestacao-form .textarea-florestal {\n  width: 100%;\n  background: #07160f;\n  border: 1px solid rgba(255, 255, 255, 0.15);\n  border-radius: 6px;\n  padding: 10px;\n  color: #ffffff;\n  font-size: 0.85rem;\n  resize: vertical;\n  outline: none;\n  box-sizing: border-box;\n}\n.contestacao-form .textarea-florestal:focus {\n  border-color: #4ade80;\n  box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.15);\n}\n.contestacao-form .drawn-status-badge {\n  background: rgba(0, 191, 255, 0.15);\n  border: 1px solid #00bfff;\n  color: #00bfff;\n  font-size: 0.78rem;\n  font-weight: 600;\n  padding: 8px 12px;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.contestacao-form .drawn-status-badge mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.contestacao-form .upload-section .hidden-input {\n  display: none;\n}\n.contestacao-form .upload-section .btn-choose-files {\n  background: #07160f;\n  border: 1px dashed rgba(74, 222, 128, 0.4);\n  color: #cbd5e1;\n  padding: 10px 14px;\n  border-radius: 6px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: all 0.2s ease;\n}\n.contestacao-form .upload-section .btn-choose-files:hover {\n  border-color: #4ade80;\n  color: #ffffff;\n  background: rgba(74, 222, 128, 0.05);\n}\n.contestacao-form .upload-section .file-list {\n  list-style: none;\n  padding: 0;\n  margin: 6px 0 0 0;\n}\n.contestacao-form .upload-section .file-list .file-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: #07160f;\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  padding: 6px 10px;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  margin-bottom: 4px;\n}\n.contestacao-form .upload-section .file-list .file-item span {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: #e2e8f0;\n}\n.contestacao-form .upload-section .file-list .file-item span mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  color: #4ade80;\n}\n.contestacao-form .upload-section .file-list .file-item .btn-remove-file {\n  background: none;\n  border: none;\n  color: #ef4444;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n}\n.contestacao-form .upload-section .file-list .file-item .btn-remove-file mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.submit-btn {\n  width: 100%;\n  height: 44px;\n  background: #2e7d32 !important;\n  color: #ffffff !important;\n  font-weight: 700 !important;\n  font-size: 0.88rem !important;\n  border-radius: 8px !important;\n  cursor: pointer;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 8px !important;\n  transition: all 0.2s ease !important;\n}\n.submit-btn:hover:not(:disabled) {\n  background: #1b5e20 !important;\n  box-shadow: 0 0 12px rgba(46, 125, 50, 0.4);\n}\n.submit-btn:disabled {\n  background: rgba(255, 255, 255, 0.1) !important;\n  color: rgba(255, 255, 255, 0.3) !important;\n  cursor: not-allowed;\n}\n.map-render-column {\n  background: rgba(15, 38, 27, 0.95);\n  border: 1px solid rgba(46, 125, 50, 0.3);\n  border-radius: 12px;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  position: relative;\n  min-height: 450px;\n}\n.empty-box {\n  text-align: center;\n  color: #94a3b8;\n  font-size: 0.78rem;\n  padding: 16px;\n  font-style: italic;\n  background: rgba(7, 22, 15, 0.5);\n  border-radius: 6px;\n}\n.modal-overlay {\n  position: fixed !important;\n  top: 0 !important;\n  left: 0 !important;\n  width: 100vw !important;\n  height: 100vh !important;\n  background: rgba(0, 0, 0, 0.75) !important;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 99999 !important;\n}\n.modal-content-card {\n  background-color: #0b1f15 !important;\n  border: 1px solid rgba(46, 125, 50, 0.5) !important;\n  padding: 32px 24px !important;\n  border-radius: 12px !important;\n  width: 90% !important;\n  max-width: 450px !important;\n  max-height: 85vh !important;\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  text-align: center !important;\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.8) !important;\n  color: #e2e8f0 !important;\n  box-sizing: border-box !important;\n}\n.modal-content-card mat-icon {\n  font-size: 48px !important;\n  height: 48px !important;\n  width: 48px !important;\n  margin-bottom: 16px !important;\n}\n.modal-content-card mat-icon.success-icon {\n  color: #4ade80 !important;\n}\n.modal-content-card mat-icon.error-icon {\n  color: #ef4444 !important;\n}\n.modal-content-card h3 {\n  margin: 0 0 12px 0 !important;\n  color: #ffffff !important;\n  font-size: 1.25rem !important;\n  font-weight: 700 !important;\n}\n.modal-content-card p {\n  font-size: 0.88rem !important;\n  color: #94a3b8 !important;\n  margin-bottom: 24px !important;\n  line-height: 1.5 !important;\n  word-break: break-word !important;\n  overflow-y: auto !important;\n  max-height: 250px !important;\n  text-align: left !important;\n  width: 100% !important;\n}\n.modal-content-card .modal-actions {\n  display: flex !important;\n  justify-content: center !important;\n  width: 100% !important;\n  margin-top: auto !important;\n}\n/*# sourceMappingURL=cadastro-contestacao.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: FormBuilder }, { type: LoadingService }, { type: ContestacaoService }, { type: ChangeDetectorRef }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CadastroContestacaoComponent, { className: "CadastroContestacaoComponent", filePath: "src/app/pages/contestacoes/components/cadastro-contestacao/cadastro-contestacao.ts", lineNumber: 26 });
})();
export {
  CadastroContestacaoComponent
};
//# sourceMappingURL=chunk-HQK6HLB6.mjs.map
