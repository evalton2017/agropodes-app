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
import {
  takeUntilDestroyed
} from "./chunk-JHIDLEU5.mjs";
import "./chunk-SKUKPQEI.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-AKAQXEPG.mjs";
import {
  DefaultValueAccessor,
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
  MatButtonModule
} from "./chunk-EI4IHVXM.mjs";
import "./chunk-2DLQOQ5H.mjs";
import {
  PessoaService
} from "./chunk-JHUNV5Z3.mjs";
import "./chunk-AF4QVAWH.mjs";
import {
  CommonModule,
  DatePipe,
  DecimalPipe,
  NgClass
} from "./chunk-OF4M3TVI.mjs";
import {
  Component,
  DestroyRef,
  computed,
  inject,
  interval,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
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
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-D6EDYFVF.mjs";
import {
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// src/app/pages/financeiro/produtor/modal/ckeckout-modal/checkout-pagamento-modal.component.ts
var _forTrack0 = ($index, $item) => $item.qtd;
function CheckoutPagamentoModalComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function CheckoutPagamentoModalComponent_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.fecharModal());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function CheckoutPagamentoModalComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "mat-spinner", 7);
    \u0275\u0275elementStart(2, "p", 8);
    \u0275\u0275text(3, "Processando a transa\xE7\xE3o na adquirente...");
    \u0275\u0275elementEnd()();
  }
}
function CheckoutPagamentoModalComponent_Conditional_9_Conditional_32_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span", 17);
    \u0275\u0275text(2, "TXID Pix");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 26);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const comp_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(comp_r4.pixTxid);
  }
}
function CheckoutPagamentoModalComponent_Conditional_9_Conditional_32_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span", 17);
    \u0275\u0275text(2, "End-to-End ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 26);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const comp_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(comp_r4.pixE2eId);
  }
}
function CheckoutPagamentoModalComponent_Conditional_9_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, CheckoutPagamentoModalComponent_Conditional_9_Conditional_32_Conditional_0_Template, 5, 1, "div", 16);
    \u0275\u0275conditionalCreate(1, CheckoutPagamentoModalComponent_Conditional_9_Conditional_32_Conditional_1_Template, 5, 1, "div", 16);
  }
  if (rf & 2) {
    const comp_r4 = \u0275\u0275nextContext();
    \u0275\u0275conditional(comp_r4.pixTxid ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(comp_r4.pixE2eId ? 1 : -1);
  }
}
function CheckoutPagamentoModalComponent_Conditional_9_Conditional_33_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span", 17);
    \u0275\u0275text(2, "Cart\xE3o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 20);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const comp_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", comp_r4.bandeiraCartao, " ", comp_r4.cartaoMascarado);
  }
}
function CheckoutPagamentoModalComponent_Conditional_9_Conditional_33_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "span", 17);
    \u0275\u0275text(2, "Titular");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const comp_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(comp_r4.titularCartao);
  }
}
function CheckoutPagamentoModalComponent_Conditional_9_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, CheckoutPagamentoModalComponent_Conditional_9_Conditional_33_Conditional_0_Template, 5, 2, "div", 16);
    \u0275\u0275conditionalCreate(1, CheckoutPagamentoModalComponent_Conditional_9_Conditional_33_Conditional_1_Template, 5, 1, "div", 16);
  }
  if (rf & 2) {
    const comp_r4 = \u0275\u0275nextContext();
    \u0275\u0275conditional(comp_r4.cartaoMascarado ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(comp_r4.titularCartao ? 1 : -1);
  }
}
function CheckoutPagamentoModalComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 9)(2, "div", 10)(3, "mat-icon");
    \u0275\u0275text(4, "verified");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "h2");
    \u0275\u0275text(6, "COMPROVANTE DE PAGAMENTO");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 11);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 12)(10, "span", 13);
    \u0275\u0275text(11, "VALOR TOTAL PAGO");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 14);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 15)(16, "div", 16)(17, "span", 17);
    \u0275\u0275text(18, "Status da Opera\xE7\xE3o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 18);
    \u0275\u0275element(20, "span", 19);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 16)(23, "span", 17);
    \u0275\u0275text(24, "ID Pagamento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 20);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 16)(28, "span", 17);
    \u0275\u0275text(29, "Forma de Pagamento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 21);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(32, CheckoutPagamentoModalComponent_Conditional_9_Conditional_32_Template, 2, 2)(33, CheckoutPagamentoModalComponent_Conditional_9_Conditional_33_Template, 2, 2);
    \u0275\u0275elementStart(34, "div", 16)(35, "span", 17);
    \u0275\u0275text(36, "Data/Hora Emiss\xE3o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span", 22);
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 23)(41, "button", 24);
    \u0275\u0275listener("click", function CheckoutPagamentoModalComponent_Conditional_9_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.imprimirComprovante());
    });
    \u0275\u0275elementStart(42, "mat-icon");
    \u0275\u0275text(43, "print");
    \u0275\u0275elementEnd();
    \u0275\u0275text(44, " Imprimir ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "button", 25);
    \u0275\u0275listener("click", function CheckoutPagamentoModalComponent_Conditional_9_Template_button_click_45_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.fecharModal());
    });
    \u0275\u0275text(46, " Concluir ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const comp_r4 = ctx;
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("Autentica\xE7\xE3o: ", comp_r4.codigoAutenticacao);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("R$ ", \u0275\u0275pipeBind3(14, 8, comp_r4.valorPago, "1.2-2", "pt-BR"));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", comp_r4.statusTransacao, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("#", comp_r4.idPagamento);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", comp_r4.metodoPagamento, " ", comp_r4.parcelas > 1 ? "(" + comp_r4.parcelas + "x)" : "");
    \u0275\u0275advance();
    \u0275\u0275conditional(comp_r4.metodoPagamento === "PIX" ? 32 : 33);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(39, 12, comp_r4.dataEmissao, "dd/MM/yyyy HH:mm:ss"));
  }
}
function CheckoutPagamentoModalComponent_Conditional_10_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "button", 31);
    \u0275\u0275listener("click", function CheckoutPagamentoModalComponent_Conditional_10_Conditional_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.metodoSelecionado.set("PIX"));
    });
    \u0275\u0275text(2, " PIX ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 31);
    \u0275\u0275listener("click", function CheckoutPagamentoModalComponent_Conditional_10_Conditional_0_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.metodoSelecionado.set("CREDITO"));
    });
    \u0275\u0275text(4, " CR\xC9DITO ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 31);
    \u0275\u0275listener("click", function CheckoutPagamentoModalComponent_Conditional_10_Conditional_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.metodoSelecionado.set("DEBITO"));
    });
    \u0275\u0275text(6, " D\xC9BITO ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.metodoSelecionado() === "PIX");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.metodoSelecionado() === "CREDITO");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.metodoSelecionado() === "DEBITO");
  }
}
function CheckoutPagamentoModalComponent_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 32);
    \u0275\u0275element(2, "img", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 34)(4, "span", 35);
    \u0275\u0275text(5, "Aguardando confirma\xE7\xE3o do pagamento...");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 36)(7, "mat-icon");
    \u0275\u0275text(8, "hourglass_top");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 37)(11, "span", 38);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 39);
    \u0275\u0275listener("click", function CheckoutPagamentoModalComponent_Conditional_10_Conditional_1_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copiarChavePix());
    });
    \u0275\u0275elementStart(14, "mat-icon");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r1.urlQrCodePix(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" Confirmando em ", ctx_r1.tempoRestante(), "s ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.codigoPixCopiaECola());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.copiadoSucesso() ? "check" : "content_copy");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.copiadoSucesso() ? "Copiado!" : "Copiar", " ");
  }
}
function CheckoutPagamentoModalComponent_Conditional_10_Conditional_2_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const op_r9 = ctx.$implicit;
    \u0275\u0275property("value", op_r9.qtd);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(op_r9.label);
  }
}
function CheckoutPagamentoModalComponent_Conditional_10_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 47);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutPagamentoModalComponent_Conditional_10_Conditional_2_Conditional_7_Template_select_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.parcelas, $event) || (ctx_r1.parcelas = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(1, CheckoutPagamentoModalComponent_Conditional_10_Conditional_2_Conditional_7_For_2_Template, 2, 2, "option", 48, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.parcelas);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.opcoesParcelas());
  }
}
function CheckoutPagamentoModalComponent_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29)(1, "input", 40);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutPagamentoModalComponent_Conditional_10_Conditional_2_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.numeroCartao, $event) || (ctx_r1.numeroCartao = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "input", 41);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutPagamentoModalComponent_Conditional_10_Conditional_2_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.nomeTitular, $event) || (ctx_r1.nomeTitular = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 42);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutPagamentoModalComponent_Conditional_10_Conditional_2_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.cpfTitular, $event) || (ctx_r1.cpfTitular = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 43)(5, "input", 44);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutPagamentoModalComponent_Conditional_10_Conditional_2_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.validade, $event) || (ctx_r1.validade = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 45);
    \u0275\u0275twoWayListener("ngModelChange", function CheckoutPagamentoModalComponent_Conditional_10_Conditional_2_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.cvv, $event) || (ctx_r1.cvv = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(7, CheckoutPagamentoModalComponent_Conditional_10_Conditional_2_Conditional_7_Template, 3, 1, "select", 46);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.numeroCartao);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.nomeTitular);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.cpfTitular);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.validade);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.cvv);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.metodoSelecionado() === "CREDITO" ? 7 : -1);
  }
}
function CheckoutPagamentoModalComponent_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30)(1, "button", 25);
    \u0275\u0275listener("click", function CheckoutPagamentoModalComponent_Conditional_10_Conditional_3_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmarPagamento());
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "arrow_forward");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.metodoSelecionado() === "PIX" ? "GERAR QR CODE PIX" : "PAGAR R$ " + \u0275\u0275pipeBind3(4, 1, ctx_r1.data.valor, "1.2-2", "pt-BR"));
  }
}
function CheckoutPagamentoModalComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, CheckoutPagamentoModalComponent_Conditional_10_Conditional_0_Template, 7, 6, "div", 27);
    \u0275\u0275conditionalCreate(1, CheckoutPagamentoModalComponent_Conditional_10_Conditional_1_Template, 17, 5, "div", 28);
    \u0275\u0275conditionalCreate(2, CheckoutPagamentoModalComponent_Conditional_10_Conditional_2_Template, 8, 6, "div", 29);
    \u0275\u0275conditionalCreate(3, CheckoutPagamentoModalComponent_Conditional_10_Conditional_3_Template, 7, 5, "div", 30);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r1.pixGerado() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.metodoSelecionado() === "PIX" && ctx_r1.pixGerado() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.metodoSelecionado() !== "PIX" ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.pixGerado() ? 3 : -1);
  }
}
var CheckoutPagamentoModalComponent = class _CheckoutPagamentoModalComponent {
  pagamentoService = inject(FinanceiroService);
  dialogRef = inject(MatDialogRef);
  destroyRef = inject(DestroyRef);
  data = inject(MAT_DIALOG_DATA);
  metodoSelecionado = signal("PIX", ...ngDevMode ? [{ debugName: "metodoSelecionado" }] : []);
  parcelas = signal(1, ...ngDevMode ? [{ debugName: "parcelas" }] : []);
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  comprovanteGerado = signal(null, ...ngDevMode ? [{ debugName: "comprovanteGerado" }] : []);
  // Estados do Pix
  pixGerado = signal(false, ...ngDevMode ? [{ debugName: "pixGerado" }] : []);
  tempoRestante = signal(10, ...ngDevMode ? [{ debugName: "tempoRestante" }] : []);
  codigoPixCopiaECola = signal("", ...ngDevMode ? [{ debugName: "codigoPixCopiaECola" }] : []);
  urlQrCodePix = signal("", ...ngDevMode ? [{ debugName: "urlQrCodePix" }] : []);
  copiadoSucesso = signal(false, ...ngDevMode ? [{ debugName: "copiadoSucesso" }] : []);
  timerSubscription;
  // Formulário do Cartão
  numeroCartao = "";
  nomeTitular = "";
  cpfTitular = "";
  validade = "";
  cvv = "";
  bandeira = "VISA";
  opcoesParcelas = computed(() => {
    const valorTotal = this.data?.valor || 0;
    const lista = [];
    for (let i = 1; i <= 5; i++) {
      const valorParcela = valorTotal / i;
      lista.push({
        qtd: i,
        label: `${i}x de R$ ${valorParcela.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${i === 1 ? "\xE0 vista" : "sem juros"}`
      });
    }
    return lista;
  }, ...ngDevMode ? [{ debugName: "opcoesParcelas" }] : []);
  confirmarPagamento() {
    if (this.metodoSelecionado() === "PIX" && !this.pixGerado()) {
      this.iniciarFluxoPix();
      return;
    }
    this.executarProcessamentoPagamento();
  }
  iniciarFluxoPix() {
    this.loading.set(true);
    const payloadPix = `00020126580014BR.GOV.BCB.PIX0136tx-${this.data.idPagamento}-${Date.now()}5204000053039865405${this.data.valor.toFixed(2)}5802BR5913AGROPRODES6008BRASILIA62070503***63041D2E`;
    this.codigoPixCopiaECola.set(payloadPix);
    this.urlQrCodePix.set(`https://quickchart.io/qr?text=${encodeURIComponent(payloadPix)}&size=220`);
    this.loading.set(false);
    this.pixGerado.set(true);
    this.tempoRestante.set(10);
    this.timerSubscription = interval(1e3).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      const atual = this.tempoRestante();
      if (atual > 1) {
        this.tempoRestante.set(atual - 1);
      } else {
        this.pararTimer();
        this.executarProcessamentoPagamento();
      }
    });
  }
  executarProcessamentoPagamento() {
    this.loading.set(true);
    const payload = __spreadValues({
      idPagamento: this.data.idPagamento,
      metodoPagamento: this.metodoSelecionado(),
      parcelas: this.metodoSelecionado() === "CREDITO" ? Number(this.parcelas()) : 1
    }, this.metodoSelecionado() !== "PIX" && {
      dadosCartao: {
        numero: this.numeroCartao,
        nomeTitular: this.nomeTitular,
        cpfTitular: this.cpfTitular,
        validade: this.validade,
        cvv: this.cvv,
        bandeira: this.bandeira
      }
    });
    this.pagamentoService.processarPagamento(payload).subscribe({
      next: (comprovante) => {
        this.loading.set(false);
        this.comprovanteGerado.set(comprovante);
      },
      error: (err) => {
        this.loading.set(false);
        console.error("Erro ao processar pagamento:", err);
      }
    });
  }
  copiarChavePix() {
    navigator.clipboard.writeText(this.codigoPixCopiaECola());
    this.copiadoSucesso.set(true);
    setTimeout(() => this.copiadoSucesso.set(false), 2e3);
  }
  pararTimer() {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }
  imprimirComprovante() {
    window.print();
  }
  fecharModal() {
    this.pararTimer();
    this.dialogRef.close(this.comprovanteGerado());
  }
  ngOnDestroy() {
    this.pararTimer();
  }
  static \u0275fac = function CheckoutPagamentoModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CheckoutPagamentoModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CheckoutPagamentoModalComponent, selectors: [["app-checkout-pagamento-modal"]], decls: 11, vars: 3, consts: [[1, "checkout-container"], [1, "header-modal", "no-print"], [1, "sub-header"], ["type", "button", "title", "Fechar"], [1, "flex", "flex-col", "items-center", "justify-center", "py-12"], [1, "comprovante-card", "printable-area"], ["type", "button", "title", "Fechar", 3, "click"], ["diameter", "46", "color", "accent"], [1, "text-sm", "font-semibold", "text-gray-300", "mt-4"], [1, "comprovante-header"], [1, "icon-badge"], [1, "subtext"], [1, "valor-highlight-box"], [1, "valor-label"], [1, "valor-amount"], [1, "detalhes-grid"], [1, "detalhe-item"], [1, "label"], [1, "badge-status-pago"], [1, "dot"], [1, "valor", "font-mono"], [1, "valor", "text-neon", "font-bold"], [1, "valor"], [1, "actions-bar", "no-print"], [1, "btn-print", 3, "click"], [1, "btn-confirm", 3, "click"], [1, "valor", "font-mono", "text-xs"], [1, "metodos-pagamento"], [1, "painel-pix"], [1, "form-cartao"], [1, "actions-bar"], [3, "click"], [1, "qrcode-box"], ["alt", "QR Code Pix", 3, "src"], [1, "status-pix"], [1, "label-aguardando"], [1, "badge-timer"], [1, "pix-copia-cola"], [1, "chave-texto"], ["type", "button", 1, "btn-copiar", 3, "click"], ["type", "text", "placeholder", "N\xFAmero do Cart\xE3o", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Nome Impresso no Cart\xE3o", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "CPF do Titular (000.000.000-00)", 3, "ngModelChange", "ngModel"], [1, "row-2"], ["type", "text", "placeholder", "MM/AA", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "CVV", 3, "ngModelChange", "ngModel"], [1, "select-parcelas", 3, "ngModel"], [1, "select-parcelas", 3, "ngModelChange", "ngModel"], [3, "value"]], template: function CheckoutPagamentoModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h3");
      \u0275\u0275text(4, "CHECKOUT DE PAGAMENTO");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 2);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(7, CheckoutPagamentoModalComponent_Conditional_7_Template, 3, 0, "button", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(8, CheckoutPagamentoModalComponent_Conditional_8_Template, 4, 0, "div", 4)(9, CheckoutPagamentoModalComponent_Conditional_9_Template, 47, 15, "div", 5)(10, CheckoutPagamentoModalComponent_Conditional_10_Template, 4, 4);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_2_0;
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("PROCESSO #", ctx.data.idPagamento);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.loading() ? 7 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 8 : (tmp_2_0 = ctx.comprovanteGerado()) ? 9 : 10, tmp_2_0);
    }
  }, dependencies: [CommonModule, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, DecimalPipe, DatePipe], styles: [`@charset "UTF-8";



.checkout-container[_ngcontent-%COMP%] {
  background-color: #0c120c;
  color: #e0e8e0;
  padding: 28px;
  border-radius: 16px;
  font-family: "Inter", sans-serif;
  width: 100%;
  max-width: 540px;
  margin: 0 auto;
  box-sizing: border-box;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
}
.checkout-container[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}
.checkout-container[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  margin: 0;
  color: #ffffff;
  font-size: 1.25rem;
  font-weight: 700;
}
.checkout-container[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%]   .sub-header[_ngcontent-%COMP%] {
  color: #a0f025;
  font-size: 0.85rem;
  font-family: monospace;
  display: block;
  margin-top: 2px;
}
.checkout-container[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  background: transparent;
  border: none;
  color: #819482;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  border-radius: 50%;
  transition: all 0.2s ease;
}
.checkout-container[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.1);
}
.checkout-container[_ngcontent-%COMP%]   .painel-pix[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #101a11;
  padding: 24px;
  border-radius: 12px;
  border: 1px solid #1f3820;
  margin-bottom: 20px;
  box-sizing: border-box;
}
.checkout-container[_ngcontent-%COMP%]   .painel-pix[_ngcontent-%COMP%]   .qrcode-box[_ngcontent-%COMP%] {
  background-color: #ffffff;
  padding: 12px;
  border-radius: 12px;
  border: 2px solid #a0f025;
  box-shadow: 0 4px 20px rgba(160, 240, 37, 0.15);
  margin-bottom: 16px;
  display: flex;
  justify-content: center;
}
.checkout-container[_ngcontent-%COMP%]   .painel-pix[_ngcontent-%COMP%]   .qrcode-box[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {
  width: 200px;
  height: 200px;
  display: block;
}
.checkout-container[_ngcontent-%COMP%]   .painel-pix[_ngcontent-%COMP%]   .status-pix[_ngcontent-%COMP%] {
  text-align: center;
  margin-bottom: 18px;
}
.checkout-container[_ngcontent-%COMP%]   .painel-pix[_ngcontent-%COMP%]   .status-pix[_ngcontent-%COMP%]   .label-aguardando[_ngcontent-%COMP%] {
  font-size: 0.8rem;
  color: #819482;
  display: block;
  margin-bottom: 8px;
}
.checkout-container[_ngcontent-%COMP%]   .painel-pix[_ngcontent-%COMP%]   .status-pix[_ngcontent-%COMP%]   .badge-timer[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 16px;
  background-color: rgba(160, 240, 37, 0.12);
  border: 1px solid #a0f025;
  color: #a0f025;
  border-radius: 9999px;
  font-family: monospace;
  font-size: 0.85rem;
  font-weight: 700;
}
.checkout-container[_ngcontent-%COMP%]   .painel-pix[_ngcontent-%COMP%]   .status-pix[_ngcontent-%COMP%]   .badge-timer[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {
  font-size: 1.1rem;
  width: 1.1rem;
  height: 1.1rem;
}
.checkout-container[_ngcontent-%COMP%]   .painel-pix[_ngcontent-%COMP%]   .pix-copia-cola[_ngcontent-%COMP%] {
  width: 100%;
  background-color: #060b07;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid #1a2b1c;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  box-sizing: border-box;
}
.checkout-container[_ngcontent-%COMP%]   .painel-pix[_ngcontent-%COMP%]   .pix-copia-cola[_ngcontent-%COMP%]   .chave-texto[_ngcontent-%COMP%] {
  font-family: monospace;
  font-size: 0.72rem;
  color: #a3b8a4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}
.checkout-container[_ngcontent-%COMP%]   .painel-pix[_ngcontent-%COMP%]   .pix-copia-cola[_ngcontent-%COMP%]   .btn-copiar[_ngcontent-%COMP%] {
  background-color: rgba(160, 240, 37, 0.15);
  border: 1px solid #a0f025;
  color: #a0f025;
  font-weight: 700;
  font-size: 0.78rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  padding: 6px 14px;
  border-radius: 6px;
  transition: all 0.2s ease;
}
.checkout-container[_ngcontent-%COMP%]   .painel-pix[_ngcontent-%COMP%]   .pix-copia-cola[_ngcontent-%COMP%]   .btn-copiar[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {
  font-size: 1rem;
  width: 1rem;
  height: 1rem;
}
.checkout-container[_ngcontent-%COMP%]   .painel-pix[_ngcontent-%COMP%]   .pix-copia-cola[_ngcontent-%COMP%]   .btn-copiar[_ngcontent-%COMP%]:hover {
  background-color: #a0f025;
  color: #050b05;
}
.checkout-container[_ngcontent-%COMP%]   .metodos-pagamento[_ngcontent-%COMP%] {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}
.checkout-container[_ngcontent-%COMP%]   .metodos-pagamento[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  flex: 1;
  padding: 12px;
  background: #121c13;
  border: 1px solid #1f2e20;
  color: #819482;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
  font-size: 0.85rem;
  transition: all 0.2s ease;
}
.checkout-container[_ngcontent-%COMP%]   .metodos-pagamento[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {
  border-color: #a0f025;
  background: #142415;
  color: #a0f025;
  box-shadow: 0 0 12px rgba(160, 240, 37, 0.2);
}
.checkout-container[_ngcontent-%COMP%]   .form-cartao[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}
.checkout-container[_ngcontent-%COMP%]   .form-cartao[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], 
.checkout-container[_ngcontent-%COMP%]   .form-cartao[_ngcontent-%COMP%]   select.select-parcelas[_ngcontent-%COMP%] {
  background: #141f14;
  border: 1px solid #1f2e20;
  color: #fff;
  padding: 12px 14px;
  border-radius: 8px;
  outline: none;
  font-size: 0.88rem;
  transition: border-color 0.2s ease;
}
.checkout-container[_ngcontent-%COMP%]   .form-cartao[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, 
.checkout-container[_ngcontent-%COMP%]   .form-cartao[_ngcontent-%COMP%]   select.select-parcelas[_ngcontent-%COMP%]:focus {
  border-color: #a0f025;
}
.checkout-container[_ngcontent-%COMP%]   .form-cartao[_ngcontent-%COMP%]   select.select-parcelas[_ngcontent-%COMP%] {
  width: 100%;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23a0f025'%3e%3cpath d='M7 10l5 5 5-5z'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 20px;
}
.checkout-container[_ngcontent-%COMP%]   .form-cartao[_ngcontent-%COMP%]   select.select-parcelas[_ngcontent-%COMP%]   option[_ngcontent-%COMP%] {
  background-color: #121c13;
  color: #ffffff;
}
.checkout-container[_ngcontent-%COMP%]   .form-cartao[_ngcontent-%COMP%]   .row-2[_ngcontent-%COMP%] {
  display: flex;
  gap: 12px;
}
.checkout-container[_ngcontent-%COMP%]   .form-cartao[_ngcontent-%COMP%]   .row-2[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {
  flex: 1;
}
.checkout-container[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 20px;
}
.checkout-container[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   .btn-confirm[_ngcontent-%COMP%] {
  height: 46px;
  width: 100%;
  justify-content: center;
  padding: 0 24px;
  background-color: #a0f025;
  color: #050b05;
  font-weight: 800;
  font-size: 0.9rem;
  border: none;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  box-shadow: 0 0 20px rgba(160, 240, 37, 0.3);
  transition: all 0.2s ease;
}
.checkout-container[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   .btn-confirm[_ngcontent-%COMP%]:hover:not([disabled]) {
  background-color: #b5f547;
  box-shadow: 0 0 24px rgba(160, 240, 37, 0.45);
}
.comprovante-card[_ngcontent-%COMP%] {
  background: #0f170f;
  border: 1px solid #1f2e20;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}
.comprovante-card[_ngcontent-%COMP%]   .comprovante-header[_ngcontent-%COMP%] {
  text-align: center;
  margin-bottom: 20px;
}
.comprovante-card[_ngcontent-%COMP%]   .comprovante-header[_ngcontent-%COMP%]   .icon-badge[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  background: rgba(160, 240, 37, 0.1);
  border: 1px solid #a0f025;
  border-radius: 50%;
  margin-bottom: 10px;
}
.comprovante-card[_ngcontent-%COMP%]   .comprovante-header[_ngcontent-%COMP%]   .icon-badge[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {
  color: #a0f025;
  font-size: 28px;
  width: 28px;
  height: 28px;
}
.comprovante-card[_ngcontent-%COMP%]   .comprovante-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  margin: 0;
  color: #ffffff;
  font-size: 1.1rem;
  font-weight: 800;
  letter-spacing: 0.05em;
}
.comprovante-card[_ngcontent-%COMP%]   .comprovante-header[_ngcontent-%COMP%]   .subtext[_ngcontent-%COMP%] {
  font-size: 0.75rem;
  color: #819482;
  display: block;
  margin-top: 2px;
}
.comprovante-card[_ngcontent-%COMP%]   .valor-highlight-box[_ngcontent-%COMP%] {
  background: #142415;
  border: 1px solid #1f3820;
  border-radius: 8px;
  padding: 14px;
  text-align: center;
  margin-bottom: 20px;
}
.comprovante-card[_ngcontent-%COMP%]   .valor-highlight-box[_ngcontent-%COMP%]   .valor-label[_ngcontent-%COMP%] {
  display: block;
  font-size: 0.65rem;
  font-weight: 700;
  color: #819482;
  letter-spacing: 0.08em;
  margin-bottom: 4px;
}
.comprovante-card[_ngcontent-%COMP%]   .valor-highlight-box[_ngcontent-%COMP%]   .valor-amount[_ngcontent-%COMP%] {
  font-size: 1.5rem;
  font-weight: 800;
  color: #a0f025;
  letter-spacing: -0.02em;
}
.comprovante-card[_ngcontent-%COMP%]   .detalhes-grid[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-top: 1px dashed #1f2e20;
  border-bottom: 1px dashed #1f2e20;
  padding: 16px 0;
  margin-bottom: 20px;
}
.comprovante-card[_ngcontent-%COMP%]   .detalhes-grid[_ngcontent-%COMP%]   .detalhe-item[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.82rem;
}
.comprovante-card[_ngcontent-%COMP%]   .detalhes-grid[_ngcontent-%COMP%]   .detalhe-item[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {
  color: #819482;
  font-weight: 500;
}
.comprovante-card[_ngcontent-%COMP%]   .detalhes-grid[_ngcontent-%COMP%]   .detalhe-item[_ngcontent-%COMP%]   .valor[_ngcontent-%COMP%] {
  color: #ffffff;
  font-weight: 600;
  text-align: right;
}
.comprovante-card[_ngcontent-%COMP%]   .detalhes-grid[_ngcontent-%COMP%]   .detalhe-item[_ngcontent-%COMP%]   .valor.font-mono[_ngcontent-%COMP%] {
  font-family: monospace;
}
.comprovante-card[_ngcontent-%COMP%]   .detalhes-grid[_ngcontent-%COMP%]   .detalhe-item[_ngcontent-%COMP%]   .valor.text-neon[_ngcontent-%COMP%] {
  color: #a0f025;
}
.comprovante-card[_ngcontent-%COMP%]   .detalhes-grid[_ngcontent-%COMP%]   .detalhe-item[_ngcontent-%COMP%]   .badge-status-pago[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(160, 240, 37, 0.12);
  color: #a0f025;
  font-weight: 700;
  font-size: 0.75rem;
  padding: 3px 10px;
  border-radius: 9999px;
}
.comprovante-card[_ngcontent-%COMP%]   .detalhes-grid[_ngcontent-%COMP%]   .detalhe-item[_ngcontent-%COMP%]   .badge-status-pago[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {
  width: 6px;
  height: 6px;
  background-color: #a0f025;
  border-radius: 50%;
  box-shadow: 0 0 6px #a0f025;
}
.comprovante-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
.comprovante-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   .btn-print[_ngcontent-%COMP%] {
  height: 40px;
  padding: 0 18px;
  background: transparent;
  border: 1px solid #2e4530;
  color: #b5c7b6;
  font-weight: 600;
  font-size: 0.82rem;
  border-radius: 9999px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}
.comprovante-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   .btn-print[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {
  font-size: 1.05rem;
  width: 1.05rem;
  height: 1.05rem;
}
.comprovante-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   .btn-print[_ngcontent-%COMP%]:hover {
  border-color: #a0f025;
  color: #a0f025;
  background: rgba(160, 240, 37, 0.05);
}
.comprovante-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   .btn-confirm[_ngcontent-%COMP%] {
  height: 40px;
  padding: 0 24px;
  background-color: #a0f025;
  color: #050b05;
  font-weight: 800;
  font-size: 0.82rem;
  border: none;
  border-radius: 9999px;
  cursor: pointer;
  box-shadow: 0 0 16px rgba(160, 240, 37, 0.25);
  transition: all 0.2s ease;
}
.comprovante-card[_ngcontent-%COMP%]   .actions-bar[_ngcontent-%COMP%]   .btn-confirm[_ngcontent-%COMP%]:hover {
  background-color: #b5f547;
}
@media print {
  body[_ngcontent-%COMP%]   *[_ngcontent-%COMP%] {
    visibility: hidden;
  }
  .printable-area[_ngcontent-%COMP%], 
   .printable-area[_ngcontent-%COMP%]   *[_ngcontent-%COMP%] {
    visibility: visible;
  }
  .printable-area[_ngcontent-%COMP%] {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    color: #000 !important;
    background: #fff !important;
    border: 1px solid #ccc !important;
  }
  .printable-area[_ngcontent-%COMP%]   .valor-highlight-box[_ngcontent-%COMP%] {
    background: #f4f4f4 !important;
    border: 1px solid #ddd !important;
  }
  .printable-area[_ngcontent-%COMP%]   .valor-highlight-box[_ngcontent-%COMP%]   .valor-label[_ngcontent-%COMP%], 
   .printable-area[_ngcontent-%COMP%]   .valor-highlight-box[_ngcontent-%COMP%]   .valor-amount[_ngcontent-%COMP%] {
    color: #000 !important;
  }
  .printable-area[_ngcontent-%COMP%]   .detalhe-item[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {
    color: #555 !important;
  }
  .printable-area[_ngcontent-%COMP%]   .detalhe-item[_ngcontent-%COMP%]   .valor[_ngcontent-%COMP%] {
    color: #000 !important;
  }
  .no-print[_ngcontent-%COMP%] {
    display: none !important;
  }
}
/*# sourceMappingURL=checkout-pagamento-modal.component.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CheckoutPagamentoModalComponent, [{
    type: Component,
    args: [{ selector: "app-checkout-pagamento-modal", standalone: true, imports: [CommonModule, FormsModule, MatIconModule, MatProgressSpinnerModule], template: `<div class="checkout-container">\r
\r
  <!-- CABE\xC7ALHO DA MODAL -->\r
  <div class="header-modal no-print">\r
    <div>\r
      <h3>CHECKOUT DE PAGAMENTO</h3>\r
      <span class="sub-header">PROCESSO #{{ data.idPagamento }}</span>\r
    </div>\r
    @if (!loading()) {\r
      <button (click)="fecharModal()" type="button" title="Fechar">\r
        <mat-icon>close</mat-icon>\r
      </button>\r
    }\r
  </div>\r
\r
  <!-- ESTADO 1: CARREGANDO -->\r
  @if (loading()) {\r
    <div class="flex flex-col items-center justify-center py-12">\r
      <mat-spinner diameter="46" color="accent"></mat-spinner>\r
      <p class="text-sm font-semibold text-gray-300 mt-4">Processando a transa\xE7\xE3o na adquirente...</p>\r
    </div>\r
  } @else if (comprovanteGerado(); as comp) {\r
    <!-- ESTADO 2: COMPROVANTE GERADO -->\r
    <div class="comprovante-card printable-area">\r
      <div class="comprovante-header">\r
        <div class="icon-badge">\r
          <mat-icon>verified</mat-icon>\r
        </div>\r
        <h2>COMPROVANTE DE PAGAMENTO</h2>\r
        <span class="subtext">Autentica\xE7\xE3o: {{ comp.codigoAutenticacao }}</span>\r
      </div>\r
\r
      <div class="valor-highlight-box">\r
        <span class="valor-label">VALOR TOTAL PAGO</span>\r
        <span class="valor-amount">R$ {{ comp.valorPago | number:'1.2-2':'pt-BR' }}</span>\r
      </div>\r
\r
      <div class="detalhes-grid">\r
        <div class="detalhe-item">\r
          <span class="label">Status da Opera\xE7\xE3o</span>\r
          <span class="badge-status-pago">\r
            <span class="dot"></span> {{ comp.statusTransacao }}\r
          </span>\r
        </div>\r
\r
        <div class="detalhe-item">\r
          <span class="label">ID Pagamento</span>\r
          <span class="valor font-mono">#{{ comp.idPagamento }}</span>\r
        </div>\r
\r
        <div class="detalhe-item">\r
          <span class="label">Forma de Pagamento</span>\r
          <span class="valor text-neon font-bold">{{ comp.metodoPagamento }} {{ comp.parcelas > 1 ? '(' + comp.parcelas + 'x)' : '' }}</span>\r
        </div>\r
\r
        @if (comp.metodoPagamento === 'PIX') {\r
          @if (comp.pixTxid) {\r
            <div class="detalhe-item">\r
              <span class="label">TXID Pix</span>\r
              <span class="valor font-mono text-xs">{{ comp.pixTxid }}</span>\r
            </div>\r
          }\r
          @if (comp.pixE2eId) {\r
            <div class="detalhe-item">\r
              <span class="label">End-to-End ID</span>\r
              <span class="valor font-mono text-xs">{{ comp.pixE2eId }}</span>\r
            </div>\r
          }\r
        } @else {\r
          @if (comp.cartaoMascarado) {\r
            <div class="detalhe-item">\r
              <span class="label">Cart\xE3o</span>\r
              <span class="valor font-mono">{{ comp.bandeiraCartao }} {{ comp.cartaoMascarado }}</span>\r
            </div>\r
          }\r
          @if (comp.titularCartao) {\r
            <div class="detalhe-item">\r
              <span class="label">Titular</span>\r
              <span class="valor">{{ comp.titularCartao }}</span>\r
            </div>\r
          }\r
        }\r
\r
        <div class="detalhe-item">\r
          <span class="label">Data/Hora Emiss\xE3o</span>\r
          <span class="valor">{{ comp.dataEmissao | date:'dd/MM/yyyy HH:mm:ss' }}</span>\r
        </div>\r
      </div>\r
\r
      <div class="actions-bar no-print">\r
        <button (click)="imprimirComprovante()" class="btn-print">\r
          <mat-icon>print</mat-icon> Imprimir\r
        </button>\r
        <button (click)="fecharModal()" class="btn-confirm">\r
          Concluir\r
        </button>\r
      </div>\r
    </div>\r
  } @else {\r
    <!-- ESTADO 3: FORMUL\xC1RIO E SELE\xC7\xC3O -->\r
    @if (!pixGerado()) {\r
      <div class="metodos-pagamento">\r
        <button [class.active]="metodoSelecionado() === 'PIX'" (click)="metodoSelecionado.set('PIX')">\r
          PIX\r
        </button>\r
        <button [class.active]="metodoSelecionado() === 'CREDITO'" (click)="metodoSelecionado.set('CREDITO')">\r
          CR\xC9DITO\r
        </button>\r
        <button [class.active]="metodoSelecionado() === 'DEBITO'" (click)="metodoSelecionado.set('DEBITO')">\r
          D\xC9BITO\r
        </button>\r
      </div>\r
    }\r
\r
    <!-- PAINEL PIX -->\r
    @if (metodoSelecionado() === 'PIX' && pixGerado()) {\r
      <div class="painel-pix">\r
        <div class="qrcode-box">\r
          <img [src]="urlQrCodePix()" alt="QR Code Pix" />\r
        </div>\r
\r
        <div class="status-pix">\r
          <span class="label-aguardando">Aguardando confirma\xE7\xE3o do pagamento...</span>\r
          <div class="badge-timer">\r
            <mat-icon>hourglass_top</mat-icon>\r
            Confirmando em {{ tempoRestante() }}s\r
          </div>\r
        </div>\r
\r
        <div class="pix-copia-cola">\r
          <span class="chave-texto">{{ codigoPixCopiaECola() }}</span>\r
          <button (click)="copiarChavePix()" class="btn-copiar" type="button">\r
            <mat-icon>{{ copiadoSucesso() ? 'check' : 'content_copy' }}</mat-icon>\r
            {{ copiadoSucesso() ? 'Copiado!' : 'Copiar' }}\r
          </button>\r
        </div>\r
      </div>\r
    }\r
\r
    <!-- FORMUL\xC1RIO DE CART\xC3O (INCLUI CPF DO TITULAR) -->\r
    @if (metodoSelecionado() !== 'PIX') {\r
      <div class="form-cartao">\r
        <input type="text" [(ngModel)]="numeroCartao" placeholder="N\xFAmero do Cart\xE3o" />\r
        <input type="text" [(ngModel)]="nomeTitular" placeholder="Nome Impresso no Cart\xE3o" />\r
        <input type="text" [(ngModel)]="cpfTitular" placeholder="CPF do Titular (000.000.000-00)" />\r
\r
        <div class="row-2">\r
          <input type="text" [(ngModel)]="validade" placeholder="MM/AA" />\r
          <input type="text" [(ngModel)]="cvv" placeholder="CVV" />\r
        </div>\r
\r
        @if (metodoSelecionado() === 'CREDITO') {\r
          <select [(ngModel)]="parcelas" class="select-parcelas">\r
            @for (op of opcoesParcelas(); track op.qtd) {\r
              <option [value]="op.qtd">{{ op.label }}</option>\r
            }\r
          </select>\r
        }\r
      </div>\r
    }\r
\r
    <!-- BARRA DE A\xC7\xC3O -->\r
    @if (!pixGerado()) {\r
      <div class="actions-bar">\r
        <button (click)="confirmarPagamento()" class="btn-confirm">\r
          <span>{{ metodoSelecionado() === 'PIX' ? 'GERAR QR CODE PIX' : 'PAGAR R$ ' + (data.valor | number:'1.2-2':'pt-BR') }}</span>\r
          <mat-icon>arrow_forward</mat-icon>\r
        </button>\r
      </div>\r
    }\r
  }\r
\r
</div>\r
`, styles: [`@charset "UTF-8";

/* src/app/pages/financeiro/produtor/modal/ckeckout-modal/checkout-pagamento-modal.component.scss */
.checkout-container {
  background-color: #0c120c;
  color: #e0e8e0;
  padding: 28px;
  border-radius: 16px;
  font-family: "Inter", sans-serif;
  width: 100%;
  max-width: 540px;
  margin: 0 auto;
  box-sizing: border-box;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
}
.checkout-container .header-modal {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}
.checkout-container .header-modal h3 {
  margin: 0;
  color: #ffffff;
  font-size: 1.25rem;
  font-weight: 700;
}
.checkout-container .header-modal .sub-header {
  color: #a0f025;
  font-size: 0.85rem;
  font-family: monospace;
  display: block;
  margin-top: 2px;
}
.checkout-container .header-modal button {
  background: transparent;
  border: none;
  color: #819482;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  border-radius: 50%;
  transition: all 0.2s ease;
}
.checkout-container .header-modal button:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.1);
}
.checkout-container .painel-pix {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #101a11;
  padding: 24px;
  border-radius: 12px;
  border: 1px solid #1f3820;
  margin-bottom: 20px;
  box-sizing: border-box;
}
.checkout-container .painel-pix .qrcode-box {
  background-color: #ffffff;
  padding: 12px;
  border-radius: 12px;
  border: 2px solid #a0f025;
  box-shadow: 0 4px 20px rgba(160, 240, 37, 0.15);
  margin-bottom: 16px;
  display: flex;
  justify-content: center;
}
.checkout-container .painel-pix .qrcode-box img {
  width: 200px;
  height: 200px;
  display: block;
}
.checkout-container .painel-pix .status-pix {
  text-align: center;
  margin-bottom: 18px;
}
.checkout-container .painel-pix .status-pix .label-aguardando {
  font-size: 0.8rem;
  color: #819482;
  display: block;
  margin-bottom: 8px;
}
.checkout-container .painel-pix .status-pix .badge-timer {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 16px;
  background-color: rgba(160, 240, 37, 0.12);
  border: 1px solid #a0f025;
  color: #a0f025;
  border-radius: 9999px;
  font-family: monospace;
  font-size: 0.85rem;
  font-weight: 700;
}
.checkout-container .painel-pix .status-pix .badge-timer mat-icon {
  font-size: 1.1rem;
  width: 1.1rem;
  height: 1.1rem;
}
.checkout-container .painel-pix .pix-copia-cola {
  width: 100%;
  background-color: #060b07;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid #1a2b1c;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  box-sizing: border-box;
}
.checkout-container .painel-pix .pix-copia-cola .chave-texto {
  font-family: monospace;
  font-size: 0.72rem;
  color: #a3b8a4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}
.checkout-container .painel-pix .pix-copia-cola .btn-copiar {
  background-color: rgba(160, 240, 37, 0.15);
  border: 1px solid #a0f025;
  color: #a0f025;
  font-weight: 700;
  font-size: 0.78rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  padding: 6px 14px;
  border-radius: 6px;
  transition: all 0.2s ease;
}
.checkout-container .painel-pix .pix-copia-cola .btn-copiar mat-icon {
  font-size: 1rem;
  width: 1rem;
  height: 1rem;
}
.checkout-container .painel-pix .pix-copia-cola .btn-copiar:hover {
  background-color: #a0f025;
  color: #050b05;
}
.checkout-container .metodos-pagamento {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}
.checkout-container .metodos-pagamento button {
  flex: 1;
  padding: 12px;
  background: #121c13;
  border: 1px solid #1f2e20;
  color: #819482;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
  font-size: 0.85rem;
  transition: all 0.2s ease;
}
.checkout-container .metodos-pagamento button.active {
  border-color: #a0f025;
  background: #142415;
  color: #a0f025;
  box-shadow: 0 0 12px rgba(160, 240, 37, 0.2);
}
.checkout-container .form-cartao {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}
.checkout-container .form-cartao input,
.checkout-container .form-cartao select.select-parcelas {
  background: #141f14;
  border: 1px solid #1f2e20;
  color: #fff;
  padding: 12px 14px;
  border-radius: 8px;
  outline: none;
  font-size: 0.88rem;
  transition: border-color 0.2s ease;
}
.checkout-container .form-cartao input:focus,
.checkout-container .form-cartao select.select-parcelas:focus {
  border-color: #a0f025;
}
.checkout-container .form-cartao select.select-parcelas {
  width: 100%;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23a0f025'%3e%3cpath d='M7 10l5 5 5-5z'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 20px;
}
.checkout-container .form-cartao select.select-parcelas option {
  background-color: #121c13;
  color: #ffffff;
}
.checkout-container .form-cartao .row-2 {
  display: flex;
  gap: 12px;
}
.checkout-container .form-cartao .row-2 input {
  flex: 1;
}
.checkout-container .actions-bar {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 20px;
}
.checkout-container .actions-bar .btn-confirm {
  height: 46px;
  width: 100%;
  justify-content: center;
  padding: 0 24px;
  background-color: #a0f025;
  color: #050b05;
  font-weight: 800;
  font-size: 0.9rem;
  border: none;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  box-shadow: 0 0 20px rgba(160, 240, 37, 0.3);
  transition: all 0.2s ease;
}
.checkout-container .actions-bar .btn-confirm:hover:not([disabled]) {
  background-color: #b5f547;
  box-shadow: 0 0 24px rgba(160, 240, 37, 0.45);
}
.comprovante-card {
  background: #0f170f;
  border: 1px solid #1f2e20;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}
.comprovante-card .comprovante-header {
  text-align: center;
  margin-bottom: 20px;
}
.comprovante-card .comprovante-header .icon-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  background: rgba(160, 240, 37, 0.1);
  border: 1px solid #a0f025;
  border-radius: 50%;
  margin-bottom: 10px;
}
.comprovante-card .comprovante-header .icon-badge mat-icon {
  color: #a0f025;
  font-size: 28px;
  width: 28px;
  height: 28px;
}
.comprovante-card .comprovante-header h2 {
  margin: 0;
  color: #ffffff;
  font-size: 1.1rem;
  font-weight: 800;
  letter-spacing: 0.05em;
}
.comprovante-card .comprovante-header .subtext {
  font-size: 0.75rem;
  color: #819482;
  display: block;
  margin-top: 2px;
}
.comprovante-card .valor-highlight-box {
  background: #142415;
  border: 1px solid #1f3820;
  border-radius: 8px;
  padding: 14px;
  text-align: center;
  margin-bottom: 20px;
}
.comprovante-card .valor-highlight-box .valor-label {
  display: block;
  font-size: 0.65rem;
  font-weight: 700;
  color: #819482;
  letter-spacing: 0.08em;
  margin-bottom: 4px;
}
.comprovante-card .valor-highlight-box .valor-amount {
  font-size: 1.5rem;
  font-weight: 800;
  color: #a0f025;
  letter-spacing: -0.02em;
}
.comprovante-card .detalhes-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-top: 1px dashed #1f2e20;
  border-bottom: 1px dashed #1f2e20;
  padding: 16px 0;
  margin-bottom: 20px;
}
.comprovante-card .detalhes-grid .detalhe-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.82rem;
}
.comprovante-card .detalhes-grid .detalhe-item .label {
  color: #819482;
  font-weight: 500;
}
.comprovante-card .detalhes-grid .detalhe-item .valor {
  color: #ffffff;
  font-weight: 600;
  text-align: right;
}
.comprovante-card .detalhes-grid .detalhe-item .valor.font-mono {
  font-family: monospace;
}
.comprovante-card .detalhes-grid .detalhe-item .valor.text-neon {
  color: #a0f025;
}
.comprovante-card .detalhes-grid .detalhe-item .badge-status-pago {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(160, 240, 37, 0.12);
  color: #a0f025;
  font-weight: 700;
  font-size: 0.75rem;
  padding: 3px 10px;
  border-radius: 9999px;
}
.comprovante-card .detalhes-grid .detalhe-item .badge-status-pago .dot {
  width: 6px;
  height: 6px;
  background-color: #a0f025;
  border-radius: 50%;
  box-shadow: 0 0 6px #a0f025;
}
.comprovante-card .actions-bar {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
.comprovante-card .actions-bar .btn-print {
  height: 40px;
  padding: 0 18px;
  background: transparent;
  border: 1px solid #2e4530;
  color: #b5c7b6;
  font-weight: 600;
  font-size: 0.82rem;
  border-radius: 9999px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}
.comprovante-card .actions-bar .btn-print mat-icon {
  font-size: 1.05rem;
  width: 1.05rem;
  height: 1.05rem;
}
.comprovante-card .actions-bar .btn-print:hover {
  border-color: #a0f025;
  color: #a0f025;
  background: rgba(160, 240, 37, 0.05);
}
.comprovante-card .actions-bar .btn-confirm {
  height: 40px;
  padding: 0 24px;
  background-color: #a0f025;
  color: #050b05;
  font-weight: 800;
  font-size: 0.82rem;
  border: none;
  border-radius: 9999px;
  cursor: pointer;
  box-shadow: 0 0 16px rgba(160, 240, 37, 0.25);
  transition: all 0.2s ease;
}
.comprovante-card .actions-bar .btn-confirm:hover {
  background-color: #b5f547;
}
@media print {
  body * {
    visibility: hidden;
  }
  .printable-area,
  .printable-area * {
    visibility: visible;
  }
  .printable-area {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    color: #000 !important;
    background: #fff !important;
    border: 1px solid #ccc !important;
  }
  .printable-area .valor-highlight-box {
    background: #f4f4f4 !important;
    border: 1px solid #ddd !important;
  }
  .printable-area .valor-highlight-box .valor-label,
  .printable-area .valor-highlight-box .valor-amount {
    color: #000 !important;
  }
  .printable-area .detalhe-item .label {
    color: #555 !important;
  }
  .printable-area .detalhe-item .valor {
    color: #000 !important;
  }
  .no-print {
    display: none !important;
  }
}
/*# sourceMappingURL=checkout-pagamento-modal.component.css.map */
`] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CheckoutPagamentoModalComponent, { className: "CheckoutPagamentoModalComponent", filePath: "src/app/pages/financeiro/produtor/modal/ckeckout-modal/checkout-pagamento-modal.component.ts", lineNumber: 20 });
})();

// src/app/pages/financeiro/produtor/pagamento-produtor.component/pagamento-produtor.component.ts
var _forTrack02 = ($index, $item) => $item.idPagamento;
function PagamentoProdutorComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "mat-spinner", 12);
    \u0275\u0275elementEnd();
  }
}
function PagamentoProdutorComponent_For_35_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function PagamentoProdutorComponent_For_35_Conditional_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const item_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.abrirModalPagamento(item_r2));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "credit_score");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Pagar ");
    \u0275\u0275elementEnd();
  }
}
function PagamentoProdutorComponent_For_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 14);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td")(14, "span", 15);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td", 11);
    \u0275\u0275conditionalCreate(17, PagamentoProdutorComponent_For_35_Conditional_17_Template, 4, 0, "button", 16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.codigoTransacao || "N/A");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.tipoPagamento);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.descricao);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("R$ ", \u0275\u0275pipeBind3(9, 8, item_r2.valor, "1.2-2", "pt-BR"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 12, item_r2.dataVencimento, "dd/MM/yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r2.obterClasseBadge(item_r2.statusPagamento));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r2.statusPagamento, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r2.statusPagamento === "PENDENTE" ? 17 : -1);
  }
}
var PagamentoProdutorComponent = class _PagamentoProdutorComponent {
  financeiroService = inject(FinanceiroService);
  pessoaService = inject(PessoaService);
  dialog = inject(MatDialog);
  pagamentos = signal([], ...ngDevMode ? [{ debugName: "pagamentos" }] : []);
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  filtroStatus = "";
  idProdutorLogado = this.pessoaService.idProdutorLogado;
  ngOnInit() {
    this.carregarPagamentos();
  }
  carregarPagamentos() {
    const idProdutor = this.idProdutorLogado();
    if (!idProdutor)
      return;
    this.carregando.set(true);
    this.financeiroService.listarPagamentosProdutor(idProdutor, this.filtroStatus).subscribe({
      next: (dados) => {
        this.pagamentos.set(dados);
        this.carregando.set(false);
      },
      error: (err) => {
        console.error("Erro ao buscar pagamentos:", err);
        this.carregando.set(false);
      }
    });
  }
  // ABERTURA DO MODAL VIA MATDIALOG PASSANDO ID E VALOR
  abrirModalPagamento(item) {
    const dialogRef = this.dialog.open(CheckoutPagamentoModalComponent, {
      width: "520px",
      data: {
        idPagamento: item.idPagamento,
        valor: item.valor
      },
      disableClose: true
      // Impede fechar clicando fora durante o pagamento
    });
    dialogRef.afterClosed().subscribe((comprovante) => {
      if (comprovante) {
        this.carregarPagamentos();
      }
    });
  }
  obterClasseBadge(status) {
    switch (status?.toUpperCase()) {
      case "PAGO":
        return "dot-concluido";
      case "PENDENTE":
        return "dot-andamento";
      default:
        return "dot-nao-conforme";
    }
  }
  static \u0275fac = function PagamentoProdutorComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PagamentoProdutorComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PagamentoProdutorComponent, selectors: [["app-pagamento-produtor"]], decls: 36, vars: 2, consts: [[1, "dashboard-card", "main-pagamentos-card"], [1, "ia-loading-overlay"], [1, "card-header", "flex", "justify-between", "items-center", "mb-4"], [1, "card-title-custom"], [1, "subtext"], [1, "select-status", 3, "ngModelChange", "change", "ngModel"], ["value", ""], ["value", "PENDENTE"], ["value", "PAGO"], [1, "table-responsive-wrapper"], [1, "dashboard-table"], [1, "text-center"], ["diameter", "35"], [1, "font-mono"], [1, "text-emerald-400", "font-bold"], [1, "badge", 3, "ngClass"], [1, "btn-pagar"], [1, "btn-pagar", 3, "click"]], template: function PagamentoProdutorComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, PagamentoProdutorComponent_Conditional_1_Template, 2, 0, "div", 1);
      \u0275\u0275elementStart(2, "div", 2)(3, "div")(4, "h3", 3);
      \u0275\u0275text(5, "Meus Pagamentos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "span", 4);
      \u0275\u0275text(7, "Faturas e taxas pendentes de regulariza\xE7\xE3o");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "select", 5);
      \u0275\u0275twoWayListener("ngModelChange", function PagamentoProdutorComponent_Template_select_ngModelChange_8_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filtroStatus, $event) || (ctx.filtroStatus = $event);
        return $event;
      });
      \u0275\u0275listener("change", function PagamentoProdutorComponent_Template_select_change_8_listener() {
        return ctx.carregarPagamentos();
      });
      \u0275\u0275elementStart(9, "option", 6);
      \u0275\u0275text(10, "Todos os Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "option", 7);
      \u0275\u0275text(12, "Pendente");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "option", 8);
      \u0275\u0275text(14, "Pago");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(15, "div", 9)(16, "table", 10)(17, "thead")(18, "tr")(19, "th");
      \u0275\u0275text(20, "C\xF3d. Transa\xE7\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "th");
      \u0275\u0275text(22, "Tipo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "th");
      \u0275\u0275text(24, "Descri\xE7\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "th");
      \u0275\u0275text(26, "Valor");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "th");
      \u0275\u0275text(28, "Vencimento");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "th");
      \u0275\u0275text(30, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "th", 11);
      \u0275\u0275text(32, "A\xE7\xE3o");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(33, "tbody");
      \u0275\u0275repeaterCreate(34, PagamentoProdutorComponent_For_35_Template, 18, 15, "tr", null, _forTrack02);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.carregando() ? 1 : -1);
      \u0275\u0275advance(7);
      \u0275\u0275twoWayProperty("ngModel", ctx.filtroStatus);
      \u0275\u0275advance(26);
      \u0275\u0275repeater(ctx.pagamentos());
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
    MatIconModule,
    MatIcon,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    MatDialogModule,
    DecimalPipe,
    DatePipe
  ], styles: ["\n\n.main-pagamentos-card[_ngcontent-%COMP%] {\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 12px !important;\n  padding: 20px !important;\n  position: relative !important;\n}\n.main-pagamentos-card[_ngcontent-%COMP%]   .subtext[_ngcontent-%COMP%] {\n  font-size: 12px !important;\n  color: #94a3b8 !important;\n  display: block !important;\n  margin-top: 2px !important;\n}\n.select-status[_ngcontent-%COMP%] {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #f1f5f9 !important;\n  padding: 8px 12px !important;\n  border-radius: 6px !important;\n  font-size: 12.5px !important;\n  outline: none !important;\n}\n.select-status[_ngcontent-%COMP%]:focus {\n  border-color: #4ade80 !important;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%] {\n  max-height: 420px !important;\n  overflow-y: auto !important;\n  margin-top: 16px !important;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #0b1a10;\n}\n.table-responsive-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.dashboard-table[_ngcontent-%COMP%] {\n  width: 100% !important;\n  border-collapse: collapse !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  position: sticky !important;\n  top: 0 !important;\n  background: #112217 !important;\n  color: #86efac !important;\n  font-size: 11px !important;\n  text-transform: uppercase !important;\n  padding: 12px 10px !important;\n  border-bottom: 2px solid #1e3827 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 12px 10px !important;\n  border-bottom: 1px solid #183321 !important;\n  color: #e2e8f0 !important;\n  font-size: 13px !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: #162c1e !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .td-valor[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  padding: 3px 10px !important;\n  border-radius: 6px !important;\n  font-size: 11px !important;\n  font-weight: 800 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.dot-concluido[_ngcontent-%COMP%] {\n  background: #14532d !important;\n  color: #86efac !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.dot-andamento[_ngcontent-%COMP%] {\n  background: #78350f !important;\n  color: #fde68a !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .badge.dot-nao-conforme[_ngcontent-%COMP%] {\n  background: #881337 !important;\n  color: #fecdd3 !important;\n}\n.dashboard-table[_ngcontent-%COMP%]   .btn-mock-mq[_ngcontent-%COMP%] {\n  border-color: #1e3827 !important;\n  color: #4ade80 !important;\n  font-size: 11px !important;\n}\n.icon-green[_ngcontent-%COMP%] {\n  color: #4ade80 !important;\n}\n.ia-loading-overlay[_ngcontent-%COMP%] {\n  position: absolute !important;\n  inset: 0 !important;\n  background: rgba(17, 34, 23, 0.85) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 10 !important;\n}\n.btn-pagar[_ngcontent-%COMP%] {\n  height: 32px !important;\n  background-color: #166534 !important;\n  color: #ffffff !important;\n  border: 1px solid #22c55e !important;\n  border-radius: 6px !important;\n  padding: 0 12px !important;\n  font-size: 12px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 6px !important;\n  transition: all 0.2s ease-in-out !important;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2) !important;\n}\n.btn-pagar[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n  line-height: 16px !important;\n  color: #4ade80 !important;\n}\n.btn-pagar[_ngcontent-%COMP%]:hover {\n  background-color: #15803d !important;\n  border-color: #4ade80 !important;\n  box-shadow: 0 0 8px rgba(74, 222, 128, 0.3) !important;\n  transform: translateY(-1px) !important;\n}\n.btn-pagar[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  color: #ffffff !important;\n}\n.btn-pagar[_ngcontent-%COMP%]:active {\n  transform: translateY(0) !important;\n}\n/*# sourceMappingURL=pagamento-produtor.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PagamentoProdutorComponent, [{
    type: Component,
    args: [{ selector: "app-pagamento-produtor", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatIconModule,
      MatButtonModule,
      MatProgressSpinnerModule,
      MatDialogModule
      // 🟢 MANTÉM APENAS O MATDIALOGMODULE AQUI
    ], template: `<div class="dashboard-card main-pagamentos-card">\r
  @if (carregando()) {\r
    <div class="ia-loading-overlay">\r
      <mat-spinner diameter="35"></mat-spinner>\r
    </div>\r
  }\r
\r
  <div class="card-header flex justify-between items-center mb-4">\r
    <div>\r
      <h3 class="card-title-custom">Meus Pagamentos</h3>\r
      <span class="subtext">Faturas e taxas pendentes de regulariza\xE7\xE3o</span>\r
    </div>\r
\r
    <select [(ngModel)]="filtroStatus" (change)="carregarPagamentos()" class="select-status">\r
      <option value="">Todos os Status</option>\r
      <option value="PENDENTE">Pendente</option>\r
      <option value="PAGO">Pago</option>\r
    </select>\r
  </div>\r
\r
  <div class="table-responsive-wrapper">\r
    <table class="dashboard-table">\r
      <thead>\r
      <tr>\r
        <th>C\xF3d. Transa\xE7\xE3o</th>\r
        <th>Tipo</th>\r
        <th>Descri\xE7\xE3o</th>\r
        <th>Valor</th>\r
        <th>Vencimento</th>\r
        <th>Status</th>\r
        <th class="text-center">A\xE7\xE3o</th>\r
      </tr>\r
      </thead>\r
      <tbody>\r
        @for (item of pagamentos(); track item.idPagamento) {\r
          <tr>\r
            <td class="font-mono">{{ item.codigoTransacao || 'N/A' }}</td>\r
            <td>{{ item.tipoPagamento }}</td>\r
            <td>{{ item.descricao }}</td>\r
            <td class="text-emerald-400 font-bold">R$ {{ item.valor | number:'1.2-2':'pt-BR' }}</td>\r
            <td>{{ item.dataVencimento | date:'dd/MM/yyyy' }}</td>\r
            <td>\r
              <span class="badge" [ngClass]="obterClasseBadge(item.statusPagamento)">\r
                {{ item.statusPagamento }}\r
              </span>\r
            </td>\r
            <td class="text-center">\r
              @if (item.statusPagamento === 'PENDENTE') {\r
                <button class="btn-pagar" (click)="abrirModalPagamento(item)">\r
                  <mat-icon>credit_score</mat-icon> Pagar\r
                </button>\r
              }\r
            </td>\r
          </tr>\r
        }\r
      </tbody>\r
    </table>\r
  </div>\r
</div>\r
`, styles: ["/* src/app/pages/financeiro/produtor/pagamento-produtor.component/pagamento-produtor.component.scss */\n.main-pagamentos-card {\n  background: #112217 !important;\n  border: 1px solid #1e3827 !important;\n  border-radius: 12px !important;\n  padding: 20px !important;\n  position: relative !important;\n}\n.main-pagamentos-card .subtext {\n  font-size: 12px !important;\n  color: #94a3b8 !important;\n  display: block !important;\n  margin-top: 2px !important;\n}\n.select-status {\n  background: #0b1a10 !important;\n  border: 1px solid #1e3827 !important;\n  color: #f1f5f9 !important;\n  padding: 8px 12px !important;\n  border-radius: 6px !important;\n  font-size: 12.5px !important;\n  outline: none !important;\n}\n.select-status:focus {\n  border-color: #4ade80 !important;\n}\n.table-responsive-wrapper {\n  max-height: 420px !important;\n  overflow-y: auto !important;\n  margin-top: 16px !important;\n}\n.table-responsive-wrapper::-webkit-scrollbar {\n  width: 6px;\n}\n.table-responsive-wrapper::-webkit-scrollbar-track {\n  background: #0b1a10;\n}\n.table-responsive-wrapper::-webkit-scrollbar-thumb {\n  background: #1e3827;\n  border-radius: 4px;\n}\n.dashboard-table {\n  width: 100% !important;\n  border-collapse: collapse !important;\n}\n.dashboard-table th {\n  position: sticky !important;\n  top: 0 !important;\n  background: #112217 !important;\n  color: #86efac !important;\n  font-size: 11px !important;\n  text-transform: uppercase !important;\n  padding: 12px 10px !important;\n  border-bottom: 2px solid #1e3827 !important;\n}\n.dashboard-table td {\n  padding: 12px 10px !important;\n  border-bottom: 1px solid #183321 !important;\n  color: #e2e8f0 !important;\n  font-size: 13px !important;\n}\n.dashboard-table tr:hover td {\n  background: #162c1e !important;\n}\n.dashboard-table .td-valor {\n  color: #4ade80 !important;\n}\n.dashboard-table .badge {\n  padding: 3px 10px !important;\n  border-radius: 6px !important;\n  font-size: 11px !important;\n  font-weight: 800 !important;\n}\n.dashboard-table .badge.dot-concluido {\n  background: #14532d !important;\n  color: #86efac !important;\n}\n.dashboard-table .badge.dot-andamento {\n  background: #78350f !important;\n  color: #fde68a !important;\n}\n.dashboard-table .badge.dot-nao-conforme {\n  background: #881337 !important;\n  color: #fecdd3 !important;\n}\n.dashboard-table .btn-mock-mq {\n  border-color: #1e3827 !important;\n  color: #4ade80 !important;\n  font-size: 11px !important;\n}\n.icon-green {\n  color: #4ade80 !important;\n}\n.ia-loading-overlay {\n  position: absolute !important;\n  inset: 0 !important;\n  background: rgba(17, 34, 23, 0.85) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  z-index: 10 !important;\n}\n.btn-pagar {\n  height: 32px !important;\n  background-color: #166534 !important;\n  color: #ffffff !important;\n  border: 1px solid #22c55e !important;\n  border-radius: 6px !important;\n  padding: 0 12px !important;\n  font-size: 12px !important;\n  font-weight: 700 !important;\n  cursor: pointer !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 6px !important;\n  transition: all 0.2s ease-in-out !important;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2) !important;\n}\n.btn-pagar mat-icon {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n  line-height: 16px !important;\n  color: #4ade80 !important;\n}\n.btn-pagar:hover {\n  background-color: #15803d !important;\n  border-color: #4ade80 !important;\n  box-shadow: 0 0 8px rgba(74, 222, 128, 0.3) !important;\n  transform: translateY(-1px) !important;\n}\n.btn-pagar:hover mat-icon {\n  color: #ffffff !important;\n}\n.btn-pagar:active {\n  transform: translateY(0) !important;\n}\n/*# sourceMappingURL=pagamento-produtor.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PagamentoProdutorComponent, { className: "PagamentoProdutorComponent", filePath: "src/app/pages/financeiro/produtor/pagamento-produtor.component/pagamento-produtor.component.ts", lineNumber: 28 });
})();
export {
  PagamentoProdutorComponent
};
//# sourceMappingURL=chunk-32M2OOTH.mjs.map
