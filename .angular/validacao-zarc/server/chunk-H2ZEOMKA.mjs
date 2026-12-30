import './polyfills.server.mjs';
import {
  takeUntilDestroyed
} from "./chunk-BEPBGJMS.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UGNRRCAS.mjs";
import {
  GlebaService
} from "./chunk-IIMJ7CYE.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-YTIJEWFR.mjs";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-EZIPWNBP.mjs";
import "./chunk-X37ZZTG6.mjs";
import {
  PessoaService
} from "./chunk-YMY4YLBL.mjs";
import "./chunk-AF4QVAWH.mjs";
import {
  CommonModule,
  DecimalPipe,
  HttpClient,
  NgClass,
  SlicePipe
} from "./chunk-TNGPTFJL.mjs";
import {
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  Output,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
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
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-TNOAQXMK.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/produtor/gleba-analise/gleba-analise.ts
var _c0 = (a0) => ({ "red-focus-border": a0 });
var _c1 = (a0) => ({ "color-red": a0 });
function GlebaAnaliseComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "mat-spinner", 2);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Buscando assinaturas digitais do livro-raz\xE3o...");
    \u0275\u0275elementEnd()();
  }
}
function GlebaAnaliseComponent_Conditional_2_Conditional_114_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 43)(2, "mat-icon", 44);
    \u0275\u0275text(3, "warning");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5, "Pend\xEAncias Identificadas");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 45);
    \u0275\u0275text(7);
    \u0275\u0275element(8, "br");
    \u0275\u0275elementStart(9, "strong");
    \u0275\u0275text(10, "Recomenda\xE7\xE3o:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 46)(13, "button", 47)(14, "mat-icon");
    \u0275\u0275text(15, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17, "Ver detalhes");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "button", 48);
    \u0275\u0275listener("click", function GlebaAnaliseComponent_Conditional_2_Conditional_114_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.dispararVoltar());
    });
    \u0275\u0275elementStart(19, "mat-icon");
    \u0275\u0275text(20, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275text(21, " Voltar para a lista ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const dados_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", dados_r2.pendencias.descricao, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", dados_r2.pendencias.recomendacao, " ");
  }
}
function GlebaAnaliseComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div", 5)(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 6);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 7)(8, "button", 8)(9, "span", 9);
    \u0275\u0275text(10, "Ver detalhes completos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-icon");
    \u0275\u0275text(12, "open_in_new");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 10)(14, "mat-icon");
    \u0275\u0275text(15, "expand_more");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(16, "div", 11)(17, "div", 12)(18, "mat-icon", 13);
    \u0275\u0275text(19, "layers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 14)(21, "span", 15);
    \u0275\u0275text(22, "CAR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 16)(24, "span", 17);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "mat-icon", 18);
    \u0275\u0275listener("click", function GlebaAnaliseComponent_Conditional_2_Template_mat_icon_click_26_listener() {
      const dados_r2 = \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.copiarTexto(dados_r2.codigoCar));
    });
    \u0275\u0275text(27, "content_copy");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(28, "div", 12)(29, "mat-icon", 13);
    \u0275\u0275text(30, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 14)(32, "span", 15);
    \u0275\u0275text(33, "Munic\xEDpio");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span", 19);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 12)(37, "mat-icon", 13);
    \u0275\u0275text(38, "agriculture");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 14)(40, "span", 15);
    \u0275\u0275text(41, "Cultura");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span", 19);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(44, "div", 12)(45, "mat-icon", 13);
    \u0275\u0275text(46, "aspect_ratio");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "div", 14)(48, "span", 15);
    \u0275\u0275text(49, "\xC1rea (ha)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "span", 19);
    \u0275\u0275text(51);
    \u0275\u0275pipe(52, "number");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(53, "p", 20);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div", 21)(56, "h3");
    \u0275\u0275text(57, "Esteira de Valida\xE7\xF5es");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div", 22)(59, "div", 23)(60, "mat-icon", 24);
    \u0275\u0275text(61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "span", 25);
    \u0275\u0275text(63, "Geometria");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "span", 26);
    \u0275\u0275text(65);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(66, "div", 27);
    \u0275\u0275elementStart(67, "div", 23)(68, "mat-icon", 24);
    \u0275\u0275text(69);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "span", 25);
    \u0275\u0275text(71, "Consulta CAR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "span", 26);
    \u0275\u0275text(73);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(74, "div", 27);
    \u0275\u0275elementStart(75, "div", 23)(76, "mat-icon", 24);
    \u0275\u0275text(77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "span", 25);
    \u0275\u0275text(79, "Ambiental");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "span", 26);
    \u0275\u0275text(81);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(82, "div", 27);
    \u0275\u0275elementStart(83, "div", 23)(84, "mat-icon", 24);
    \u0275\u0275text(85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "span", 25);
    \u0275\u0275text(87, "Cultura IA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "span", 26);
    \u0275\u0275text(89);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(90, "div", 27);
    \u0275\u0275elementStart(91, "div", 23)(92, "mat-icon", 24);
    \u0275\u0275text(93);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "span", 25);
    \u0275\u0275text(95, "ZARC");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "span", 26);
    \u0275\u0275text(97);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(98, "div", 27);
    \u0275\u0275elementStart(99, "div", 23)(100, "mat-icon", 24);
    \u0275\u0275text(101);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(102, "span", 25);
    \u0275\u0275text(103, "Produtividade IA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "span", 26);
    \u0275\u0275text(105);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(106, "div", 27);
    \u0275\u0275elementStart(107, "div", 23)(108, "mat-icon", 24);
    \u0275\u0275text(109);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "span", 25);
    \u0275\u0275text(111, "Atestado VMG");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(112, "span", 26);
    \u0275\u0275text(113);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(114, GlebaAnaliseComponent_Conditional_2_Conditional_114_Template, 22, 2, "div", 28);
    \u0275\u0275elementStart(115, "div", 29)(116, "h4");
    \u0275\u0275text(117, "Informa\xE7\xF5es do ZARC");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(118, "div", 30)(119, "div", 31)(120, "span", 32);
    \u0275\u0275text(121, "Portaria");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(122, "span", 33);
    \u0275\u0275text(123);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(124, "div", 31)(125, "span", 32);
    \u0275\u0275text(126, "Grupo de Risco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(127, "span", 33);
    \u0275\u0275text(128);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(129, "div", 31)(130, "span", 32);
    \u0275\u0275text(131, "Risco Admiss\xEDvel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(132, "span", 33);
    \u0275\u0275text(133);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(134, "div", 31)(135, "span", 32);
    \u0275\u0275text(136, "Janela de Plantio");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(137, "span", 33);
    \u0275\u0275text(138);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(139, "div", 34)(140, "span", 35);
    \u0275\u0275text(141, "Sua Data Estimada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(142, "span", 36);
    \u0275\u0275text(143);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(144, "div", 37)(145, "h4");
    \u0275\u0275text(146, "Resumo das An\xE1lises");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(147, "div", 38)(148, "div", 39)(149, "div", 40)(150, "mat-icon");
    \u0275\u0275text(151, "eco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(152, "span");
    \u0275\u0275text(153, "Ambiental");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(154, "span", 41);
    \u0275\u0275text(155);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(156, "p", 42);
    \u0275\u0275text(157);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(158, "div", 39)(159, "div", 40)(160, "mat-icon");
    \u0275\u0275text(161, "psychology");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(162, "span");
    \u0275\u0275text(163, "Cultura IA");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(164, "span", 41);
    \u0275\u0275text(165);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(166, "p", 42);
    \u0275\u0275text(167);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(168, "div", 39)(169, "div", 40)(170, "mat-icon");
    \u0275\u0275text(171, "trending_up");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(172, "span");
    \u0275\u0275text(173, "Produtividade IA");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(174, "span", 41);
    \u0275\u0275text(175);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(176, "p", 42);
    \u0275\u0275text(177);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(178, "div", 39)(179, "div", 40)(180, "mat-icon");
    \u0275\u0275text(181, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(182, "span");
    \u0275\u0275text(183, "Atestado VMG");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(184, "span", 41);
    \u0275\u0275text(185);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(186, "p", 42);
    \u0275\u0275text(187);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const dados_r2 = ctx;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", dados_r2.codigo, " - ", dados_r2.nomeGleba);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", dados_r2.status.toLowerCase().replace(" ", "-"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dados_r2.status, " ");
    \u0275\u0275advance(19);
    \u0275\u0275textInterpolate(dados_r2.codigoCar);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(dados_r2.municipio);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(dados_r2.culturaDeclarada);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(52, 57, dados_r2.areaHa, "1.1-2", "pt-BR"), " ha");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\xDAltima atualiza\xE7\xE3o: ", dados_r2.ultimaAtualizacao);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", ctx_r2.obterClasseNo(dados_r2.statusPassos.geometria));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.obterIconeNo(dados_r2.statusPassos.geometria));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.obterTextoNo(dados_r2.statusPassos.geometria));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.obterClasseConector(dados_r2.statusPassos.geometria, dados_r2.statusPassos.consultaCar));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.obterClasseNo(dados_r2.statusPassos.consultaCar));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.obterIconeNo(dados_r2.statusPassos.consultaCar));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.obterTextoNo(dados_r2.statusPassos.consultaCar));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.obterClasseConector(dados_r2.statusPassos.consultaCar, dados_r2.statusPassos.ambiental));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.obterClasseNo(dados_r2.statusPassos.ambiental));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.obterIconeNo(dados_r2.statusPassos.ambiental));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.obterTextoNo(dados_r2.statusPassos.ambiental));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.obterClasseConector(dados_r2.statusPassos.ambiental, dados_r2.statusPassos.culturaIa));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.obterClasseNo(dados_r2.statusPassos.culturaIa));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.obterIconeNo(dados_r2.statusPassos.culturaIa));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.obterTextoNo(dados_r2.statusPassos.culturaIa));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.obterClasseConector(dados_r2.statusPassos.culturaIa, dados_r2.statusPassos.zarc));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.obterClasseNo(dados_r2.statusPassos.zarc));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.obterIconeNo(dados_r2.statusPassos.zarc));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.obterTextoNo(dados_r2.statusPassos.zarc));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.obterClasseConector(dados_r2.statusPassos.zarc, dados_r2.statusPassos.produtividade));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.obterClasseNo(dados_r2.statusPassos.produtividade));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.obterIconeNo(dados_r2.statusPassos.produtividade));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.obterTextoNo(dados_r2.statusPassos.produtividade));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.obterClasseConector(dados_r2.statusPassos.produtividade, dados_r2.statusPassos.atestado));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.obterClasseNo(dados_r2.statusPassos.atestado));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.obterIconeNo(dados_r2.statusPassos.atestado));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.obterTextoNo(dados_r2.statusPassos.atestado));
    \u0275\u0275advance();
    \u0275\u0275conditional(dados_r2.statusPassos.zarc === "FORA_ZARC" || dados_r2.status === "Pend\xEAncia" ? 114 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(dados_r2.informacoesZarc.portaria);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(dados_r2.informacoesZarc.grupoDeRisco);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(dados_r2.informacoesZarc.riscoAdmissivel);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(dados_r2.informacoesZarc.janelaDePlantio);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(61, _c0, dados_r2.statusPassos.zarc === "FORA_ZARC"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(63, _c1, dados_r2.statusPassos.zarc === "FORA_ZARC"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(65, _c1, dados_r2.statusPassos.zarc === "FORA_ZARC"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dados_r2.informacoesZarc.suaDataEstimada, " ");
    \u0275\u0275advance(11);
    \u0275\u0275property("ngClass", ctx_r2.obterClasseCorStatus(dados_r2.resumoAnalises.ambientalStatus));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dados_r2.resumoAnalises.ambientalStatus, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dados_r2.resumoAnalises.ambientalDesc);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", ctx_r2.obterClasseCorStatus(dados_r2.resumoAnalises.culturaIaStatus));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dados_r2.resumoAnalises.culturaIaStatus, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dados_r2.resumoAnalises.culturaIaDesc);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", ctx_r2.obterClasseCorStatus(dados_r2.resumoAnalises.produtividadeStatus));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dados_r2.resumoAnalises.produtividadeStatus, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dados_r2.resumoAnalises.produtividadeDesc);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", ctx_r2.obterClasseCorStatus(dados_r2.resumoAnalises.atestadoStatus));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dados_r2.resumoAnalises.atestadoStatus, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dados_r2.resumoAnalises.atestadoDesc);
  }
}
var GlebaAnaliseComponent = class _GlebaAnaliseComponent {
  http = inject(HttpClient);
  glebaService = inject(GlebaService);
  idGleba;
  aoVoltar = new EventEmitter();
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  gleba = signal(null, ...ngDevMode ? [{ debugName: "gleba" }] : []);
  ngOnChanges(changes) {
    if (changes["idGleba"] && this.idGleba) {
      this.carregarLaudoDetalhado();
    }
  }
  carregarLaudoDetalhado() {
    this.carregando.set(true);
    this.glebaService.obterDetalheLaudoGleba(this.idGleba).subscribe({
      next: (resposta) => {
        this.gleba.set(resposta);
        this.carregando.set(false);
      },
      error: (err) => {
        console.error("Erro ao buscar laudo detalhado da gleba:", err);
        this.carregando.set(false);
      }
    });
  }
  dispararVoltar() {
    this.aoVoltar.emit();
  }
  // MAPPER DINÂMICO PARA AS CORES DOS CARDS INFERIORES
  obterClasseCorStatus(status) {
    if (!status)
      return "text-muted";
    const s = status.toUpperCase().trim();
    switch (s) {
      case "CONFORME":
      case "APROVADO":
      case "CONDIZENTE":
      case "CONCLUIDO":
        return "text-success";
      case "DIVERGENTE":
      case "ALERTA":
      case "REVISAO_MANUAL":
        return "text-warning";
      case "REPROVADO":
      case "BLOQUEADO":
      case "FORA_ZARC":
        return "text-danger";
      default:
        return "text-muted";
    }
  }
  // OPERADORES MAPPER VISUAIS DA ESTEIRA (Sincronizados com o CSS)
  obterClasseNo(status) {
    if (!status)
      return "todo";
    switch (status.toUpperCase()) {
      case "CONCLUIDO":
        return "done";
      case "EM_ANDAMENTO":
        return "working";
      case "FORA_ZARC":
      case "DIVERGENTE":
      case "BLOQUEADO":
        return "alert-node";
      default:
        return "todo";
    }
  }
  obterIconeNo(status) {
    if (!status)
      return "radio_button_unchecked";
    switch (status.toUpperCase()) {
      case "CONCLUIDO":
        return "check_circle";
      case "EM_ANDAMENTO":
        return "schedule";
      case "FORA_ZARC":
      case "DIVERGENTE":
      case "BLOQUEADO":
        return "gpp_bad";
      default:
        return "radio_button_unchecked";
    }
  }
  obterTextoNo(status) {
    if (!status)
      return "Pendente";
    switch (status.toUpperCase()) {
      case "CONCLUIDO":
        return "Conclu\xEDdo";
      case "EM_ANDAMENTO":
        return "Em andamento";
      case "CONDIZENTE":
        return "Condizente";
      case "DIVERGENTE":
        return "Divergente";
      case "FORA_ZARC":
        return "Fora do ZARC";
      case "BLOQUEADO":
        return "Bloqueado";
      default:
        return "Pendente";
    }
  }
  obterClasseConector(statusAtual, proximoStatus) {
    if (!statusAtual || !proximoStatus)
      return "todo";
    const atual = statusAtual.toUpperCase();
    const proximo = proximoStatus.toUpperCase();
    if (["FORA_ZARC", "DIVERGENTE", "BLOQUEADO"].includes(atual) || ["FORA_ZARC", "DIVERGENTE", "BLOQUEADO"].includes(proximo)) {
      return "alert-line";
    }
    if (atual === "CONCLUIDO" && proximo === "CONCLUIDO")
      return "done";
    if (atual === "CONCLUIDO" && proximo === "EM_ANDAMENTO")
      return "in-progress";
    return "todo";
  }
  copiarTexto(texto) {
    if (texto) {
      navigator.clipboard.writeText(texto);
    }
  }
  static \u0275fac = function GlebaAnaliseComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GlebaAnaliseComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GlebaAnaliseComponent, selectors: [["app-gleba-analise"]], inputs: { idGleba: "idGleba" }, outputs: { aoVoltar: "aoVoltar" }, features: [\u0275\u0275NgOnChangesFeature], decls: 3, vars: 2, consts: [[1, "vmg-analise-container"], [1, "vmg-loading-overlay"], ["diameter", "40"], [1, "analise-header-box"], [1, "title-status-row"], [1, "title-badge-group"], [1, "status-badge", 3, "ngClass"], [1, "actions-top-flex"], ["mat-stroked-button", "", 1, "btn-detalhes"], [1, "btn-txt-desktop"], ["mat-icon-button", "", 1, "btn-expand"], [1, "meta-data-horizontal-grid"], [1, "meta-cell"], [1, "icon-slate"], [1, "cell-info"], [1, "lbl"], [1, "val", "flex-copy"], [1, "truncate-car"], [1, "copy-ic", 3, "click"], [1, "val"], [1, "timestamp-footer-label"], [1, "analise-body-card-white"], [1, "timeline-horizontal-vmg-row"], [1, "step-node", 3, "ngClass"], [1, "icon-step"], [1, "step-name"], [1, "step-status"], [1, "line-connector", 3, "ngClass"], [1, "vmg-alert-block-yellow"], [1, "vmg-zarc-table-box-wrapper"], [1, "zarc-table-row-grid"], [1, "zarc-cell"], [1, "z-lbl"], [1, "z-val"], [1, "zarc-cell", 3, "ngClass"], [1, "z-lbl", 3, "ngClass"], [1, "z-val", "font-bold", 3, "ngClass"], [1, "vmg-resumo-analises-cards-grid"], [1, "cards-sub-grid"], [1, "sub-card"], [1, "card-header-status-flex"], [1, "status-lbl", 3, "ngClass"], [1, "desc-lbl"], [1, "alert-icon-title-row"], [1, "amber-ic"], [1, "alert-msg-txt"], [1, "alert-actions-row"], ["mat-stroked-button", "", 1, "btn-ver-detalhes-alert"], ["mat-button", "", 1, "btn-voltar-mobile", 3, "click"]], template: function GlebaAnaliseComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, GlebaAnaliseComponent_Conditional_1_Template, 4, 0, "div", 1);
      \u0275\u0275conditionalCreate(2, GlebaAnaliseComponent_Conditional_2_Template, 188, 67);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_1_0;
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.carregando() ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_1_0 = ctx.gleba()) ? 2 : -1, tmp_1_0);
    }
  }, dependencies: [CommonModule, NgClass, MatIconModule, MatIcon, MatButtonModule, MatButton, MatIconButton, MatProgressSpinnerModule, MatProgressSpinner, DecimalPipe], styles: ['@charset "UTF-8";\n\n\n\n.vmg-analise-container[_ngcontent-%COMP%] {\n  width: 100%;\n  position: relative;\n  font-family: "Inter", sans-serif;\n  box-sizing: border-box;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-bottom: 1.5rem;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  position: relative;\n  width: 100%;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #1e293b;\n  margin: 0;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 3px 12px;\n  border-radius: 20px;\n  text-transform: capitalize;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .status-badge.conforme[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .status-badge.pend\\eancia[_ngcontent-%COMP%], \n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .status-badge.alerta[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .actions-top-flex[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-left: auto;\n  align-items: center;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .actions-top-flex[_ngcontent-%COMP%]   .btn-detalhes[_ngcontent-%COMP%] {\n  height: 36px;\n  border-radius: 6px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #16a34a;\n  border-color: rgba(22, 163, 74, 0.3);\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .actions-top-flex[_ngcontent-%COMP%]   .btn-expand[_ngcontent-%COMP%] {\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #475569;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .meta-data-horizontal-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 1.5rem;\n  margin-top: 1.5rem;\n  padding-top: 1.5rem;\n  border-top: 1px solid #f1f5f9;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .meta-data-horizontal-grid[_ngcontent-%COMP%]   .meta-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .meta-data-horizontal-grid[_ngcontent-%COMP%]   .meta-cell[_ngcontent-%COMP%]   .icon-slate[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: #94a3b8;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .meta-data-horizontal-grid[_ngcontent-%COMP%]   .meta-cell[_ngcontent-%COMP%]   .cell-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .meta-data-horizontal-grid[_ngcontent-%COMP%]   .meta-cell[_ngcontent-%COMP%]   .cell-info[_ngcontent-%COMP%]   .lbl[_ngcontent-%COMP%] {\n  font-size: 0.725rem;\n  color: #94a3b8;\n  font-weight: 500;\n  text-transform: uppercase;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .meta-data-horizontal-grid[_ngcontent-%COMP%]   .meta-cell[_ngcontent-%COMP%]   .cell-info[_ngcontent-%COMP%]   .val[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #334155;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .meta-data-horizontal-grid[_ngcontent-%COMP%]   .meta-cell[_ngcontent-%COMP%]   .cell-info[_ngcontent-%COMP%]   .val.flex-copy[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .meta-data-horizontal-grid[_ngcontent-%COMP%]   .meta-cell[_ngcontent-%COMP%]   .cell-info[_ngcontent-%COMP%]   .val.flex-copy[_ngcontent-%COMP%]   .copy-ic[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  color: #94a3b8;\n  cursor: pointer;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .meta-data-horizontal-grid[_ngcontent-%COMP%]   .meta-cell[_ngcontent-%COMP%]   .cell-info[_ngcontent-%COMP%]   .val.flex-copy[_ngcontent-%COMP%]   .copy-ic[_ngcontent-%COMP%]:hover {\n  color: #475569;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .timestamp-footer-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #94a3b8;\n  margin: 1rem 0 0 0;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.5rem;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  color: #1e293b;\n  margin: 0 0 1.5rem 0;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  width: 100%;\n  margin-bottom: 2rem;\n  box-sizing: border-box;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  min-width: 70px;\n  flex-shrink: 0;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node[_ngcontent-%COMP%]   .icon-step[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  margin-bottom: 4px;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node[_ngcontent-%COMP%]   .step-name[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #64748b;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node[_ngcontent-%COMP%]   .step-status[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.done[_ngcontent-%COMP%]   .icon-step[_ngcontent-%COMP%], \n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.done[_ngcontent-%COMP%]   .step-status[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.working[_ngcontent-%COMP%]   .icon-step[_ngcontent-%COMP%], \n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.working[_ngcontent-%COMP%]   .step-status[_ngcontent-%COMP%] {\n  color: #ea580c;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.alert-node[_ngcontent-%COMP%]   .icon-step[_ngcontent-%COMP%], \n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.alert-node[_ngcontent-%COMP%]   .step-status[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.todo[_ngcontent-%COMP%]   .icon-step[_ngcontent-%COMP%], \n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node.todo[_ngcontent-%COMP%]   .step-status[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .line-connector[_ngcontent-%COMP%] {\n  flex-grow: 1;\n  height: 2px;\n  margin: -26px 4px 0 4px;\n  min-width: 10px;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .line-connector.done[_ngcontent-%COMP%] {\n  background-color: #16a34a;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .line-connector.in-progress[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #16a34a 0%,\n      #ea580c 100%);\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .line-connector.alert-line[_ngcontent-%COMP%] {\n  background-color: #fca5a5;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .line-connector.todo[_ngcontent-%COMP%] {\n  background-color: #e2e8f0;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-alert-block-yellow[_ngcontent-%COMP%] {\n  background-color: #fffbeb;\n  border: 1px solid #fef3c7;\n  border-radius: 8px;\n  padding: 1rem 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 2rem;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-alert-block-yellow[_ngcontent-%COMP%]   .alert-icon-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.875rem;\n  color: #b45309;\n  flex-shrink: 0;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-alert-block-yellow[_ngcontent-%COMP%]   .alert-icon-title-row[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: #d97706;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-alert-block-yellow[_ngcontent-%COMP%]   .alert-msg-txt[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #78350f;\n  margin: 0;\n  flex-grow: 1;\n  line-height: 1.4;\n  padding-left: 0.5rem;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-alert-block-yellow[_ngcontent-%COMP%]   .btn-ver-detalhes-alert[_ngcontent-%COMP%] {\n  background: #ffffff;\n  height: 34px;\n  font-size: 0.775rem;\n  font-weight: 600;\n  border-color: #cbd5e1;\n  color: #334155;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-alert-block-yellow[_ngcontent-%COMP%]   .btn-ver-detalhes-alert[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%] {\n  margin-bottom: 2.25rem;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 700;\n  color: #64748b;\n  text-transform: uppercase;\n  margin: 0 0 0.85rem 0;\n  letter-spacing: 0.5px;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   .zarc-table-row-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   .zarc-table-row-grid[_ngcontent-%COMP%]   .zarc-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding: 1rem;\n  border-right: 1px solid #e2e8f0;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   .zarc-table-row-grid[_ngcontent-%COMP%]   .zarc-cell[_ngcontent-%COMP%]:last-child {\n  border-right: none;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   .zarc-table-row-grid[_ngcontent-%COMP%]   .zarc-cell[_ngcontent-%COMP%]   .z-lbl[_ngcontent-%COMP%] {\n  font-size: 0.725rem;\n  color: #64748b;\n  font-weight: 500;\n  margin-bottom: 4px;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   .zarc-table-row-grid[_ngcontent-%COMP%]   .zarc-cell[_ngcontent-%COMP%]   .z-val[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   .zarc-table-row-grid[_ngcontent-%COMP%]   .zarc-cell.red-focus-border[_ngcontent-%COMP%] {\n  background: #fff5f5;\n  border: 1px solid #fecaca;\n  border-radius: 0 6px 6px 0;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   .zarc-table-row-grid[_ngcontent-%COMP%]   .zarc-cell.red-focus-border[_ngcontent-%COMP%]   .color-red[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   .zarc-table-row-grid[_ngcontent-%COMP%]   .zarc-cell.red-focus-border[_ngcontent-%COMP%]   .font-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-resumo-analises-cards-grid[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  font-weight: 700;\n  color: #64748b;\n  text-transform: uppercase;\n  margin: 0 0 1rem 0;\n  letter-spacing: 0.5px;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-resumo-analises-cards-grid[_ngcontent-%COMP%]   .cards-sub-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 1.25rem;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-resumo-analises-cards-grid[_ngcontent-%COMP%]   .cards-sub-grid[_ngcontent-%COMP%]   .sub-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.01);\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-resumo-analises-cards-grid[_ngcontent-%COMP%]   .cards-sub-grid[_ngcontent-%COMP%]   .sub-card[_ngcontent-%COMP%]   .card-header-status-flex[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.875rem;\n  color: #334155;\n  margin-bottom: 0.5rem;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-resumo-analises-cards-grid[_ngcontent-%COMP%]   .cards-sub-grid[_ngcontent-%COMP%]   .sub-card[_ngcontent-%COMP%]   .card-header-status-flex[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #94a3b8;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-resumo-analises-cards-grid[_ngcontent-%COMP%]   .cards-sub-grid[_ngcontent-%COMP%]   .sub-card[_ngcontent-%COMP%]   .status-lbl[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 700;\n  margin-bottom: 4px;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-resumo-analises-cards-grid[_ngcontent-%COMP%]   .cards-sub-grid[_ngcontent-%COMP%]   .sub-card[_ngcontent-%COMP%]   .status-lbl.green-txt[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-resumo-analises-cards-grid[_ngcontent-%COMP%]   .cards-sub-grid[_ngcontent-%COMP%]   .sub-card[_ngcontent-%COMP%]   .desc-lbl[_ngcontent-%COMP%] {\n  font-size: 0.775rem;\n  color: #64748b;\n  margin: 0;\n  line-height: 1.4;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-loading-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 3rem;\n  color: #64748b;\n}\n.vmg-analise-container[_ngcontent-%COMP%]   .vmg-loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 0.5rem;\n  font-weight: 500;\n}\n@media (max-width: 768px) {\n  .vmg-analise-container[_ngcontent-%COMP%] {\n    padding: 0.5rem;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    gap: 0.5rem;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n    width: 100%;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n    order: 2;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .actions-top-flex[_ngcontent-%COMP%] {\n    order: 3;\n    margin-left: auto;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .analise-header-box[_ngcontent-%COMP%]   .meta-data-horizontal-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n    padding-top: 1rem;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%] {\n    overflow-x: auto;\n    padding-bottom: 1rem;\n    -webkit-overflow-scrolling: touch;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]::-webkit-scrollbar {\n    height: 4px;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n    background: #cbd5e1;\n    border-radius: 4px;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .step-node[_ngcontent-%COMP%] {\n    min-width: 85px;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .analise-body-card-white[_ngcontent-%COMP%]   .timeline-horizontal-vmg-row[_ngcontent-%COMP%]   .line-connector[_ngcontent-%COMP%] {\n    min-width: 25px;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .vmg-alert-block-yellow[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 0.75rem;\n    padding: 1rem;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .vmg-alert-block-yellow[_ngcontent-%COMP%]   .alert-msg-txt[_ngcontent-%COMP%] {\n    padding-left: 0;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .vmg-alert-block-yellow[_ngcontent-%COMP%]   .btn-ver-detalhes-alert[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   .zarc-table-row-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   .zarc-table-row-grid[_ngcontent-%COMP%]   .zarc-cell[_ngcontent-%COMP%] {\n    border-right: none;\n    border-bottom: 1px solid #e2e8f0;\n    padding: 0.75rem 1rem;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   .zarc-table-row-grid[_ngcontent-%COMP%]   .zarc-cell[_ngcontent-%COMP%]:last-child {\n    border-bottom: none;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .vmg-zarc-table-box-wrapper[_ngcontent-%COMP%]   .zarc-table-row-grid[_ngcontent-%COMP%]   .zarc-cell.red-focus-border[_ngcontent-%COMP%] {\n    border-radius: 0 0 6px 6px;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .vmg-resumo-analises-cards-grid[_ngcontent-%COMP%]   .cards-sub-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n  }\n}\n.bg-success[_ngcontent-%COMP%] {\n  background: #15803d;\n}\n.bg-danger[_ngcontent-%COMP%] {\n  background: #b91c1c;\n}\n.text-success[_ngcontent-%COMP%] {\n  color: #15803d !important;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: #b91c1c !important;\n}\n.text-warning[_ngcontent-%COMP%] {\n  color: #b45309 !important;\n}\n@media (max-width: 768px) {\n  .vmg-analise-container[_ngcontent-%COMP%] {\n    padding: 0.75rem;\n    overflow-x: hidden;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start !important;\n    gap: 0.75rem !important;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .title-badge-group[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    width: 100%;\n    flex-wrap: wrap;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .actions-top-flex[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: flex-start;\n    margin-left: 0 !important;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .actions-top-flex[_ngcontent-%COMP%]   .btn-detalhes[_ngcontent-%COMP%] {\n    flex-grow: 1;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .actions-top-flex[_ngcontent-%COMP%]   .btn-detalhes[_ngcontent-%COMP%]   .btn-txt-desktop[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .title-status-row[_ngcontent-%COMP%]   .actions-top-flex[_ngcontent-%COMP%]   .btn-detalhes[_ngcontent-%COMP%]::after {\n    content: "Detalhes";\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .meta-data-horizontal-grid[_ngcontent-%COMP%]   .meta-cell[_ngcontent-%COMP%]   .cell-info[_ngcontent-%COMP%]   .val[_ngcontent-%COMP%] {\n    font-size: 0.825rem;\n  }\n  .vmg-analise-container[_ngcontent-%COMP%]   .meta-data-horizontal-grid[_ngcontent-%COMP%]   .meta-cell[_ngcontent-%COMP%]   .cell-info[_ngcontent-%COMP%]   .val[_ngcontent-%COMP%]   .truncate-car[_ngcontent-%COMP%] {\n    max-width: 180px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n}\n/*# sourceMappingURL=gleba-analise.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GlebaAnaliseComponent, [{
    type: Component,
    args: [{ selector: "app-gleba-analise", standalone: true, imports: [CommonModule, MatIconModule, MatButtonModule, MatProgressSpinnerModule], template: `<div class="vmg-analise-container">\r
\r
  @if (carregando()) {\r
    <div class="vmg-loading-overlay">\r
      <mat-spinner diameter="40"></mat-spinner>\r
      <p>Buscando assinaturas digitais do livro-raz\xE3o...</p>\r
    </div>\r
  }\r
\r
  @if (gleba(); as dados) {\r
    <!-- BOX DO CABE\xC7ALHO -->\r
    <div class="analise-header-box">\r
      <div class="title-status-row">\r
        <div class="title-badge-group">\r
          <h2>{{ dados.codigo }} - {{ dados.nomeGleba }}</h2>\r
          <span class="status-badge" [ngClass]="dados.status.toLowerCase().replace(' ', '-')">\r
            {{ dados.status }}\r
          </span>\r
        </div>\r
\r
        <div class="actions-top-flex">\r
          <button mat-stroked-button class="btn-detalhes">\r
            <span class="btn-txt-desktop">Ver detalhes completos</span>\r
            <mat-icon>open_in_new</mat-icon>\r
          </button>\r
          <button mat-icon-button class="btn-expand"><mat-icon>expand_more</mat-icon></button>\r
        </div>\r
      </div>\r
\r
      <div class="meta-data-horizontal-grid">\r
        <div class="meta-cell">\r
          <mat-icon class="icon-slate">layers</mat-icon>\r
          <div class="cell-info">\r
            <span class="lbl">CAR</span>\r
            <span class="val flex-copy">\r
              <span class="truncate-car">{{ dados.codigoCar }}</span>\r
              <mat-icon class="copy-ic" (click)="copiarTexto(dados.codigoCar)">content_copy</mat-icon>\r
            </span>\r
          </div>\r
        </div>\r
\r
        <div class="meta-cell">\r
          <mat-icon class="icon-slate">location_on</mat-icon>\r
          <div class="cell-info">\r
            <span class="lbl">Munic\xEDpio</span>\r
            <span class="val">{{ dados.municipio }}</span>\r
          </div>\r
        </div>\r
\r
        <div class="meta-cell">\r
          <mat-icon class="icon-slate">agriculture</mat-icon>\r
          <div class="cell-info">\r
            <span class="lbl">Cultura</span>\r
            <span class="val">{{ dados.culturaDeclarada }}</span>\r
          </div>\r
        </div>\r
\r
        <div class="meta-cell">\r
          <mat-icon class="icon-slate">aspect_ratio</mat-icon>\r
          <div class="cell-info">\r
            <span class="lbl">\xC1rea (ha)</span>\r
            <span class="val">{{ dados.areaHa | number:'1.1-2':'pt-BR' }} ha</span>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <p class="timestamp-footer-label">\xDAltima atualiza\xE7\xE3o: {{ dados.ultimaAtualizacao }}</p>\r
    </div>\r
\r
    <!-- CORPO PRINCIPAL -->\r
    <div class="analise-body-card-white">\r
      <h3>Esteira de Valida\xE7\xF5es</h3>\r
\r
      <!-- ESTEIRA HORIZONTAL (TOTALMENTE DIN\xC2MICA) -->\r
      <div class="timeline-horizontal-vmg-row">\r
        <!-- Geometria -->\r
        <div class="step-node" [ngClass]="obterClasseNo(dados.statusPassos.geometria)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(dados.statusPassos.geometria) }}</mat-icon>\r
          <span class="step-name">Geometria</span>\r
          <span class="step-status">{{ obterTextoNo(dados.statusPassos.geometria) }}</span>\r
        </div>\r
        <div class="line-connector" [ngClass]="obterClasseConector(dados.statusPassos.geometria, dados.statusPassos.consultaCar)"></div>\r
\r
        <!-- Consulta CAR -->\r
        <div class="step-node" [ngClass]="obterClasseNo(dados.statusPassos.consultaCar)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(dados.statusPassos.consultaCar) }}</mat-icon>\r
          <span class="step-name">Consulta CAR</span>\r
          <span class="step-status">{{ obterTextoNo(dados.statusPassos.consultaCar) }}</span>\r
        </div>\r
        <div class="line-connector" [ngClass]="obterClasseConector(dados.statusPassos.consultaCar, dados.statusPassos.ambiental)"></div>\r
\r
        <!-- Ambiental -->\r
        <div class="step-node" [ngClass]="obterClasseNo(dados.statusPassos.ambiental)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(dados.statusPassos.ambiental) }}</mat-icon>\r
          <span class="step-name">Ambiental</span>\r
          <span class="step-status">{{ obterTextoNo(dados.statusPassos.ambiental) }}</span>\r
        </div>\r
        <div class="line-connector" [ngClass]="obterClasseConector(dados.statusPassos.ambiental, dados.statusPassos.culturaIa)"></div>\r
\r
        <!-- Cultura IA -->\r
        <div class="step-node" [ngClass]="obterClasseNo(dados.statusPassos.culturaIa)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(dados.statusPassos.culturaIa) }}</mat-icon>\r
          <span class="step-name">Cultura IA</span>\r
          <span class="step-status">{{ obterTextoNo(dados.statusPassos.culturaIa) }}</span>\r
        </div>\r
        <div class="line-connector" [ngClass]="obterClasseConector(dados.statusPassos.culturaIa, dados.statusPassos.zarc)"></div>\r
\r
        <!-- ZARC -->\r
        <div class="step-node" [ngClass]="obterClasseNo(dados.statusPassos.zarc)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(dados.statusPassos.zarc) }}</mat-icon>\r
          <span class="step-name">ZARC</span>\r
          <span class="step-status">{{ obterTextoNo(dados.statusPassos.zarc) }}</span>\r
        </div>\r
        <div class="line-connector" [ngClass]="obterClasseConector(dados.statusPassos.zarc, dados.statusPassos.produtividade)"></div>\r
\r
        <!-- Produtividade IA -->\r
        <div class="step-node" [ngClass]="obterClasseNo(dados.statusPassos.produtividade)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(dados.statusPassos.produtividade) }}</mat-icon>\r
          <span class="step-name">Produtividade IA</span>\r
          <span class="step-status">{{ obterTextoNo(dados.statusPassos.produtividade) }}</span>\r
        </div>\r
        <div class="line-connector" [ngClass]="obterClasseConector(dados.statusPassos.produtividade, dados.statusPassos.atestado)"></div>\r
\r
        <!-- Atestado VMG -->\r
        <div class="step-node" [ngClass]="obterClasseNo(dados.statusPassos.atestado)">\r
          <mat-icon class="icon-step">{{ obterIconeNo(dados.statusPassos.atestado) }}</mat-icon>\r
          <span class="step-name">Atestado VMG</span>\r
          <span class="step-status">{{ obterTextoNo(dados.statusPassos.atestado) }}</span>\r
        </div>\r
      </div>\r
\r
      <!-- SE\xC7\xC3O 3: BLOCO DE PEND\xCANCIAS DIN\xC2MICO -->\r
      @if (dados.statusPassos.zarc === 'FORA_ZARC' || dados.status === 'Pend\xEAncia') {\r
        <div class="vmg-alert-block-yellow">\r
          <div class="alert-icon-title-row">\r
            <mat-icon class="amber-ic">warning</mat-icon>\r
            <strong>Pend\xEAncias Identificadas</strong>\r
          </div>\r
          <p class="alert-msg-txt">\r
            {{ dados.pendencias.descricao }}\r
            <br />\r
            <strong>Recomenda\xE7\xE3o:</strong> {{ dados.pendencias.recomendacao }}\r
          </p>\r
\r
          <div class="alert-actions-row">\r
            <button mat-stroked-button class="btn-ver-detalhes-alert">\r
              <mat-icon>visibility</mat-icon>\r
              <span>Ver detalhes</span>\r
            </button>\r
\r
            <button mat-button class="btn-voltar-mobile" (click)="dispararVoltar()">\r
              <mat-icon>arrow_back</mat-icon> Voltar para a lista\r
            </button>\r
          </div>\r
        </div>\r
      }\r
\r
      <!-- SE\xC7\xC3O 4: TABELA INFORMA\xC7\xD5ES DO ZARC DIN\xC2MICA -->\r
      <div class="vmg-zarc-table-box-wrapper">\r
        <h4>Informa\xE7\xF5es do ZARC</h4>\r
        <div class="zarc-table-row-grid">\r
          <div class="zarc-cell">\r
            <span class="z-lbl">Portaria</span>\r
            <span class="z-val">{{ dados.informacoesZarc.portaria }}</span>\r
          </div>\r
          <div class="zarc-cell">\r
            <span class="z-lbl">Grupo de Risco</span>\r
            <span class="z-val">{{ dados.informacoesZarc.grupoDeRisco }}</span>\r
          </div>\r
          <div class="zarc-cell">\r
            <span class="z-lbl">Risco Admiss\xEDvel</span>\r
            <span class="z-val">{{ dados.informacoesZarc.riscoAdmissivel }}</span>\r
          </div>\r
          <div class="zarc-cell">\r
            <span class="z-lbl">Janela de Plantio</span>\r
            <span class="z-val">{{ dados.informacoesZarc.janelaDePlantio }}</span>\r
          </div>\r
          <div class="zarc-cell" [ngClass]="{'red-focus-border': dados.statusPassos.zarc === 'FORA_ZARC'}">\r
            <span class="z-lbl" [ngClass]="{'color-red': dados.statusPassos.zarc === 'FORA_ZARC'}">Sua Data Estimada</span>\r
            <span class="z-val font-bold" [ngClass]="{'color-red': dados.statusPassos.zarc === 'FORA_ZARC'}">\r
              {{ dados.informacoesZarc.suaDataEstimada }}\r
            </span>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <!-- SE\xC7\xC3O 5: CARDS INFERIORES DIN\xC2MICOS -->\r
      <div class="vmg-resumo-analises-cards-grid">\r
        <h4>Resumo das An\xE1lises</h4>\r
        <div class="cards-sub-grid">\r
\r
          <!-- Ambiental -->\r
          <div class="sub-card">\r
            <div class="card-header-status-flex">\r
              <mat-icon>eco</mat-icon>\r
              <span>Ambiental</span>\r
            </div>\r
            <span class="status-lbl" [ngClass]="obterClasseCorStatus(dados.resumoAnalises.ambientalStatus)">\r
              {{ dados.resumoAnalises.ambientalStatus }}\r
            </span>\r
            <p class="desc-lbl">{{ dados.resumoAnalises.ambientalDesc }}</p>\r
          </div>\r
\r
          <!-- Cultura IA -->\r
          <div class="sub-card">\r
            <div class="card-header-status-flex">\r
              <mat-icon>psychology</mat-icon>\r
              <span>Cultura IA</span>\r
            </div>\r
            <span class="status-lbl" [ngClass]="obterClasseCorStatus(dados.resumoAnalises.culturaIaStatus)">\r
              {{ dados.resumoAnalises.culturaIaStatus }}\r
            </span>\r
            <p class="desc-lbl">{{ dados.resumoAnalises.culturaIaDesc }}</p>\r
          </div>\r
\r
          <!-- Produtividade IA -->\r
          <div class="sub-card">\r
            <div class="card-header-status-flex">\r
              <mat-icon>trending_up</mat-icon>\r
              <span>Produtividade IA</span>\r
            </div>\r
            <span class="status-lbl" [ngClass]="obterClasseCorStatus(dados.resumoAnalises.produtividadeStatus)">\r
              {{ dados.resumoAnalises.produtividadeStatus }}\r
            </span>\r
            <p class="desc-lbl">{{ dados.resumoAnalises.produtividadeDesc }}</p>\r
          </div>\r
\r
          <!-- Atestado VMG -->\r
          <div class="sub-card">\r
            <div class="card-header-status-flex">\r
              <mat-icon>verified</mat-icon>\r
              <span>Atestado VMG</span>\r
            </div>\r
            <span class="status-lbl" [ngClass]="obterClasseCorStatus(dados.resumoAnalises.atestadoStatus)">\r
              {{ dados.resumoAnalises.atestadoStatus }}\r
            </span>\r
            <p class="desc-lbl">{{ dados.resumoAnalises.atestadoDesc }}</p>\r
          </div>\r
\r
        </div>\r
      </div>\r
\r
    </div>\r
  }\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/produtor/gleba-analise/gleba-analise.scss */\n.vmg-analise-container {\n  width: 100%;\n  position: relative;\n  font-family: "Inter", sans-serif;\n  box-sizing: border-box;\n}\n.vmg-analise-container .analise-header-box {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-bottom: 1.5rem;\n}\n.vmg-analise-container .analise-header-box .title-status-row {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  position: relative;\n  width: 100%;\n}\n.vmg-analise-container .analise-header-box .title-status-row h2 {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #1e293b;\n  margin: 0;\n}\n.vmg-analise-container .analise-header-box .title-status-row .status-badge {\n  font-size: 0.75rem;\n  font-weight: 700;\n  padding: 3px 12px;\n  border-radius: 20px;\n  text-transform: capitalize;\n}\n.vmg-analise-container .analise-header-box .title-status-row .status-badge.conforme {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.vmg-analise-container .analise-header-box .title-status-row .status-badge.pend\\eancia,\n.vmg-analise-container .analise-header-box .title-status-row .status-badge.alerta {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.vmg-analise-container .analise-header-box .title-status-row .actions-top-flex {\n  display: flex;\n  gap: 8px;\n  margin-left: auto;\n  align-items: center;\n}\n.vmg-analise-container .analise-header-box .title-status-row .actions-top-flex .btn-detalhes {\n  height: 36px;\n  border-radius: 6px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #16a34a;\n  border-color: rgba(22, 163, 74, 0.3);\n}\n.vmg-analise-container .analise-header-box .title-status-row .actions-top-flex .btn-expand {\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #475569;\n}\n.vmg-analise-container .analise-header-box .meta-data-horizontal-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 1.5rem;\n  margin-top: 1.5rem;\n  padding-top: 1.5rem;\n  border-top: 1px solid #f1f5f9;\n}\n.vmg-analise-container .analise-header-box .meta-data-horizontal-grid .meta-cell {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.vmg-analise-container .analise-header-box .meta-data-horizontal-grid .meta-cell .icon-slate {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: #94a3b8;\n}\n.vmg-analise-container .analise-header-box .meta-data-horizontal-grid .meta-cell .cell-info {\n  display: flex;\n  flex-direction: column;\n}\n.vmg-analise-container .analise-header-box .meta-data-horizontal-grid .meta-cell .cell-info .lbl {\n  font-size: 0.725rem;\n  color: #94a3b8;\n  font-weight: 500;\n  text-transform: uppercase;\n}\n.vmg-analise-container .analise-header-box .meta-data-horizontal-grid .meta-cell .cell-info .val {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #334155;\n}\n.vmg-analise-container .analise-header-box .meta-data-horizontal-grid .meta-cell .cell-info .val.flex-copy {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.vmg-analise-container .analise-header-box .meta-data-horizontal-grid .meta-cell .cell-info .val.flex-copy .copy-ic {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  color: #94a3b8;\n  cursor: pointer;\n}\n.vmg-analise-container .analise-header-box .meta-data-horizontal-grid .meta-cell .cell-info .val.flex-copy .copy-ic:hover {\n  color: #475569;\n}\n.vmg-analise-container .analise-header-box .timestamp-footer-label {\n  font-size: 0.75rem;\n  color: #94a3b8;\n  margin: 1rem 0 0 0;\n}\n.vmg-analise-container .analise-body-card-white {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 1.5rem;\n}\n.vmg-analise-container .analise-body-card-white h3 {\n  font-size: 1rem;\n  font-weight: 700;\n  color: #1e293b;\n  margin: 0 0 1.5rem 0;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row {\n  display: flex;\n  align-items: center;\n  width: 100%;\n  margin-bottom: 2rem;\n  box-sizing: border-box;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  min-width: 70px;\n  flex-shrink: 0;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node .icon-step {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  margin-bottom: 4px;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node .step-name {\n  font-size: 0.7rem;\n  color: #64748b;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node .step-status {\n  font-size: 0.65rem;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node.done .icon-step,\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node.done .step-status {\n  color: #16a34a;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node.working .icon-step,\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node.working .step-status {\n  color: #ea580c;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node.alert-node .icon-step,\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node.alert-node .step-status {\n  color: #dc2626;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node.todo .icon-step,\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node.todo .step-status {\n  color: #cbd5e1;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .line-connector {\n  flex-grow: 1;\n  height: 2px;\n  margin: -26px 4px 0 4px;\n  min-width: 10px;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .line-connector.done {\n  background-color: #16a34a;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .line-connector.in-progress {\n  background:\n    linear-gradient(\n      90deg,\n      #16a34a 0%,\n      #ea580c 100%);\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .line-connector.alert-line {\n  background-color: #fca5a5;\n}\n.vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .line-connector.todo {\n  background-color: #e2e8f0;\n}\n.vmg-analise-container .vmg-alert-block-yellow {\n  background-color: #fffbeb;\n  border: 1px solid #fef3c7;\n  border-radius: 8px;\n  padding: 1rem 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 2rem;\n}\n.vmg-analise-container .vmg-alert-block-yellow .alert-icon-title-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.875rem;\n  color: #b45309;\n  flex-shrink: 0;\n}\n.vmg-analise-container .vmg-alert-block-yellow .alert-icon-title-row mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: #d97706;\n}\n.vmg-analise-container .vmg-alert-block-yellow .alert-msg-txt {\n  font-size: 0.85rem;\n  color: #78350f;\n  margin: 0;\n  flex-grow: 1;\n  line-height: 1.4;\n  padding-left: 0.5rem;\n}\n.vmg-analise-container .vmg-alert-block-yellow .btn-ver-detalhes-alert {\n  background: #ffffff;\n  height: 34px;\n  font-size: 0.775rem;\n  font-weight: 600;\n  border-color: #cbd5e1;\n  color: #334155;\n  border-radius: 6px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.vmg-analise-container .vmg-alert-block-yellow .btn-ver-detalhes-alert mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.vmg-analise-container .vmg-zarc-table-box-wrapper {\n  margin-bottom: 2.25rem;\n}\n.vmg-analise-container .vmg-zarc-table-box-wrapper h4 {\n  font-size: 0.85rem;\n  font-weight: 700;\n  color: #64748b;\n  text-transform: uppercase;\n  margin: 0 0 0.85rem 0;\n  letter-spacing: 0.5px;\n}\n.vmg-analise-container .vmg-zarc-table-box-wrapper .zarc-table-row-grid {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.vmg-analise-container .vmg-zarc-table-box-wrapper .zarc-table-row-grid .zarc-cell {\n  display: flex;\n  flex-direction: column;\n  padding: 1rem;\n  border-right: 1px solid #e2e8f0;\n}\n.vmg-analise-container .vmg-zarc-table-box-wrapper .zarc-table-row-grid .zarc-cell:last-child {\n  border-right: none;\n}\n.vmg-analise-container .vmg-zarc-table-box-wrapper .zarc-table-row-grid .zarc-cell .z-lbl {\n  font-size: 0.725rem;\n  color: #64748b;\n  font-weight: 500;\n  margin-bottom: 4px;\n}\n.vmg-analise-container .vmg-zarc-table-box-wrapper .zarc-table-row-grid .zarc-cell .z-val {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.vmg-analise-container .vmg-zarc-table-box-wrapper .zarc-table-row-grid .zarc-cell.red-focus-border {\n  background: #fff5f5;\n  border: 1px solid #fecaca;\n  border-radius: 0 6px 6px 0;\n}\n.vmg-analise-container .vmg-zarc-table-box-wrapper .zarc-table-row-grid .zarc-cell.red-focus-border .color-red {\n  color: #dc2626;\n}\n.vmg-analise-container .vmg-zarc-table-box-wrapper .zarc-table-row-grid .zarc-cell.red-focus-border .font-bold {\n  font-weight: 700;\n}\n.vmg-analise-container .vmg-resumo-analises-cards-grid h4 {\n  font-size: 0.85rem;\n  font-weight: 700;\n  color: #64748b;\n  text-transform: uppercase;\n  margin: 0 0 1rem 0;\n  letter-spacing: 0.5px;\n}\n.vmg-analise-container .vmg-resumo-analises-cards-grid .cards-sub-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 1.25rem;\n}\n.vmg-analise-container .vmg-resumo-analises-cards-grid .cards-sub-grid .sub-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.01);\n}\n.vmg-analise-container .vmg-resumo-analises-cards-grid .cards-sub-grid .sub-card .card-header-status-flex {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.875rem;\n  color: #334155;\n  margin-bottom: 0.5rem;\n}\n.vmg-analise-container .vmg-resumo-analises-cards-grid .cards-sub-grid .sub-card .card-header-status-flex mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #94a3b8;\n}\n.vmg-analise-container .vmg-resumo-analises-cards-grid .cards-sub-grid .sub-card .status-lbl {\n  font-size: 1.1rem;\n  font-weight: 700;\n  margin-bottom: 4px;\n}\n.vmg-analise-container .vmg-resumo-analises-cards-grid .cards-sub-grid .sub-card .status-lbl.green-txt {\n  color: #16a34a;\n}\n.vmg-analise-container .vmg-resumo-analises-cards-grid .cards-sub-grid .sub-card .desc-lbl {\n  font-size: 0.775rem;\n  color: #64748b;\n  margin: 0;\n  line-height: 1.4;\n}\n.vmg-analise-container .vmg-loading-overlay {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 3rem;\n  color: #64748b;\n}\n.vmg-analise-container .vmg-loading-overlay p {\n  margin-top: 0.5rem;\n  font-weight: 500;\n}\n@media (max-width: 768px) {\n  .vmg-analise-container {\n    padding: 0.5rem;\n  }\n  .vmg-analise-container .analise-header-box {\n    padding: 1rem;\n  }\n  .vmg-analise-container .analise-header-box .title-status-row {\n    flex-wrap: wrap;\n    gap: 0.5rem;\n  }\n  .vmg-analise-container .analise-header-box .title-status-row h2 {\n    font-size: 1.1rem;\n    width: 100%;\n  }\n  .vmg-analise-container .analise-header-box .title-status-row .status-badge {\n    order: 2;\n  }\n  .vmg-analise-container .analise-header-box .title-status-row .actions-top-flex {\n    order: 3;\n    margin-left: auto;\n  }\n  .vmg-analise-container .analise-header-box .meta-data-horizontal-grid {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n    padding-top: 1rem;\n  }\n  .vmg-analise-container .analise-body-card-white {\n    padding: 1rem;\n  }\n  .vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row {\n    overflow-x: auto;\n    padding-bottom: 1rem;\n    -webkit-overflow-scrolling: touch;\n  }\n  .vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row::-webkit-scrollbar {\n    height: 4px;\n  }\n  .vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row::-webkit-scrollbar-thumb {\n    background: #cbd5e1;\n    border-radius: 4px;\n  }\n  .vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .step-node {\n    min-width: 85px;\n  }\n  .vmg-analise-container .analise-body-card-white .timeline-horizontal-vmg-row .line-connector {\n    min-width: 25px;\n  }\n  .vmg-analise-container .vmg-alert-block-yellow {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 0.75rem;\n    padding: 1rem;\n  }\n  .vmg-analise-container .vmg-alert-block-yellow .alert-msg-txt {\n    padding-left: 0;\n  }\n  .vmg-analise-container .vmg-alert-block-yellow .btn-ver-detalhes-alert {\n    width: 100%;\n    justify-content: center;\n  }\n  .vmg-analise-container .vmg-zarc-table-box-wrapper .zarc-table-row-grid {\n    grid-template-columns: 1fr;\n  }\n  .vmg-analise-container .vmg-zarc-table-box-wrapper .zarc-table-row-grid .zarc-cell {\n    border-right: none;\n    border-bottom: 1px solid #e2e8f0;\n    padding: 0.75rem 1rem;\n  }\n  .vmg-analise-container .vmg-zarc-table-box-wrapper .zarc-table-row-grid .zarc-cell:last-child {\n    border-bottom: none;\n  }\n  .vmg-analise-container .vmg-zarc-table-box-wrapper .zarc-table-row-grid .zarc-cell.red-focus-border {\n    border-radius: 0 0 6px 6px;\n  }\n  .vmg-analise-container .vmg-resumo-analises-cards-grid .cards-sub-grid {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n  }\n}\n.bg-success {\n  background: #15803d;\n}\n.bg-danger {\n  background: #b91c1c;\n}\n.text-success {\n  color: #15803d !important;\n}\n.text-danger {\n  color: #b91c1c !important;\n}\n.text-warning {\n  color: #b45309 !important;\n}\n@media (max-width: 768px) {\n  .vmg-analise-container {\n    padding: 0.75rem;\n    overflow-x: hidden;\n  }\n  .vmg-analise-container .title-status-row {\n    flex-direction: column;\n    align-items: flex-start !important;\n    gap: 0.75rem !important;\n  }\n  .vmg-analise-container .title-status-row .title-badge-group {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    width: 100%;\n    flex-wrap: wrap;\n  }\n  .vmg-analise-container .title-status-row .actions-top-flex {\n    width: 100%;\n    justify-content: flex-start;\n    margin-left: 0 !important;\n  }\n  .vmg-analise-container .title-status-row .actions-top-flex .btn-detalhes {\n    flex-grow: 1;\n  }\n  .vmg-analise-container .title-status-row .actions-top-flex .btn-detalhes .btn-txt-desktop {\n    display: none;\n  }\n  .vmg-analise-container .title-status-row .actions-top-flex .btn-detalhes::after {\n    content: "Detalhes";\n  }\n  .vmg-analise-container .meta-data-horizontal-grid .meta-cell .cell-info .val {\n    font-size: 0.825rem;\n  }\n  .vmg-analise-container .meta-data-horizontal-grid .meta-cell .cell-info .val .truncate-car {\n    max-width: 180px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n}\n/*# sourceMappingURL=gleba-analise.css.map */\n'] }]
  }], null, { idGleba: [{
    type: Input,
    args: [{ required: true }]
  }], aoVoltar: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GlebaAnaliseComponent, { className: "GlebaAnaliseComponent", filePath: "src/app/pages/produtor/gleba-analise/gleba-analise.ts", lineNumber: 18 });
})();

// src/app/pages/produtor/painel-analise.component/painel-analise.component.ts
var _c02 = (a0) => ({ "active-card": a0 });
var _forTrack0 = ($index, $item) => $item.idGleba;
function PainelAnaliseComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "mat-spinner", 11);
    \u0275\u0275elementEnd();
  }
}
function PainelAnaliseComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275listener("click", function PainelAnaliseComponent_For_10_Template_div_click_0_listener() {
      const g_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selecionarGleba(g_r2.idGleba));
    });
    \u0275\u0275elementStart(1, "div", 13)(2, "span", 14);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h4", 15);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 16);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "slice");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 17)(11, "span", 18)(12, "mat-icon", 19);
    \u0275\u0275text(13, "fiber_manual_record");
    \u0275\u0275elementEnd();
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-icon", 20);
    \u0275\u0275text(16, "chevron_right");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const g_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(15, _c02, ctx_r2.glebaSelecionadaId() == g_r2.idGleba));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("GLB-", \u0275\u0275pipeBind2(4, 8, g_r2.idGleba, "3.0-0"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Fazenda ", g_r2.cultura_declarada, " ", g_r2.idGleba);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind3(9, 11, g_r2.codigoCar, 0, 13), "... \u2022 ", g_r2.cultura_declarada);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", (g_r2.statusVmg == null ? null : g_r2.statusVmg.toLowerCase()) || "conforme");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", g_r2.statusVmg === "NAO_CONFORME" ? "Alerta" : "Conforme", " ");
  }
}
function PainelAnaliseComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275element(1, "mat-spinner", 21);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Acessando chaves de seguran\xE7a e baixando laudo detalhado...");
    \u0275\u0275elementEnd()();
  }
}
function PainelAnaliseComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-gleba-analise", 22);
    \u0275\u0275listener("aoVoltar", function PainelAnaliseComponent_Conditional_13_Template_app_gleba_analise_aoVoltar_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.limparSelecaoMobile());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("idGleba", ctx.idGleba);
  }
}
function PainelAnaliseComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "mat-icon");
    \u0275\u0275text(2, "analytics");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Selecione um talh\xE3o na barra lateral para carregar a matriz de conformidade da Portaria 739/2025.");
    \u0275\u0275elementEnd()();
  }
}
var PainelAnaliseComponent = class _PainelAnaliseComponent {
  glebaService = inject(GlebaService);
  pessoaService = inject(PessoaService);
  destroyRef = inject(DestroyRef);
  produtor = computed(() => this.pessoaService.produtorAtual(), ...ngDevMode ? [{ debugName: "produtor" }] : []);
  // Sinais de controle de estado visual
  listaGlebasSidebar = signal([], ...ngDevMode ? [{ debugName: "listaGlebasSidebar" }] : []);
  glebaSelecionadaId = signal(null, ...ngDevMode ? [{ debugName: "glebaSelecionadaId" }] : []);
  laudoDetalhadoAtivo = signal(null, ...ngDevMode ? [{ debugName: "laudoDetalhadoAtivo" }] : []);
  carregandoLista = signal(false, ...ngDevMode ? [{ debugName: "carregandoLista" }] : []);
  carregandoDetalhe = signal(false, ...ngDevMode ? [{ debugName: "carregandoDetalhe" }] : []);
  constructor() {
    effect(() => {
      const usuarioLogado = this.produtor();
      if (usuarioLogado && usuarioLogado.id) {
        this.carregarListaLateralGlebas(usuarioLogado.id);
      }
    }, { allowSignalWrites: true });
    effect(() => {
      const idGleba = this.glebaSelecionadaId();
      if (idGleba) {
        this.buscarLaudoDetalhadoGleba(idGleba);
      } else {
        this.laudoDetalhadoAtivo.set(null);
      }
    }, { allowSignalWrites: true });
  }
  ngOnInit() {
    console.log("ngOnInit");
  }
  carregarListaLateralGlebas(idProdutor) {
    this.carregandoLista.set(true);
    this.glebaService.getGlebasByProdutorId(idProdutor).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (glebas) => {
        this.listaGlebasSidebar.set(glebas);
        this.carregandoLista.set(false);
        if (glebas && glebas.length > 0 && window.innerWidth > 768) {
          const primeiroItem = glebas[0];
          const idAlvo = primeiroItem.idGleba;
          if (idAlvo) {
            this.selecionarGleba(idAlvo);
          }
        }
      },
      error: (err) => {
        console.error("Erro ao carregar barra lateral de glebas:", err);
        this.carregandoLista.set(false);
      }
    });
  }
  selecionarGleba(idGleba) {
    if (this.glebaSelecionadaId() === idGleba)
      return;
    this.glebaSelecionadaId.set(idGleba);
  }
  limparSelecaoMobile() {
    this.glebaSelecionadaId.set(null);
  }
  buscarLaudoDetalhadoGleba(idGleba) {
    this.carregandoDetalhe.set(true);
    this.glebaService.obterDetalheLaudoGleba(idGleba).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (laudoCompleto) => {
        this.laudoDetalhadoAtivo.set(laudoCompleto);
        this.carregandoDetalhe.set(false);
      },
      error: (err) => {
        console.error("Erro ao carregar bloco detalhado do Ledger:", err);
        this.carregandoDetalhe.set(false);
      }
    });
  }
  static \u0275fac = function PainelAnaliseComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PainelAnaliseComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PainelAnaliseComponent, selectors: [["app-painel-analise"]], decls: 15, vars: 6, consts: [[1, "vmg-split-dashboard-layout"], [1, "sidebar-lotes-list-wrapper"], [1, "sidebar-header-titles"], [1, "counter-lbl"], [1, "spinner-loader-box"], [1, "scroller-items-flex-list"], [1, "gleba-sidebar-item-card", 3, "ngClass"], [1, "main-laudo-content-view"], [1, "detail-loading-overlay"], [3, "idGleba"], [1, "empty-state-view"], ["diameter", "30"], [1, "gleba-sidebar-item-card", 3, "click", "ngClass"], [1, "card-left-info"], [1, "glb-code-txt"], [1, "glb-name-txt"], [1, "glb-sub-txt"], [1, "card-right-status-flex"], [1, "badge-chip-vmg", 3, "ngClass"], [1, "icon-bullet"], [1, "arrow-ic"], ["diameter", "40"], [3, "aoVoltar", "idGleba"]], template: function PainelAnaliseComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "aside", 1)(2, "div", 2)(3, "h3");
      \u0275\u0275text(4, "Lista de Glebas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 3);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(7, PainelAnaliseComponent_Conditional_7_Template, 2, 0, "div", 4);
      \u0275\u0275elementStart(8, "div", 5);
      \u0275\u0275repeaterCreate(9, PainelAnaliseComponent_For_10_Template, 17, 17, "div", 6, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "main", 7);
      \u0275\u0275conditionalCreate(12, PainelAnaliseComponent_Conditional_12_Template, 4, 0, "div", 8);
      \u0275\u0275conditionalCreate(13, PainelAnaliseComponent_Conditional_13_Template, 1, 1, "app-gleba-analise", 9)(14, PainelAnaliseComponent_Conditional_14_Template, 5, 0, "div", 10);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      let tmp_5_0;
      \u0275\u0275classProp("detalhe-ativo", ctx.glebaSelecionadaId() !== null);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("", ctx.listaGlebasSidebar().length, " glebas encontradas");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.carregandoLista() ? 7 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.listaGlebasSidebar());
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.carregandoDetalhe() ? 12 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_5_0 = ctx.laudoDetalhadoAtivo()) ? 13 : !ctx.carregandoDetalhe() ? 14 : -1, tmp_5_0);
    }
  }, dependencies: [CommonModule, NgClass, MatProgressSpinnerModule, MatProgressSpinner, MatIconModule, MatIcon, MatButtonModule, GlebaAnaliseComponent, SlicePipe, DecimalPipe], styles: ['@charset "UTF-8";\n\n\n\n.vmg-split-dashboard-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 320px 1fr;\n  gap: 1.5rem;\n  width: 100%;\n  height: calc(100vh - 120px);\n  box-sizing: border-box;\n  background: #f8fafc;\n  padding: 1rem;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  display: flex;\n  flex-direction: column;\n  padding: 1.25rem 1rem;\n  height: 100%;\n  box-sizing: border-box;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .sidebar-header-titles[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .sidebar-header-titles[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #0f172a;\n  margin: 0;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .sidebar-header-titles[_ngcontent-%COMP%]   .counter-lbl[_ngcontent-%COMP%] {\n  font-size: 0.775rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .scroller-items-flex-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  overflow-y: auto;\n  flex-grow: 1;\n  padding-right: 4px;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .scroller-items-flex-list[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 4px;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .scroller-items-flex-list[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #cbd5e1;\n  border-radius: 4px;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  cursor: pointer;\n  background: #ffffff;\n  transition: all 0.2s ease-in-out;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n  border-color: #cbd5e1;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card.active-card[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  border-color: #bbf7d0;\n  box-shadow: 0 2px 4px rgba(22, 163, 74, 0.04);\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card.active-card[_ngcontent-%COMP%]   .glb-code-txt[_ngcontent-%COMP%] {\n  color: #15803d;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card.active-card[_ngcontent-%COMP%]   .glb-name-txt[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-left-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-left-info[_ngcontent-%COMP%]   .glb-code-txt[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: #64748b;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-left-info[_ngcontent-%COMP%]   .glb-name-txt[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 700;\n  color: #1e293b;\n  margin: 2px 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-left-info[_ngcontent-%COMP%]   .glb-sub-txt[_ngcontent-%COMP%] {\n  font-size: 0.725rem;\n  color: #94a3b8;\n  font-weight: 500;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-right-status-flex[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 0.5rem;\n  flex-shrink: 0;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-right-status-flex[_ngcontent-%COMP%]   .badge-chip-vmg[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 0.7rem;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 20px;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-right-status-flex[_ngcontent-%COMP%]   .badge-chip-vmg.conforme[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-right-status-flex[_ngcontent-%COMP%]   .badge-chip-vmg.conforme[_ngcontent-%COMP%]   .icon-bullet[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-right-status-flex[_ngcontent-%COMP%]   .badge-chip-vmg.nao_conforme[_ngcontent-%COMP%], \n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-right-status-flex[_ngcontent-%COMP%]   .badge-chip-vmg.alerta[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-right-status-flex[_ngcontent-%COMP%]   .badge-chip-vmg.nao_conforme[_ngcontent-%COMP%]   .icon-bullet[_ngcontent-%COMP%], \n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-right-status-flex[_ngcontent-%COMP%]   .badge-chip-vmg.alerta[_ngcontent-%COMP%]   .icon-bullet[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-right-status-flex[_ngcontent-%COMP%]   .badge-chip-vmg.em_analise[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #d97706;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-right-status-flex[_ngcontent-%COMP%]   .badge-chip-vmg.em_analise[_ngcontent-%COMP%]   .icon-bullet[_ngcontent-%COMP%] {\n  color: #d97706;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-right-status-flex[_ngcontent-%COMP%]   .badge-chip-vmg[_ngcontent-%COMP%]   .icon-bullet[_ngcontent-%COMP%] {\n  font-size: 8px;\n  width: 8px;\n  height: 8px;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%]   .gleba-sidebar-item-card[_ngcontent-%COMP%]   .card-right-status-flex[_ngcontent-%COMP%]   .arrow-ic[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #cbd5e1;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .main-laudo-content-view[_ngcontent-%COMP%] {\n  height: 100%;\n  overflow-y: auto;\n  padding-right: 4px;\n  position: relative;\n  box-sizing: border-box;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .main-laudo-content-view[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 5px;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .main-laudo-content-view[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #e2e8f0;\n  border-radius: 4px;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .detail-loading-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  height: 100%;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .detail-loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 0.5rem;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .empty-state-view[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  height: 100%;\n  color: #94a3b8;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .empty-state-view[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  margin-bottom: 0.5rem;\n}\n.vmg-split-dashboard-layout[_ngcontent-%COMP%]   .spinner-loader-box[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 2rem 0;\n}\n@media (max-width: 768px) {\n  .vmg-split-dashboard-layout[_ngcontent-%COMP%] {\n    display: block;\n    height: auto;\n    padding: 0.5rem;\n  }\n  .vmg-split-dashboard-layout[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%] {\n    width: 100%;\n    height: auto;\n    max-height: calc(100vh - 140px);\n    display: flex;\n  }\n  .vmg-split-dashboard-layout[_ngcontent-%COMP%]   .main-laudo-content-view[_ngcontent-%COMP%] {\n    width: 100%;\n    height: auto;\n    padding-right: 0;\n    display: none;\n  }\n  .vmg-split-dashboard-layout.detalhe-ativo[_ngcontent-%COMP%]   .sidebar-lotes-list-wrapper[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .vmg-split-dashboard-layout.detalhe-ativo[_ngcontent-%COMP%]   .main-laudo-content-view[_ngcontent-%COMP%] {\n    display: block !important;\n  }\n}\n/*# sourceMappingURL=painel-analise.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PainelAnaliseComponent, [{
    type: Component,
    args: [{ selector: "app-painel-analise", standalone: true, imports: [CommonModule, MatProgressSpinnerModule, MatIconModule, MatButtonModule, GlebaAnaliseComponent], template: `<div class="vmg-split-dashboard-layout" [class.detalhe-ativo]="glebaSelecionadaId() !== null">\r
\r
  <!-- COLUNA DA ESQUERDA: LISTA DE GLEBAS (SIDEBAR) -->\r
  <aside class="sidebar-lotes-list-wrapper">\r
    <div class="sidebar-header-titles">\r
      <h3>Lista de Glebas</h3>\r
      <span class="counter-lbl">{{ listaGlebasSidebar().length }} glebas encontradas</span>\r
    </div>\r
\r
    @if (carregandoLista()) {\r
      <div class="spinner-loader-box">\r
        <mat-spinner diameter="30"></mat-spinner>\r
      </div>\r
    }\r
\r
    <div class="scroller-items-flex-list">\r
      @for (g of listaGlebasSidebar(); track g.idGleba) {\r
        <div class="gleba-sidebar-item-card"\r
             [ngClass]="{ 'active-card': glebaSelecionadaId() == g.idGleba }"\r
             (click)="selecionarGleba(g.idGleba)">\r
\r
          <div class="card-left-info">\r
            <span class="glb-code-txt">GLB-{{ g.idGleba | number:'3.0-0' }}</span>\r
            <h4 class="glb-name-txt">Fazenda {{ g.cultura_declarada }} {{ g.idGleba }}</h4>\r
            <span class="glb-sub-txt">{{ g.codigoCar | slice:0:13 }}... \u2022 {{ g.cultura_declarada }}</span>\r
          </div>\r
\r
          <div class="card-right-status-flex">\r
            <span class="badge-chip-vmg" [ngClass]="g.statusVmg?.toLowerCase() || 'conforme'">\r
              <mat-icon class="icon-bullet">fiber_manual_record</mat-icon>\r
              {{ g.statusVmg === 'NAO_CONFORME' ? 'Alerta' : 'Conforme' }}\r
            </span>\r
            <mat-icon class="arrow-ic">chevron_right</mat-icon>\r
          </div>\r
\r
        </div>\r
      }\r
    </div>\r
  </aside>\r
\r
  <!-- COLUNA DA DIREITA: PAINEL DE DETALHES GLOBAIS DO LEDGER -->\r
  <main class="main-laudo-content-view">\r
    @if (carregandoDetalhe()) {\r
      <div class="detail-loading-overlay">\r
        <mat-spinner diameter="40"></mat-spinner>\r
        <p>Acessando chaves de seguran\xE7a e baixando laudo detalhado...</p>\r
      </div>\r
    }\r
\r
    <!-- Escuta o Output correto e limpa o ID usando a fun\xE7\xE3o criada no seu TS anterior -->\r
    @if (laudoDetalhadoAtivo(); as laudo) {\r
      <app-gleba-analise\r
        [idGleba]="laudo.idGleba"\r
        (aoVoltar)="limparSelecaoMobile()"\r
      ></app-gleba-analise>\r
    } @else if (!carregandoDetalhe()) {\r
      <div class="empty-state-view">\r
        <mat-icon>analytics</mat-icon>\r
        <p>Selecione um talh\xE3o na barra lateral para carregar a matriz de conformidade da Portaria 739/2025.</p>\r
      </div>\r
    }\r
  </main>\r
\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/produtor/painel-analise.component/painel-analise.component.scss */\n.vmg-split-dashboard-layout {\n  display: grid;\n  grid-template-columns: 320px 1fr;\n  gap: 1.5rem;\n  width: 100%;\n  height: calc(100vh - 120px);\n  box-sizing: border-box;\n  background: #f8fafc;\n  padding: 1rem;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  display: flex;\n  flex-direction: column;\n  padding: 1.25rem 1rem;\n  height: 100%;\n  box-sizing: border-box;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .sidebar-header-titles {\n  margin-bottom: 1rem;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .sidebar-header-titles h3 {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #0f172a;\n  margin: 0;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .sidebar-header-titles .counter-lbl {\n  font-size: 0.775rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .scroller-items-flex-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  overflow-y: auto;\n  flex-grow: 1;\n  padding-right: 4px;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .scroller-items-flex-list::-webkit-scrollbar {\n  width: 4px;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .scroller-items-flex-list::-webkit-scrollbar-thumb {\n  background: #cbd5e1;\n  border-radius: 4px;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  cursor: pointer;\n  background: #ffffff;\n  transition: all 0.2s ease-in-out;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card:hover {\n  background: #f8fafc;\n  border-color: #cbd5e1;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card.active-card {\n  background: #f0fdf4;\n  border-color: #bbf7d0;\n  box-shadow: 0 2px 4px rgba(22, 163, 74, 0.04);\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card.active-card .glb-code-txt {\n  color: #15803d;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card.active-card .glb-name-txt {\n  color: #16a34a;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-left-info {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-left-info .glb-code-txt {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: #64748b;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-left-info .glb-name-txt {\n  font-size: 0.875rem;\n  font-weight: 700;\n  color: #1e293b;\n  margin: 2px 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-left-info .glb-sub-txt {\n  font-size: 0.725rem;\n  color: #94a3b8;\n  font-weight: 500;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-right-status-flex {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 0.5rem;\n  flex-shrink: 0;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-right-status-flex .badge-chip-vmg {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 0.7rem;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 20px;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-right-status-flex .badge-chip-vmg.conforme {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-right-status-flex .badge-chip-vmg.conforme .icon-bullet {\n  color: #16a34a;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-right-status-flex .badge-chip-vmg.nao_conforme,\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-right-status-flex .badge-chip-vmg.alerta {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-right-status-flex .badge-chip-vmg.nao_conforme .icon-bullet,\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-right-status-flex .badge-chip-vmg.alerta .icon-bullet {\n  color: #dc2626;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-right-status-flex .badge-chip-vmg.em_analise {\n  background: #fef3c7;\n  color: #d97706;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-right-status-flex .badge-chip-vmg.em_analise .icon-bullet {\n  color: #d97706;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-right-status-flex .badge-chip-vmg .icon-bullet {\n  font-size: 8px;\n  width: 8px;\n  height: 8px;\n}\n.vmg-split-dashboard-layout .sidebar-lotes-list-wrapper .gleba-sidebar-item-card .card-right-status-flex .arrow-ic {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #cbd5e1;\n}\n.vmg-split-dashboard-layout .main-laudo-content-view {\n  height: 100%;\n  overflow-y: auto;\n  padding-right: 4px;\n  position: relative;\n  box-sizing: border-box;\n}\n.vmg-split-dashboard-layout .main-laudo-content-view::-webkit-scrollbar {\n  width: 5px;\n}\n.vmg-split-dashboard-layout .main-laudo-content-view::-webkit-scrollbar-thumb {\n  background: #e2e8f0;\n  border-radius: 4px;\n}\n.vmg-split-dashboard-layout .detail-loading-overlay {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  height: 100%;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.vmg-split-dashboard-layout .detail-loading-overlay p {\n  margin-top: 0.5rem;\n}\n.vmg-split-dashboard-layout .empty-state-view {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  height: 100%;\n  color: #94a3b8;\n}\n.vmg-split-dashboard-layout .empty-state-view mat-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  margin-bottom: 0.5rem;\n}\n.vmg-split-dashboard-layout .spinner-loader-box {\n  display: flex;\n  justify-content: center;\n  padding: 2rem 0;\n}\n@media (max-width: 768px) {\n  .vmg-split-dashboard-layout {\n    display: block;\n    height: auto;\n    padding: 0.5rem;\n  }\n  .vmg-split-dashboard-layout .sidebar-lotes-list-wrapper {\n    width: 100%;\n    height: auto;\n    max-height: calc(100vh - 140px);\n    display: flex;\n  }\n  .vmg-split-dashboard-layout .main-laudo-content-view {\n    width: 100%;\n    height: auto;\n    padding-right: 0;\n    display: none;\n  }\n  .vmg-split-dashboard-layout.detalhe-ativo .sidebar-lotes-list-wrapper {\n    display: none !important;\n  }\n  .vmg-split-dashboard-layout.detalhe-ativo .main-laudo-content-view {\n    display: block !important;\n  }\n}\n/*# sourceMappingURL=painel-analise.component.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PainelAnaliseComponent, { className: "PainelAnaliseComponent", filePath: "src/app/pages/produtor/painel-analise.component/painel-analise.component.ts", lineNumber: 21 });
})();
export {
  PainelAnaliseComponent
};
//# sourceMappingURL=chunk-H2ZEOMKA.mjs.map
