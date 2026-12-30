import './polyfills.server.mjs';
import {
  RelatorioService
} from "./chunk-ODDJUYSY.mjs";
import {
  DashboardProdutorGlebaCardComponent
} from "./chunk-NQS2DG3O.mjs";
import {
  SeletorSafrasComponent
} from "./chunk-H2TB6UVG.mjs";
import "./chunk-PELIYJ6K.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UNTWUXNM.mjs";
import "./chunk-75DSD5SJ.mjs";
import {
  require_terraformer_wkt_parser
} from "./chunk-GYQIIFLQ.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-EL4POW7A.mjs";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-ELVNU3AU.mjs";
import "./chunk-GJ5EGX2Z.mjs";
import "./chunk-FA2XUU27.mjs";
import "./chunk-AF4QVAWH.mjs";
import {
  CommonModule,
  DatePipe,
  DecimalPipe,
  NgClass,
  isPlatformBrowser
} from "./chunk-UNMJMLMA.mjs";
import {
  ChangeDetectorRef,
  Component,
  Input,
  PLATFORM_ID,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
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
} from "./chunk-W6DPN5J2.mjs";
import {
  __toESM
} from "./chunk-ML5XS5HX.mjs";

// src/app/pages/relatorios/produtor/atestado-detalhado.component/atestado-detalhado.component.ts
var wktParser = __toESM(require_terraformer_wkt_parser());
var _forTrack0 = ($index, $item) => $item.fase;
function AtestadoDetalhadoComponent_Conditional_0_For_168_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275element(1, "div", 69);
    \u0275\u0275elementStart(2, "span", 70);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 71);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const evento_r3 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(evento_r3.fase);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 2, evento_r3.data_evento, "dd/MM/yyyy"));
  }
}
function AtestadoDetalhadoComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1", 3);
    \u0275\u0275text(4, "Atestado do Produtor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 4);
    \u0275\u0275text(6, "Documento que comprova a conformidade socioambiental e agr\xEDcola da gleba no per\xEDodo analisado.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 5)(8, "button", 6);
    \u0275\u0275listener("click", function AtestadoDetalhadoComponent_Conditional_0_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.gerarPdfAtestado());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 7)(13, "mat-icon");
    \u0275\u0275text(14, "share");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " Compartilhar ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 8)(17, "div", 9)(18, "div", 10)(19, "mat-icon");
    \u0275\u0275text(20, "gite");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 11)(22, "span", 12);
    \u0275\u0275text(23, "Gleba");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 13);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 14);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 9)(30, "div", 10)(31, "mat-icon");
    \u0275\u0275text(32, "grass");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 11)(34, "span", 12);
    \u0275\u0275text(35, "Cultura Principal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 15);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 14);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 9)(41, "div", 10)(42, "mat-icon");
    \u0275\u0275text(43, "calendar_today");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 11)(45, "span", 12);
    \u0275\u0275text(46, "Per\xEDodo Analisado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span", 16);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "div", 9)(50, "div", 17)(51, "mat-icon");
    \u0275\u0275text(52);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 11)(54, "span", 12);
    \u0275\u0275text(55, "Status do Atestado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "span", 18);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "span", 14);
    \u0275\u0275text(59);
    \u0275\u0275pipe(60, "date");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(61, "div", 19)(62, "h3", 20);
    \u0275\u0275text(63, "Resumo de Conformidade");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "div", 21)(65, "div", 22)(66, "span", 23);
    \u0275\u0275text(67, "Ambiental");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "div", 24)(69, "mat-icon");
    \u0275\u0275text(70);
    \u0275\u0275elementEnd();
    \u0275\u0275text(71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "span", 25);
    \u0275\u0275text(73, "Valida\xE7\xF5es ambientais aprovadas");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(74, "div", 22)(75, "span", 23);
    \u0275\u0275text(76, "Agr\xEDcola");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "div", 24)(78, "mat-icon");
    \u0275\u0275text(79);
    \u0275\u0275elementEnd();
    \u0275\u0275text(80);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "span", 25);
    \u0275\u0275text(82, "Cultura e janela de plantio");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(83, "div", 22)(84, "span", 23);
    \u0275\u0275text(85, "Boas Pr\xE1ticas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "div", 24)(87, "mat-icon");
    \u0275\u0275text(88);
    \u0275\u0275elementEnd();
    \u0275\u0275text(89);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "span", 25);
    \u0275\u0275text(91, "Certificado de BPA v\xE1lido");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(92, "div", 22)(93, "span", 23);
    \u0275\u0275text(94, "ZARC");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(95, "div", 24)(96, "mat-icon");
    \u0275\u0275text(97);
    \u0275\u0275elementEnd();
    \u0275\u0275text(98);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "span", 25);
    \u0275\u0275text(100, "Risco admiss\xEDvel dentro do limite");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(101, "div", 22)(102, "span", 23);
    \u0275\u0275text(103, "Produtividade");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "div", 24)(105, "mat-icon");
    \u0275\u0275text(106);
    \u0275\u0275elementEnd();
    \u0275\u0275text(107);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "span", 25);
    \u0275\u0275text(109);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(110, "div", 26)(111, "div", 27)(112, "h3", 20);
    \u0275\u0275text(113, "Informa\xE7\xF5es da Gleba");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(114, "div", 28)(115, "div", 29)(116, "mat-icon");
    \u0275\u0275text(117, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(118, "div", 30)(119, "span", 31);
    \u0275\u0275text(120, "Munic\xEDpio/UF");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(121, "span", 32);
    \u0275\u0275text(122);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(123, "div", 29)(124, "mat-icon");
    \u0275\u0275text(125, "layers");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(126, "div", 30)(127, "span", 31);
    \u0275\u0275text(128, "C\xF3digo CAR");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(129, "span", 33);
    \u0275\u0275text(130);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(131, "div", 29)(132, "mat-icon");
    \u0275\u0275text(133, "explore");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(134, "div", 30)(135, "span", 31);
    \u0275\u0275text(136, "Coordenadas (Centr\xF3ide)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(137, "span", 34);
    \u0275\u0275text(138);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(139, "div", 29)(140, "mat-icon");
    \u0275\u0275text(141, "event_available");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(142, "div", 30)(143, "span", 31);
    \u0275\u0275text(144, "Data de Cadastro");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(145, "span", 32);
    \u0275\u0275text(146);
    \u0275\u0275pipe(147, "date");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(148, "div", 35)(149, "h3", 20);
    \u0275\u0275text(150, "Mapa da Gleba");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(151, "div", 36);
    \u0275\u0275element(152, "div", 37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(153, "div", 26)(154, "div", 19)(155, "div", 38)(156, "h3", 20);
    \u0275\u0275text(157, "Linha do Tempo da Safra Baseada no Zarc");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(158, "div", 39)(159, "span", 40);
    \u0275\u0275text(160, "?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(161, "div", 41)(162, "strong");
    \u0275\u0275text(163, "O per\xEDodo ZARC");
    \u0275\u0275elementEnd();
    \u0275\u0275text(164, " (janela de plantio do Zoneamento Agr\xEDcola de Risco Clim\xE1tico) \xE9 o intervalo de tempo ideal e de menor risco clim\xE1tico recomendado para a semeadura e o plantio de uma cultura agr\xEDcola em cada munic\xEDpio brasileiro. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(165, "div", 42);
    \u0275\u0275element(166, "div", 43);
    \u0275\u0275repeaterCreate(167, AtestadoDetalhadoComponent_Conditional_0_For_168_Template, 7, 5, "div", 44, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(169, "div", 45)(170, "h3", 46);
    \u0275\u0275text(171, "Produtividade");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(172, "div", 47);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(173, "svg", 48);
    \u0275\u0275element(174, "path", 49)(175, "path", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(176, "div", 51)(177, "span", 52);
    \u0275\u0275text(178);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(179, "span", 53);
    \u0275\u0275text(180, "sc/ha");
    \u0275\u0275element(181, "br");
    \u0275\u0275text(182, "Estimado");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(183, "div", 54)(184, "div")(185, "span", 12);
    \u0275\u0275text(186, "Declarado:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(187, "span", 55);
    \u0275\u0275text(188);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(189, "div")(190, "span", 12);
    \u0275\u0275text(191, "Ref. Regional:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(192, "span", 55);
    \u0275\u0275text(193);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(194, "div", 19)(195, "h3", 56)(196, "mat-icon", 57);
    \u0275\u0275text(197, "shield");
    \u0275\u0275elementEnd();
    \u0275\u0275text(198, " Informa\xE7\xF5es do Atestado ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(199, "div", 58)(200, "div")(201, "span", 59);
    \u0275\u0275text(202, "C\xF3digo do Atestado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(203, "span", 60);
    \u0275\u0275text(204);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(205, "div")(206, "span", 59);
    \u0275\u0275text(207, "\xD3rg\xE3o Emissor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(208, "span", 61);
    \u0275\u0275text(209);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(210, "div")(211, "span", 59);
    \u0275\u0275text(212, "M\xE9todo de Valida\xE7\xE3o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(213, "span", 62);
    \u0275\u0275text(214);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(215, "div")(216, "span", 59);
    \u0275\u0275text(217, "Validade");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(218, "span", 62);
    \u0275\u0275text(219);
    \u0275\u0275pipe(220, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(221, "div", 63)(222, "div", 64)(223, "span", 65);
    \u0275\u0275text(224, "Hash do Documento (Blockchain)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(225, "code", 66);
    \u0275\u0275text(226);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(227, "button", 67);
    \u0275\u0275listener("click", function AtestadoDetalhadoComponent_Conditional_0_Template_button_click_227_listener() {
      const dados_r4 = \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copiarTexto(dados_r4.metadados_atestado.hash_documento_blockchain));
    });
    \u0275\u0275elementStart(228, "mat-icon");
    \u0275\u0275text(229, "content_copy");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(230, "div", 68)(231, "mat-icon");
    \u0275\u0275text(232, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275text(233, " Este atestado possui validade jur\xEDdica e foi emitido com base nas valida\xE7\xF5es estabelecidas pela Portaria SDI/MAPA n\xBA 739/2025. ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const dados_r4 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", ctx_r1.gerandoPdf());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.gerandoPdf() ? "Processando..." : "Download PDF", " ");
    \u0275\u0275advance(13);
    \u0275\u0275property("title", dados_r4.cabecalho.nome_gleba);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(dados_r4.cabecalho.nome_gleba);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xC1rea: ", \u0275\u0275pipeBind2(28, 44, dados_r4.cabecalho.area_hectares, "1.2-2"), " ha");
    \u0275\u0275advance(9);
    \u0275\u0275property("title", dados_r4.cabecalho.cultura_principal);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(dados_r4.cabecalho.cultura_principal);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Safra: ", dados_r4.cabecalho.safra);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.periodoFormatado);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", dados_r4.cabecalho.status_atestado === "REPROVADO" ? "bg-danger text-white" : "bg-light-green text-green");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dados_r4.cabecalho.status_atestado === "REPROVADO" ? "cancel" : "check_circle");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", dados_r4.cabecalho.status_atestado === "REPROVADO" ? "text-danger" : "text-success");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dados_r4.cabecalho.status_atestado, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Emitido em ", \u0275\u0275pipeBind2(60, 47, dados_r4.cabecalho.data_emissao_atestado, "dd/MM/yyyy"));
    \u0275\u0275advance(9);
    \u0275\u0275property("ngClass", dados_r4.conformidade.ambiental_conforme ? "text-success" : "text-danger");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dados_r4.conformidade.ambiental_conforme ? "check_circle" : "cancel");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dados_r4.conformidade.ambiental_conforme ? "Conforme" : "Divergente", " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", dados_r4.conformidade.agricola_conforme ? "text-success" : "text-danger");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dados_r4.conformidade.agricola_conforme ? "check_circle" : "cancel");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dados_r4.conformidade.agricola_conforme ? "Conforme" : "Divergente", " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", dados_r4.conformidade.boas_praticas_conforme ? "text-success" : "text-warning");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dados_r4.conformidade.boas_praticas_conforme ? "check_circle" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dados_r4.conformidade.boas_praticas_conforme ? "Conforme" : "Pendente", " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", dados_r4.conformidade.zarc_conforme ? "text-success" : "text-warning");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dados_r4.conformidade.zarc_conforme ? "check_circle" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dados_r4.conformidade.zarc_conforme ? "Conforme" : "Fora da Janela", " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", dados_r4.conformidade.produtividade_conforme ? "text-success" : "text-danger");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(dados_r4.conformidade.produtividade_conforme ? "check_circle" : "cancel");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dados_r4.conformidade.produtividade_conforme ? "Conforme" : "Divergente", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", dados_r4.conformidade.produtividade_estimada_sacas, " sc/ha estimado");
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(dados_r4.informacoes_gerais.municipio_uf);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(dados_r4.informacoes_gerais.codigo_car);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(dados_r4.informacoes_gerais.coordenadas_centroide);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(147, 50, dados_r4.informacoes_gerais.data_cadastro, "dd/MM/yyyy"));
    \u0275\u0275advance(21);
    \u0275\u0275repeater(dados_r4.linha_tempo_safra);
    \u0275\u0275advance(8);
    \u0275\u0275attribute("stroke-dasharray", dados_r4.produtividade.estimado_ia_sacas_ha / (dados_r4.produtividade.referencia_regional_sacas_ha || 100) * 100 + ", 100");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(dados_r4.produtividade.estimado_ia_sacas_ha);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1("", dados_r4.produtividade.declarado_sacas_ha, " sc/ha");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", dados_r4.produtividade.referencia_regional_sacas_ha, " sc/ha");
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(dados_r4.metadados_atestado.codigo_atestado);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(dados_r4.metadados_atestado.orgao_emissor);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(dados_r4.metadados_atestado.metodo_validacao);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(220, 53, dados_r4.metadados_atestado.validade_inicio, "dd/MM/yyyy"), " a ", dados_r4.metadados_atestado.validade_fim, " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(dados_r4.metadados_atestado.hash_documento_blockchain);
  }
}
var AtestadoDetalhadoComponent = class _AtestadoDetalhadoComponent {
  platformId = inject(PLATFORM_ID);
  cdr = inject(ChangeDetectorRef);
  relatorioService = inject(RelatorioService);
  dadosAtestado;
  gleba;
  atestado = signal(null, ...ngDevMode ? [{ debugName: "atestado" }] : []);
  gerandoPdf = signal(false, ...ngDevMode ? [{ debugName: "gerandoPdf" }] : []);
  map;
  geoJsonLayer;
  LeafletCore;
  latPadrao = -13.97581;
  lonPadrao = -59.757567;
  ngOnChanges(changes) {
    if (changes["dadosAtestado"] && this.dadosAtestado) {
      this.atestado.set(this.dadosAtestado);
      if (isPlatformBrowser(this.platformId)) {
        setTimeout(() => {
          if (this.map) {
            this.desenharPoligonosGlebas();
          } else {
            this.inicializarMiniMapa();
          }
        }, 100);
      }
    }
    if (changes["gleba"] && !changes["gleba"].firstChange) {
      if (isPlatformBrowser(this.platformId) && this.map) {
        setTimeout(() => this.desenharPoligonosGlebas(), 150);
      }
    }
  }
  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId))
      return;
    this.inicializarMiniMapa();
  }
  async inicializarMiniMapa() {
    try {
      const leafletModule = await import("./chunk-WEHJX5ZE.mjs");
      this.LeafletCore = leafletModule.default || leafletModule;
      const elMapa = document.getElementById("mini-mapa-gleba-detalhe");
      if (!elMapa)
        return;
      if (this.map) {
        this.map.remove();
      }
      this.map = this.LeafletCore.map("mini-mapa-gleba-detalhe", {
        center: [-20.876843, -47.073092],
        zoom: 15,
        zoomControl: true,
        attributionControl: false
      });
      this.LeafletCore.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { attribution: "Tiles \xA9 Esri", maxZoom: 19, maxNativeZoom: 18 }).addTo(this.map);
      this.geoJsonLayer = this.LeafletCore.geoJSON(null, {
        coordsToLatLng: (coords) => {
          return new this.LeafletCore.LatLng(coords[1], coords[0]);
        }
      }).addTo(this.map);
      setTimeout(() => {
        if (this.map) {
          this.map.invalidateSize();
          this.desenharPoligonosGlebas();
        }
      }, 200);
    } catch (error) {
      console.error("Erro ao inicializar mapa:", error);
    }
  }
  desenharPoligonosGlebas() {
    if (!this.map || !this.geoJsonLayer || !this.dadosAtestado)
      return;
    this.geoJsonLayer.clearLayers();
    const recursosGeoJson = [];
    try {
      const stringWkt = this.dadosAtestado?.informacoes_gerais?.geometria_wkt || this.dadosAtestado?.geometria_wkt || this.gleba?.wkt || this.gleba?.geometria || this.dadosAtestado?.informacoes_gerais?.coordenadas_centroide;
      if (!stringWkt) {
        console.warn("Nenhuma geometria WKT encontrada para renderizar no mapa.");
        return;
      }
      const geoJsonGeometria = wktParser.parse(stringWkt);
      recursosGeoJson.push({
        type: "Feature",
        geometry: geoJsonGeometria,
        properties: {
          id_gleba: this.dadosAtestado.cabecalho?.nome_gleba,
          status_vmg: this.dadosAtestado.cabecalho?.status_atestado
        }
      });
      this.cdr.detectChanges();
    } catch (error) {
      console.error("Erro ao processar WKT da gleba:", error);
    }
    if (recursosGeoJson.length > 0) {
      this.geoJsonLayer.addData({
        type: "FeatureCollection",
        features: recursosGeoJson
      });
      this.geoJsonLayer.setStyle((feature) => {
        const statusVmg = feature?.properties?.status_vmg;
        if (statusVmg === "REPROVADO" || statusVmg === "N\xC3O APTO") {
          return { color: "#ef4444", fillColor: "#ef4444", fillOpacity: 0.4, weight: 3 };
        } else if (statusVmg === "PENDENTE" || statusVmg === "EM AN\xC1LISE") {
          return { color: "#f97316", fillColor: "#f97316", fillOpacity: 0.35, weight: 3, dashArray: "6, 6" };
        } else {
          return { color: "#00ff66", fillColor: "#22c55e", fillOpacity: 0.35, weight: 3 };
        }
      });
      setTimeout(() => {
        if (this.map) {
          this.map.invalidateSize();
          const limites = this.geoJsonLayer.getBounds();
          if (limites.isValid()) {
            this.map.fitBounds(limites, { padding: [30, 30], maxZoom: 17 });
          } else {
            this.map.setView([-20.876843, -47.073092], 15);
          }
          this.cdr.detectChanges();
        }
      }, 150);
    }
  }
  copiarTexto(texto) {
    if (isPlatformBrowser(this.platformId)) {
      navigator.clipboard.writeText(texto);
      alert("Informa\xE7\xE3o copiada!");
    }
  }
  gerarPdfAtestado() {
    if (!isPlatformBrowser(this.platformId))
      return;
    this.gerandoPdf.set(true);
    this.relatorioService.exportarAtestadoPdf(this.gleba.id_gleba).subscribe({
      next: (arquivoBlob) => {
        const urlBlob = window.URL.createObjectURL(arquivoBlob);
        const gatilhoDownload = document.createElement("a");
        gatilhoDownload.href = urlBlob;
        gatilhoDownload.download = `Atestado_VMG_Gleba_${this.gleba.id_gleba}.pdf`;
        document.body.appendChild(gatilhoDownload);
        gatilhoDownload.click();
        document.body.removeChild(gatilhoDownload);
        window.URL.revokeObjectURL(urlBlob);
        this.gerandoPdf.set(false);
      },
      error: (err) => {
        console.error("Falha ao baixar PDF:", err);
        alert("N\xE3o foi poss\xEDvel gerar o PDF oficial.");
        this.gerandoPdf.set(false);
      }
    });
  }
  get periodoFormatado() {
    const periodo = this.atestado()?.cabecalho?.periodo_analisado;
    if (!periodo)
      return "N\xE3o informado";
    return periodo.split(" a ").map((data) => {
      const partes = data.split("-");
      return partes.length === 3 ? `${partes[2]}/${partes[1]}/${partes[0]}` : data;
    }).join(" a ");
  }
  ngOnDestroy() {
    if (this.map) {
      this.map.remove();
    }
  }
  static \u0275fac = function AtestadoDetalhadoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AtestadoDetalhadoComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AtestadoDetalhadoComponent, selectors: [["app-atestado-detalhado"]], inputs: { dadosAtestado: "dadosAtestado", gleba: "gleba" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 1, consts: [["id", "atestado-imprimir-escopo", 1, "vmg-documento-container"], [1, "vmg-topo-acoes"], [1, "vmg-topo-titulos"], [1, "vmg-main-title"], [1, "vmg-main-subtitle"], [1, "vmg-buttons-group", "vmg-no-print"], ["mat-stroked-button", "", 1, "vmg-btn-white", 3, "click", "disabled"], ["mat-flat-button", "", 1, "vmg-btn-green"], [1, "vmg-grid-cabecalho"], [1, "vmg-card-meta"], [1, "vmg-meta-icon", "bg-light-green", "text-green"], [1, "vmg-meta-txt"], [1, "vmg-lbl"], [1, "vmg-val", "font-bold", 3, "title"], [1, "vmg-sub"], [1, "vmg-val", "font-bold", "text-green", 3, "title"], [1, "vmg-val", "font-medium"], [1, "vmg-meta-icon", 3, "ngClass"], [1, "vmg-status-final-txt", 3, "ngClass"], [1, "vmg-secao-box"], [1, "vmg-secao-titulo"], [1, "vmg-grid-conformidade"], [1, "vmg-item-conf"], [1, "vmg-conf-lbl"], [1, "vmg-conf-status", 3, "ngClass"], [1, "vmg-conf-sub"], [1, "vmg-duas-colunas"], [1, "vmg-secao-box", "col-fix"], [1, "vmg-lista-info"], [1, "vmg-info-item"], [1, "vmg-info-pair"], [1, "vmg-info-lbl-sub"], [1, "vmg-info-val-sub"], [1, "vmg-info-val-sub", "text-break", "font-mono"], [1, "vmg-info-val-sub", "font-mono"], [1, "vmg-secao-box", "col-flex"], [1, "mini-mapa-frame"], ["id", "mini-mapa-gleba-detalhe", 1, "mapa-canvas"], [1, "vmg-titulo-wrapper"], [1, "vmg-tooltip-container"], [1, "vmg-icone-ajuda"], [1, "vmg-tooltip-texto"], [1, "vmg-timeline-horizontal"], [1, "vmg-timeline-line"], [1, "vmg-timeline-node"], [1, "vmg-secao-box", "text-center", "flex-center"], [1, "vmg-secao-titulo", "text-left", "w-full"], [1, "vmg-donut-chart-box"], ["viewBox", "0 0 36 36", 1, "vmg-donut-svg"], ["d", "M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831", 1, "vmg-donut-bg"], ["d", "M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831", 1, "vmg-donut-fill"], [1, "vmg-donut-center-txt"], [1, "vmg-donut-num"], [1, "vmg-donut-unit"], [1, "vmg-chart-legendas"], [1, "font-bold", "text-white"], [1, "vmg-secao-titulo", "flex-center", "gap-1"], [1, "text-muted"], [1, "vmg-grid-rastreabilidade"], [1, "vmg-lbl-rastre"], [1, "vmg-val-rastre", "font-bold", "text-green", "font-mono"], [1, "vmg-val-rastre", "text-xs", "leading-sm"], [1, "vmg-val-rastre"], [1, "vmg-hash-bar"], [1, "vmg-hash-meta", "truncate"], [1, "vmg-lbl-hash-top"], [1, "vmg-hash-code", "font-mono", "font-bold"], ["mat-icon-button", "", "title", "Copiar Hash", 1, "vmg-btn-copy", 3, "click"], [1, "vmg-legal-footer"], [1, "vmg-node-circle"], [1, "vmg-node-fase"], [1, "vmg-node-data"]], template: function AtestadoDetalhadoComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, AtestadoDetalhadoComponent_Conditional_0_Template, 234, 56, "div", 0);
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275conditional((tmp_0_0 = ctx.atestado()) ? 0 : -1, tmp_0_0);
    }
  }, dependencies: [CommonModule, NgClass, MatIconModule, MatIcon, MatButtonModule, MatButton, MatIconButton, DecimalPipe, DatePipe], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n  background-color: #040a06;\n  color: #e2e8f0;\n}\n.layout-pagina-atestado[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 320px 1fr;\n  gap: 20px;\n  max-width: 1440px;\n  margin: 0 auto;\n  padding: 20px;\n  background-color: #040a06;\n}\n@media (max-width: 1024px) {\n  .layout-pagina-atestado[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.coluna-sidebar-glebas[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.coluna-conteudo-atestado[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 0;\n}\n  app-dashboard-produtor-gleba-card {\n  display: block;\n  width: 100%;\n}\n  app-dashboard-produtor-gleba-card .mat-mdc-card, \n  app-dashboard-produtor-gleba-card .card, \n  app-dashboard-produtor-gleba-card .card-glebas-container {\n  background-color: #07140b !important;\n  border: 1px solid #1a3822 !important;\n  border-radius: 8px !important;\n  padding: 16px !important;\n  color: #e2e8f0 !important;\n  box-shadow: none !important;\n}\n  app-dashboard-produtor-gleba-card .titulo-secao, \n  app-dashboard-produtor-gleba-card h2, \n  app-dashboard-produtor-gleba-card h3, \n  app-dashboard-produtor-gleba-card h4 {\n  font-size: 13px !important;\n  font-weight: 800 !important;\n  color: #a3e635 !important;\n  letter-spacing: 0.05em !important;\n  text-transform: uppercase !important;\n  margin-bottom: 12px !important;\n}\n  app-dashboard-produtor-gleba-card .campo-busca, \n  app-dashboard-produtor-gleba-card .mat-mdc-form-field {\n  margin-bottom: 16px !important;\n  width: 100% !important;\n}\n  app-dashboard-produtor-gleba-card .campo-busca input, \n  app-dashboard-produtor-gleba-card .mat-mdc-form-field input {\n  width: 100% !important;\n  background: rgba(255, 255, 255, 0.03) !important;\n  border: 1px solid #1a3822 !important;\n  border-radius: 6px !important;\n  padding: 8px 12px !important;\n  color: #ffffff !important;\n  font-size: 13px !important;\n}\n  app-dashboard-produtor-gleba-card .campo-busca input::placeholder, \n  app-dashboard-produtor-gleba-card .mat-mdc-form-field input::placeholder {\n  color: #94a3b8 !important;\n}\n  app-dashboard-produtor-gleba-card .campo-busca input:focus, \n  app-dashboard-produtor-gleba-card .mat-mdc-form-field input:focus {\n  border-color: #00ff66 !important;\n}\n  app-dashboard-produtor-gleba-card .lista-glebas {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card, \n  app-dashboard-produtor-gleba-card .gleba-item {\n  background: rgba(255, 255, 255, 0.02) !important;\n  border: 1px solid #1a3822 !important;\n  border-radius: 6px !important;\n  padding: 12px !important;\n  cursor: pointer !important;\n  transition: all 0.2s ease !important;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card:hover, \n  app-dashboard-produtor-gleba-card .gleba-item:hover {\n  border-color: rgba(0, 255, 102, 0.4) !important;\n  background: rgba(0, 255, 102, 0.03) !important;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card.ativo, \n  app-dashboard-produtor-gleba-card .item-gleba-card.selected, \n  app-dashboard-produtor-gleba-card .item-gleba-card.active, \n  app-dashboard-produtor-gleba-card .gleba-item.ativo, \n  app-dashboard-produtor-gleba-card .gleba-item.selected, \n  app-dashboard-produtor-gleba-card .gleba-item.active {\n  border: 1px solid #00ff66 !important;\n  background: rgba(0, 255, 102, 0.05) !important;\n  box-shadow: 0 0 10px rgba(0, 255, 102, 0.15) !important;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card .header-card, \n  app-dashboard-produtor-gleba-card .gleba-item .header-card {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 6px;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card .header-card .id-gleba, \n  app-dashboard-produtor-gleba-card .item-gleba-card .header-card .codigo-id, \n  app-dashboard-produtor-gleba-card .gleba-item .header-card .id-gleba, \n  app-dashboard-produtor-gleba-card .gleba-item .header-card .codigo-id {\n  font-size: 15px !important;\n  font-weight: 800 !important;\n  color: #ffffff !important;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card .header-card .badge-status, \n  app-dashboard-produtor-gleba-card .item-gleba-card .header-card .tag-talhao, \n  app-dashboard-produtor-gleba-card .gleba-item .header-card .badge-status, \n  app-dashboard-produtor-gleba-card .gleba-item .header-card .tag-talhao {\n  font-size: 10px !important;\n  font-weight: 800 !important;\n  padding: 2px 6px !important;\n  border-radius: 4px !important;\n  letter-spacing: 0.05em !important;\n  background: rgba(0, 255, 102, 0.15) !important;\n  color: #00ff66 !important;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card .header-card .badge-status.nao-conforme, \n  app-dashboard-produtor-gleba-card .item-gleba-card .header-card .badge-status.reprovado, \n  app-dashboard-produtor-gleba-card .item-gleba-card .header-card .tag-talhao.nao-conforme, \n  app-dashboard-produtor-gleba-card .item-gleba-card .header-card .tag-talhao.reprovado, \n  app-dashboard-produtor-gleba-card .gleba-item .header-card .badge-status.nao-conforme, \n  app-dashboard-produtor-gleba-card .gleba-item .header-card .badge-status.reprovado, \n  app-dashboard-produtor-gleba-card .gleba-item .header-card .tag-talhao.nao-conforme, \n  app-dashboard-produtor-gleba-card .gleba-item .header-card .tag-talhao.reprovado {\n  background: rgba(239, 68, 68, 0.15) !important;\n  color: #ef4444 !important;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card .nome-talhao, \n  app-dashboard-produtor-gleba-card .item-gleba-card .nome-gleba, \n  app-dashboard-produtor-gleba-card .gleba-item .nome-talhao, \n  app-dashboard-produtor-gleba-card .gleba-item .nome-gleba {\n  font-size: 14px !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n  margin-bottom: 6px !important;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card .meta-detalhes, \n  app-dashboard-produtor-gleba-card .item-gleba-card .info-sub, \n  app-dashboard-produtor-gleba-card .gleba-item .meta-detalhes, \n  app-dashboard-produtor-gleba-card .gleba-item .info-sub {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px !important;\n  color: #94a3b8 !important;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card .meta-detalhes .cultura, \n  app-dashboard-produtor-gleba-card .item-gleba-card .info-sub .cultura, \n  app-dashboard-produtor-gleba-card .gleba-item .meta-detalhes .cultura, \n  app-dashboard-produtor-gleba-card .gleba-item .info-sub .cultura {\n  color: #94a3b8 !important;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card .meta-detalhes .area, \n  app-dashboard-produtor-gleba-card .item-gleba-card .info-sub .area, \n  app-dashboard-produtor-gleba-card .gleba-item .meta-detalhes .area, \n  app-dashboard-produtor-gleba-card .gleba-item .info-sub .area {\n  color: #ffffff !important;\n  font-weight: 600 !important;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card .localizacao, \n  app-dashboard-produtor-gleba-card .gleba-item .localizacao {\n  font-size: 11px !important;\n  color: #94a3b8 !important;\n  margin-top: 6px !important;\n}\n.vmg-documento-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  width: 100%;\n  font-family: "Inter", sans-serif;\n  color: #e2e8f0;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-topo-acoes[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  width: 100%;\n  margin-bottom: 4px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-topo-acoes[_ngcontent-%COMP%]   .vmg-main-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: #ffffff;\n  margin: 0;\n  letter-spacing: -0.025em;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-topo-acoes[_ngcontent-%COMP%]   .vmg-main-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #94a3b8;\n  margin: 6px 0 0 0;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-buttons-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-shrink: 0;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-buttons-group[_ngcontent-%COMP%]   .vmg-btn-white[_ngcontent-%COMP%] {\n  border: 1px solid #1a3822 !important;\n  color: #ffffff !important;\n  background: rgba(255, 255, 255, 0.05) !important;\n  font-weight: 600 !important;\n  font-size: 13px !important;\n  height: 38px !important;\n  border-radius: 6px !important;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-buttons-group[_ngcontent-%COMP%]   .vmg-btn-green[_ngcontent-%COMP%] {\n  background-color: #15803d !important;\n  color: #ffffff !important;\n  font-weight: 600 !important;\n  font-size: 13px !important;\n  height: 38px !important;\n  border-radius: 6px !important;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-cabecalho[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 16px;\n  width: 100%;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-cabecalho[_ngcontent-%COMP%]   .vmg-card-meta[_ngcontent-%COMP%] {\n  background: #07140b;\n  padding: 16px;\n  border-radius: 12px;\n  border: 1px solid #1a3822;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-cabecalho[_ngcontent-%COMP%]   .vmg-card-meta[_ngcontent-%COMP%]   .vmg-meta-icon[_ngcontent-%COMP%] {\n  padding: 10px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 42px;\n  height: 42px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-cabecalho[_ngcontent-%COMP%]   .vmg-card-meta[_ngcontent-%COMP%]   .vmg-meta-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-cabecalho[_ngcontent-%COMP%]   .vmg-card-meta[_ngcontent-%COMP%]   .vmg-meta-icon[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-cabecalho[_ngcontent-%COMP%]   .vmg-card-meta[_ngcontent-%COMP%]   .vmg-meta-txt[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-cabecalho[_ngcontent-%COMP%]   .vmg-card-meta[_ngcontent-%COMP%]   .vmg-meta-txt[_ngcontent-%COMP%]   .vmg-lbl[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #94a3b8;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.025em;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-cabecalho[_ngcontent-%COMP%]   .vmg-card-meta[_ngcontent-%COMP%]   .vmg-meta-txt[_ngcontent-%COMP%]   .vmg-val[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #ffffff;\n  margin-top: 3px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-cabecalho[_ngcontent-%COMP%]   .vmg-card-meta[_ngcontent-%COMP%]   .vmg-meta-txt[_ngcontent-%COMP%]   .vmg-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #94a3b8;\n  margin-top: 2px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-cabecalho[_ngcontent-%COMP%]   .vmg-card-meta[_ngcontent-%COMP%]   .vmg-meta-txt[_ngcontent-%COMP%]   .vmg-status-final-txt[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  margin-top: 3px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-secao-box[_ngcontent-%COMP%] {\n  background: #07140b !important;\n  padding: 24px !important;\n  border-radius: 12px !important;\n  border: 1px solid #1a3822 !important;\n  width: 100% !important;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-secao-box[_ngcontent-%COMP%]   .vmg-secao-titulo[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: #a3e635;\n  margin: 0 0 20px 0;\n  border-bottom: 1px solid #1a3822;\n  padding-bottom: 10px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-conformidade[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 20px;\n  width: 100%;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-conformidade[_ngcontent-%COMP%]   .vmg-item-conf[_ngcontent-%COMP%] {\n  border-right: 1px solid #1a3822;\n  padding-right: 16px;\n  display: flex;\n  flex-direction: column;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-conformidade[_ngcontent-%COMP%]   .vmg-item-conf[_ngcontent-%COMP%]:last-child {\n  border-right: none;\n  padding-right: 0;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-conformidade[_ngcontent-%COMP%]   .vmg-item-conf[_ngcontent-%COMP%]   .vmg-conf-lbl[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: #94a3b8;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-conformidade[_ngcontent-%COMP%]   .vmg-item-conf[_ngcontent-%COMP%]   .vmg-conf-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 14px;\n  font-weight: 700;\n  margin: 8px 0;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-conformidade[_ngcontent-%COMP%]   .vmg-item-conf[_ngcontent-%COMP%]   .vmg-conf-status[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-conformidade[_ngcontent-%COMP%]   .vmg-item-conf[_ngcontent-%COMP%]   .vmg-conf-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #94a3b8;\n  line-height: 1.3;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-duas-colunas[_ngcontent-%COMP%] {\n  display: grid !important;\n  grid-template-columns: 1fr 1fr !important;\n  gap: 20px !important;\n  width: 100% !important;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-duas-colunas[_ngcontent-%COMP%]   .vmg-secao-box[_ngcontent-%COMP%] {\n  height: 100% !important;\n  margin: 0 !important;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-lista-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-lista-info[_ngcontent-%COMP%]   .vmg-info-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-lista-info[_ngcontent-%COMP%]   .vmg-info-item[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #a3e635;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  margin-top: 2px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-lista-info[_ngcontent-%COMP%]   .vmg-info-item[_ngcontent-%COMP%]   .vmg-info-pair[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-lista-info[_ngcontent-%COMP%]   .vmg-info-item[_ngcontent-%COMP%]   .vmg-info-pair[_ngcontent-%COMP%]   .vmg-info-lbl-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #94a3b8;\n  font-weight: 500;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-lista-info[_ngcontent-%COMP%]   .vmg-info-item[_ngcontent-%COMP%]   .vmg-info-pair[_ngcontent-%COMP%]   .vmg-info-val-sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: #ffffff;\n  margin-top: 3px;\n  line-height: 1.4;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-timeline-horizontal[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  position: relative;\n  padding: 24px 20px 10px 20px;\n  margin-top: 20px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-timeline-horizontal[_ngcontent-%COMP%]   .vmg-timeline-line[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 30px;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background-color: #1a3822;\n  z-index: 1;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-timeline-horizontal[_ngcontent-%COMP%]   .vmg-timeline-node[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  position: relative;\n  z-index: 2;\n  min-width: 80px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-timeline-horizontal[_ngcontent-%COMP%]   .vmg-timeline-node[_ngcontent-%COMP%]   .vmg-node-circle[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  border: 3px solid #07140b;\n  box-shadow: 0 0 0 2px #00ff66;\n  background: #00ff66;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-timeline-horizontal[_ngcontent-%COMP%]   .vmg-timeline-node[_ngcontent-%COMP%]   .vmg-node-fase[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: #ffffff;\n  margin-top: 10px;\n  white-space: nowrap;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-timeline-horizontal[_ngcontent-%COMP%]   .vmg-timeline-node[_ngcontent-%COMP%]   .vmg-node-data[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #94a3b8;\n  margin-top: 3px;\n  white-space: nowrap;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-donut-chart-box[_ngcontent-%COMP%] {\n  position: relative;\n  width: 120px;\n  height: 120px;\n  margin: 16px auto;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-donut-chart-box[_ngcontent-%COMP%]   .vmg-donut-svg[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-donut-chart-box[_ngcontent-%COMP%]   .vmg-donut-bg[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: rgba(255, 255, 255, 0.05);\n  stroke-width: 4;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-donut-chart-box[_ngcontent-%COMP%]   .vmg-donut-fill[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: #00ff66;\n  stroke-width: 4;\n  stroke-linecap: round;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-donut-chart-box[_ngcontent-%COMP%]   .vmg-donut-center-txt[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  line-height: 1.1;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-donut-chart-box[_ngcontent-%COMP%]   .vmg-donut-center-txt[_ngcontent-%COMP%]   .vmg-donut-num[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: #ffffff;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-donut-chart-box[_ngcontent-%COMP%]   .vmg-donut-center-txt[_ngcontent-%COMP%]   .vmg-donut-unit[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #94a3b8;\n  text-align: center;\n  font-weight: 600;\n  margin-top: 1px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-chart-legendas[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 32px;\n  font-size: 12px;\n  color: #94a3b8;\n  margin-top: 12px;\n  border-top: 1px solid #1a3822;\n  padding-top: 12px;\n  width: 100%;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-rastreabilidade[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 24px;\n  font-size: 13px;\n  margin-bottom: 20px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-rastreabilidade[_ngcontent-%COMP%]   .vmg-lbl-rastre[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  display: block;\n  margin-bottom: 6px;\n  font-weight: 500;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-grid-rastreabilidade[_ngcontent-%COMP%]   .vmg-val-rastre[_ngcontent-%COMP%] {\n  color: #ffffff;\n  font-weight: 600;\n  display: block;\n  line-height: 1.4;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-hash-bar[_ngcontent-%COMP%] {\n  background-color: rgba(255, 255, 255, 0.02);\n  padding: 14px 16px;\n  border-radius: 8px;\n  border: 1px solid #1a3822;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-hash-bar[_ngcontent-%COMP%]   .vmg-hash-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-hash-bar[_ngcontent-%COMP%]   .vmg-hash-meta[_ngcontent-%COMP%]   .vmg-lbl-hash-top[_ngcontent-%COMP%] {\n  font-size: 10px;\n  text-transform: uppercase;\n  color: #94a3b8;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-hash-bar[_ngcontent-%COMP%]   .vmg-hash-meta[_ngcontent-%COMP%]   .vmg-hash-code[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #a3e635;\n  margin-top: 4px;\n  font-family: monospace;\n  font-weight: 600;\n  word-break: break-all;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-hash-bar[_ngcontent-%COMP%]   .vmg-btn-copy[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  cursor: pointer;\n  border: none;\n  background: transparent;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-hash-bar[_ngcontent-%COMP%]   .vmg-btn-copy[_ngcontent-%COMP%]:hover {\n  color: #ffffff;\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-legal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: rgba(0, 255, 102, 0.05);\n  padding: 12px 16px;\n  border-radius: 6px;\n  font-size: 12px;\n  color: #00ff66;\n  margin-top: 20px;\n  font-weight: 500;\n  border: 1px solid rgba(0, 255, 102, 0.15);\n}\n.vmg-documento-container[_ngcontent-%COMP%]   .vmg-legal-footer[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.bg-light-green[_ngcontent-%COMP%] {\n  background: rgba(0, 255, 102, 0.1);\n}\n.bg-success[_ngcontent-%COMP%] {\n  background: #15803d;\n}\n.bg-danger[_ngcontent-%COMP%] {\n  background: #ef4444;\n}\n.text-green[_ngcontent-%COMP%] {\n  color: #00ff66;\n}\n.text-success[_ngcontent-%COMP%] {\n  color: #00ff66 !important;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: #ef4444 !important;\n}\n.text-warning[_ngcontent-%COMP%] {\n  color: #f59e0b !important;\n}\n.truncate[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.flex-center[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n}\n.w-full[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.text-left[_ngcontent-%COMP%] {\n  text-align: left;\n}\n.mini-mapa-frame[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 220px;\n  min-height: 220px;\n  border-radius: 8px;\n  overflow: hidden;\n  position: relative;\n  border: 1px solid #1a3822;\n}\n.mini-mapa-frame[_ngcontent-%COMP%]   #mini-mapa-gleba-detalhe[_ngcontent-%COMP%], \n.mini-mapa-frame[_ngcontent-%COMP%]   .mapa-canvas[_ngcontent-%COMP%] {\n  width: 100% !important;\n  height: 100% !important;\n  min-height: 220px !important;\n  display: block !important;\n}\n.vmg-titulo-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 0;\n}\n.vmg-titulo-wrapper[_ngcontent-%COMP%]   .vmg-secao-titulo[_ngcontent-%COMP%] {\n  margin: 0 !important;\n  border-bottom: none !important;\n  padding-bottom: 0 !important;\n}\n.vmg-tooltip-container[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  cursor: help;\n}\n.vmg-tooltip-container[_ngcontent-%COMP%]   .vmg-icone-ajuda[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  background-color: rgba(255, 255, 255, 0.05);\n  color: #a3e635;\n  border: 1px solid #1a3822;\n  border-radius: 50%;\n  font-size: 11px;\n  font-weight: bold;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s ease;\n}\n.vmg-tooltip-container[_ngcontent-%COMP%]   .vmg-icone-ajuda[_ngcontent-%COMP%]:hover {\n  background-color: rgba(0, 255, 102, 0.15);\n  border-color: #00ff66;\n  color: #00ff66;\n}\n.vmg-tooltip-container[_ngcontent-%COMP%]   .vmg-tooltip-texto[_ngcontent-%COMP%] {\n  visibility: hidden;\n  opacity: 0;\n  width: 280px;\n  background-color: #07140b;\n  color: #e2e8f0;\n  text-align: left;\n  border-radius: 8px;\n  padding: 10px 12px;\n  position: absolute;\n  z-index: 100;\n  bottom: 135%;\n  left: 50%;\n  transform: translateX(-50%);\n  transition: opacity 0.2s ease-in-out;\n  font-size: 11px;\n  font-weight: normal;\n  line-height: 1.4;\n  border: 1px solid #1a3822;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);\n  pointer-events: none;\n}\n.vmg-tooltip-container[_ngcontent-%COMP%]   .vmg-tooltip-texto[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 100%;\n  left: 50%;\n  margin-left: -5px;\n  border-width: 5px;\n  border-style: solid;\n  border-color: #1a3822 transparent transparent transparent;\n}\n.vmg-tooltip-container[_ngcontent-%COMP%]:hover   .vmg-tooltip-texto[_ngcontent-%COMP%] {\n  visibility: visible;\n  opacity: 1;\n}\n/*# sourceMappingURL=atestado-detalhado.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AtestadoDetalhadoComponent, [{
    type: Component,
    args: [{ selector: "app-atestado-detalhado", standalone: true, imports: [CommonModule, MatIconModule, MatButtonModule], template: `@if (atestado(); as dados) {\r
  <div class="vmg-documento-container" id="atestado-imprimir-escopo">\r
\r
    <!-- TOPO: T\xCDTULO DA TELA E A\xC7\xD5ES GERAIS -->\r
    <div class="vmg-topo-acoes">\r
      <div class="vmg-topo-titulos">\r
        <h1 class="vmg-main-title">Atestado do Produtor</h1>\r
        <p class="vmg-main-subtitle">Documento que comprova a conformidade socioambiental e agr\xEDcola da gleba no per\xEDodo analisado.</p>\r
      </div>\r
\r
      <div class="vmg-buttons-group vmg-no-print">\r
        <button mat-stroked-button class="vmg-btn-white" (click)="gerarPdfAtestado()" [disabled]="gerandoPdf()">\r
          <mat-icon>download</mat-icon>\r
          {{ gerandoPdf() ? 'Processando...' : 'Download PDF' }}\r
        </button>\r
        <button mat-flat-button class="vmg-btn-green">\r
          <mat-icon>share</mat-icon> Compartilhar\r
        </button>\r
      </div>\r
    </div>\r
\r
    <!-- SE\xC7\xC3O 1: CABE\xC7ALHO HORIZONTAL DE CARDS DE INFORMA\xC7\xC3O -->\r
    <div class="vmg-grid-cabecalho">\r
\r
      <!-- Card Gleba -->\r
      <div class="vmg-card-meta">\r
        <div class="vmg-meta-icon bg-light-green text-green">\r
          <mat-icon>gite</mat-icon>\r
        </div>\r
        <div class="vmg-meta-txt">\r
          <span class="vmg-lbl">Gleba</span>\r
          <span class="vmg-val font-bold" [title]="dados.cabecalho.nome_gleba">{{ dados.cabecalho.nome_gleba }}</span>\r
          <span class="vmg-sub">\xC1rea: {{ dados.cabecalho.area_hectares | number:'1.2-2' }} ha</span>\r
        </div>\r
      </div>\r
\r
      <!-- Card Cultura -->\r
      <div class="vmg-card-meta">\r
        <div class="vmg-meta-icon bg-light-green text-green">\r
          <mat-icon>grass</mat-icon>\r
        </div>\r
        <div class="vmg-meta-txt">\r
          <span class="vmg-lbl">Cultura Principal</span>\r
          <span class="vmg-val font-bold text-green" [title]="dados.cabecalho.cultura_principal">{{ dados.cabecalho.cultura_principal }}</span>\r
          <span class="vmg-sub">Safra: {{ dados.cabecalho.safra }}</span>\r
        </div>\r
      </div>\r
\r
      <!-- Card Per\xEDodo -->\r
      <div class="vmg-card-meta">\r
        <div class="vmg-meta-icon bg-light-green text-green">\r
          <mat-icon>calendar_today</mat-icon>\r
        </div>\r
        <div class="vmg-meta-txt">\r
          <span class="vmg-lbl">Per\xEDodo Analisado</span>\r
          <span class="vmg-val font-medium">{{ periodoFormatado }}</span>\r
        </div>\r
      </div>\r
\r
      <!-- Card Status -->\r
      <div class="vmg-card-meta">\r
        <div class="vmg-meta-icon" [ngClass]="dados.cabecalho.status_atestado === 'REPROVADO' ? 'bg-danger text-white' : 'bg-light-green text-green'">\r
          <mat-icon>{{ dados.cabecalho.status_atestado === 'REPROVADO' ? 'cancel' : 'check_circle' }}</mat-icon>\r
        </div>\r
        <div class="vmg-meta-txt">\r
          <span class="vmg-lbl">Status do Atestado</span>\r
          <span class="vmg-status-final-txt" [ngClass]="dados.cabecalho.status_atestado === 'REPROVADO' ? 'text-danger' : 'text-success'">\r
            {{ dados.cabecalho.status_atestado }}\r
          </span>\r
          <span class="vmg-sub">Emitido em {{ dados.cabecalho.data_emissao_atestado | date:'dd/MM/yyyy' }}</span>\r
        </div>\r
      </div>\r
\r
    </div>\r
\r
    <!-- SE\xC7\xC3O 2: RESUMO DE CONFORMIDADE -->\r
    <div class="vmg-secao-box">\r
      <h3 class="vmg-secao-titulo">Resumo de Conformidade</h3>\r
      <div class="vmg-grid-conformidade">\r
\r
        <div class="vmg-item-conf">\r
          <span class="vmg-conf-lbl">Ambiental</span>\r
          <div class="vmg-conf-status" [ngClass]="dados.conformidade.ambiental_conforme ? 'text-success' : 'text-danger'">\r
            <mat-icon>{{ dados.conformidade.ambiental_conforme ? 'check_circle' : 'cancel' }}</mat-icon>\r
            {{ dados.conformidade.ambiental_conforme ? 'Conforme' : 'Divergente' }}\r
          </div>\r
          <span class="vmg-conf-sub">Valida\xE7\xF5es ambientais aprovadas</span>\r
        </div>\r
\r
        <div class="vmg-item-conf">\r
          <span class="vmg-conf-lbl">Agr\xEDcola</span>\r
          <div class="vmg-conf-status" [ngClass]="dados.conformidade.agricola_conforme ? 'text-success' : 'text-danger'">\r
            <mat-icon>{{ dados.conformidade.agricola_conforme ? 'check_circle' : 'cancel' }}</mat-icon>\r
            {{ dados.conformidade.agricola_conforme ? 'Conforme' : 'Divergente' }}\r
          </div>\r
          <span class="vmg-conf-sub">Cultura e janela de plantio</span>\r
        </div>\r
\r
        <div class="vmg-item-conf">\r
          <span class="vmg-conf-lbl">Boas Pr\xE1ticas</span>\r
          <div class="vmg-conf-status" [ngClass]="dados.conformidade.boas_praticas_conforme ? 'text-success' : 'text-warning'">\r
            <mat-icon>{{ dados.conformidade.boas_praticas_conforme ? 'check_circle' : 'warning' }}</mat-icon>\r
            {{ dados.conformidade.boas_praticas_conforme ? 'Conforme' : 'Pendente' }}\r
          </div>\r
          <span class="vmg-conf-sub">Certificado de BPA v\xE1lido</span>\r
        </div>\r
\r
        <div class="vmg-item-conf">\r
          <span class="vmg-conf-lbl">ZARC</span>\r
          <div class="vmg-conf-status" [ngClass]="dados.conformidade.zarc_conforme ? 'text-success' : 'text-warning'">\r
            <mat-icon>{{ dados.conformidade.zarc_conforme ? 'check_circle' : 'warning' }}</mat-icon>\r
            {{ dados.conformidade.zarc_conforme ? 'Conforme' : 'Fora da Janela' }}\r
          </div>\r
          <span class="vmg-conf-sub">Risco admiss\xEDvel dentro do limite</span>\r
        </div>\r
\r
        <div class="vmg-item-conf">\r
          <span class="vmg-conf-lbl">Produtividade</span>\r
          <div class="vmg-conf-status" [ngClass]="dados.conformidade.produtividade_conforme ? 'text-success' : 'text-danger'">\r
            <mat-icon>{{ dados.conformidade.produtividade_conforme ? 'check_circle' : 'cancel' }}</mat-icon>\r
            {{ dados.conformidade.produtividade_conforme ? 'Conforme' : 'Divergente' }}\r
          </div>\r
          <span class="vmg-conf-sub">{{ dados.conformidade.produtividade_estimada_sacas }} sc/ha estimado</span>\r
        </div>\r
\r
      </div>\r
    </div>\r
\r
    <!-- SE\xC7\xC3O 3: INFORMA\xC7\xD5ES DA GLEBA & MAPA -->\r
    <div class="vmg-duas-colunas">\r
\r
      <!-- Bloco Informa\xE7\xF5es T\xE9cnicas -->\r
      <div class="vmg-secao-box col-fix">\r
        <h3 class="vmg-secao-titulo">Informa\xE7\xF5es da Gleba</h3>\r
        <div class="vmg-lista-info">\r
\r
          <div class="vmg-info-item">\r
            <mat-icon>location_on</mat-icon>\r
            <div class="vmg-info-pair">\r
              <span class="vmg-info-lbl-sub">Munic\xEDpio/UF</span>\r
              <span class="vmg-info-val-sub">{{ dados.informacoes_gerais.municipio_uf }}</span>\r
            </div>\r
          </div>\r
\r
          <div class="vmg-info-item">\r
            <mat-icon>layers</mat-icon>\r
            <div class="vmg-info-pair">\r
              <span class="vmg-info-lbl-sub">C\xF3digo CAR</span>\r
              <span class="vmg-info-val-sub text-break font-mono">{{ dados.informacoes_gerais.codigo_car }}</span>\r
            </div>\r
          </div>\r
\r
          <div class="vmg-info-item">\r
            <mat-icon>explore</mat-icon>\r
            <div class="vmg-info-pair">\r
              <span class="vmg-info-lbl-sub">Coordenadas (Centr\xF3ide)</span>\r
              <span class="vmg-info-val-sub font-mono">{{ dados.informacoes_gerais.coordenadas_centroide }}</span>\r
            </div>\r
          </div>\r
\r
          <div class="vmg-info-item">\r
            <mat-icon>event_available</mat-icon>\r
            <div class="vmg-info-pair">\r
              <span class="vmg-info-lbl-sub">Data de Cadastro</span>\r
              <span class="vmg-info-val-sub">{{ dados.informacoes_gerais.data_cadastro | date:'dd/MM/yyyy' }}</span>\r
            </div>\r
          </div>\r
\r
        </div>\r
      </div>\r
\r
      <!-- Bloco Mapa Geogr\xE1fico -->\r
      <div class="vmg-secao-box col-flex">\r
        <h3 class="vmg-secao-titulo">Mapa da Gleba</h3>\r
        <div class="mini-mapa-frame">\r
          <div id="mini-mapa-gleba-detalhe" class="mapa-canvas"></div>\r
        </div>\r
      </div>\r
\r
    </div>\r
\r
    <!-- SE\xC7\xC3O 4: CRONOGRAMA DA SAFRA & GR\xC1FICO CIRCULAR -->\r
    <div class="vmg-duas-colunas">\r
\r
      <!-- Linha do Tempo -->\r
      <div class="vmg-secao-box">\r
        <div class="vmg-titulo-wrapper">\r
          <h3 class="vmg-secao-titulo">Linha do Tempo da Safra Baseada no Zarc</h3>\r
          <div class="vmg-tooltip-container">\r
            <span class="vmg-icone-ajuda">?</span>\r
            <div class="vmg-tooltip-texto">\r
              <strong>O per\xEDodo ZARC</strong> (janela de plantio do Zoneamento Agr\xEDcola de Risco Clim\xE1tico) \xE9 o intervalo de tempo ideal e de menor risco clim\xE1tico recomendado para a semeadura e o plantio de uma cultura agr\xEDcola em cada munic\xEDpio brasileiro.\r
            </div>\r
          </div>\r
        </div>\r
        <div class="vmg-timeline-horizontal">\r
          <div class="vmg-timeline-line"></div>\r
          @for (evento of dados.linha_tempo_safra; track evento.fase) {\r
            <div class="vmg-timeline-node">\r
              <div class="vmg-node-circle"></div>\r
              <span class="vmg-node-fase">{{ evento.fase }}</span>\r
              <span class="vmg-node-data">{{ evento.data_evento | date:'dd/MM/yyyy' }}</span>\r
            </div>\r
          }\r
        </div>\r
      </div>\r
\r
      <!-- Gr\xE1fico de Produtividade -->\r
      <div class="vmg-secao-box text-center flex-center">\r
        <h3 class="vmg-secao-titulo text-left w-full">Produtividade</h3>\r
        <div class="vmg-donut-chart-box">\r
          <svg class="vmg-donut-svg" viewBox="0 0 36 36">\r
            <path class="vmg-donut-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />\r
            <path class="vmg-donut-fill"\r
                  [attr.stroke-dasharray]="((dados.produtividade.estimado_ia_sacas_ha / (dados.produtividade.referencia_regional_sacas_ha || 100)) * 100) + ', 100'"\r
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />\r
          </svg>\r
          <div class="vmg-donut-center-txt">\r
            <span class="vmg-donut-num">{{ dados.produtividade.estimado_ia_sacas_ha }}</span>\r
            <span class="vmg-donut-unit">sc/ha<br>Estimado</span>\r
          </div>\r
        </div>\r
        <div class="vmg-chart-legendas">\r
          <div><span class="vmg-lbl">Declarado:</span> <span class="font-bold text-white">{{ dados.produtividade.declarado_sacas_ha }} sc/ha</span></div>\r
          <div><span class="vmg-lbl">Ref. Regional:</span> <span class="font-bold text-white">{{ dados.produtividade.referencia_regional_sacas_ha }} sc/ha</span></div>\r
        </div>\r
      </div>\r
\r
    </div>\r
\r
    <!-- SE\xC7\xC3O 5: INTEGRALIDADE E AUDITORIA CRIPTO -->\r
    <div class="vmg-secao-box">\r
      <h3 class="vmg-secao-titulo flex-center gap-1">\r
        <mat-icon class="text-muted">shield</mat-icon> Informa\xE7\xF5es do Atestado\r
      </h3>\r
\r
      <div class="vmg-grid-rastreabilidade">\r
        <div>\r
          <span class="vmg-lbl-rastre">C\xF3digo do Atestado</span>\r
          <span class="vmg-val-rastre font-bold text-green font-mono">{{ dados.metadados_atestado.codigo_atestado }}</span>\r
        </div>\r
        <div>\r
          <span class="vmg-lbl-rastre">\xD3rg\xE3o Emissor</span>\r
          <span class="vmg-val-rastre text-xs leading-sm">{{ dados.metadados_atestado.orgao_emissor }}</span>\r
        </div>\r
        <div>\r
          <span class="vmg-lbl-rastre">M\xE9todo de Valida\xE7\xE3o</span>\r
          <span class="vmg-val-rastre">{{ dados.metadados_atestado.metodo_validacao }}</span>\r
        </div>\r
        <div>\r
          <span class="vmg-lbl-rastre">Validade</span>\r
          <span class="vmg-val-rastre">\r
            {{ dados.metadados_atestado.validade_inicio | date:'dd/MM/yyyy' }} a {{ dados.metadados_atestado.validade_fim }}\r
          </span>\r
        </div>\r
      </div>\r
\r
      <!-- Barra de Hash da Blockchain -->\r
      <div class="vmg-hash-bar">\r
        <div class="vmg-hash-meta truncate">\r
          <span class="vmg-lbl-hash-top">Hash do Documento (Blockchain)</span>\r
          <code class="vmg-hash-code font-mono font-bold">{{ dados.metadados_atestado.hash_documento_blockchain }}</code>\r
        </div>\r
        <button mat-icon-button (click)="copiarTexto(dados.metadados_atestado.hash_documento_blockchain)" class="vmg-btn-copy" title="Copiar Hash">\r
          <mat-icon>content_copy</mat-icon>\r
        </button>\r
      </div>\r
\r
      <!-- Aviso Legal VMG -->\r
      <div class="vmg-legal-footer">\r
        <mat-icon>verified</mat-icon>\r
        Este atestado possui validade jur\xEDdica e foi emitido com base nas valida\xE7\xF5es estabelecidas pela Portaria SDI/MAPA n\xBA 739/2025.\r
      </div>\r
    </div>\r
\r
  </div>\r
}\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/relatorios/produtor/atestado-detalhado.component/atestado-detalhado.component.scss */\n:host {\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n  background-color: #040a06;\n  color: #e2e8f0;\n}\n.layout-pagina-atestado {\n  display: grid;\n  grid-template-columns: 320px 1fr;\n  gap: 20px;\n  max-width: 1440px;\n  margin: 0 auto;\n  padding: 20px;\n  background-color: #040a06;\n}\n@media (max-width: 1024px) {\n  .layout-pagina-atestado {\n    grid-template-columns: 1fr;\n  }\n}\n.coluna-sidebar-glebas {\n  width: 100%;\n}\n.coluna-conteudo-atestado {\n  width: 100%;\n  min-width: 0;\n}\n::ng-deep app-dashboard-produtor-gleba-card {\n  display: block;\n  width: 100%;\n}\n::ng-deep app-dashboard-produtor-gleba-card .mat-mdc-card,\n::ng-deep app-dashboard-produtor-gleba-card .card,\n::ng-deep app-dashboard-produtor-gleba-card .card-glebas-container {\n  background-color: #07140b !important;\n  border: 1px solid #1a3822 !important;\n  border-radius: 8px !important;\n  padding: 16px !important;\n  color: #e2e8f0 !important;\n  box-shadow: none !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .titulo-secao,\n::ng-deep app-dashboard-produtor-gleba-card h2,\n::ng-deep app-dashboard-produtor-gleba-card h3,\n::ng-deep app-dashboard-produtor-gleba-card h4 {\n  font-size: 13px !important;\n  font-weight: 800 !important;\n  color: #a3e635 !important;\n  letter-spacing: 0.05em !important;\n  text-transform: uppercase !important;\n  margin-bottom: 12px !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .campo-busca,\n::ng-deep app-dashboard-produtor-gleba-card .mat-mdc-form-field {\n  margin-bottom: 16px !important;\n  width: 100% !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .campo-busca input,\n::ng-deep app-dashboard-produtor-gleba-card .mat-mdc-form-field input {\n  width: 100% !important;\n  background: rgba(255, 255, 255, 0.03) !important;\n  border: 1px solid #1a3822 !important;\n  border-radius: 6px !important;\n  padding: 8px 12px !important;\n  color: #ffffff !important;\n  font-size: 13px !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .campo-busca input::placeholder,\n::ng-deep app-dashboard-produtor-gleba-card .mat-mdc-form-field input::placeholder {\n  color: #94a3b8 !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .campo-busca input:focus,\n::ng-deep app-dashboard-produtor-gleba-card .mat-mdc-form-field input:focus {\n  border-color: #00ff66 !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .lista-glebas {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item {\n  background: rgba(255, 255, 255, 0.02) !important;\n  border: 1px solid #1a3822 !important;\n  border-radius: 6px !important;\n  padding: 12px !important;\n  cursor: pointer !important;\n  transition: all 0.2s ease !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card:hover,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item:hover {\n  border-color: rgba(0, 255, 102, 0.4) !important;\n  background: rgba(0, 255, 102, 0.03) !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card.ativo,\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card.selected,\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card.active,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item.ativo,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item.selected,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item.active {\n  border: 1px solid #00ff66 !important;\n  background: rgba(0, 255, 102, 0.05) !important;\n  box-shadow: 0 0 10px rgba(0, 255, 102, 0.15) !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .header-card,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .header-card {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 6px;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .header-card .id-gleba,\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .header-card .codigo-id,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .header-card .id-gleba,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .header-card .codigo-id {\n  font-size: 15px !important;\n  font-weight: 800 !important;\n  color: #ffffff !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .header-card .badge-status,\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .header-card .tag-talhao,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .header-card .badge-status,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .header-card .tag-talhao {\n  font-size: 10px !important;\n  font-weight: 800 !important;\n  padding: 2px 6px !important;\n  border-radius: 4px !important;\n  letter-spacing: 0.05em !important;\n  background: rgba(0, 255, 102, 0.15) !important;\n  color: #00ff66 !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .header-card .badge-status.nao-conforme,\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .header-card .badge-status.reprovado,\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .header-card .tag-talhao.nao-conforme,\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .header-card .tag-talhao.reprovado,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .header-card .badge-status.nao-conforme,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .header-card .badge-status.reprovado,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .header-card .tag-talhao.nao-conforme,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .header-card .tag-talhao.reprovado {\n  background: rgba(239, 68, 68, 0.15) !important;\n  color: #ef4444 !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .nome-talhao,\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .nome-gleba,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .nome-talhao,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .nome-gleba {\n  font-size: 14px !important;\n  font-weight: 700 !important;\n  color: #ffffff !important;\n  margin-bottom: 6px !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .meta-detalhes,\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .info-sub,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .meta-detalhes,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .info-sub {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px !important;\n  color: #94a3b8 !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .meta-detalhes .cultura,\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .info-sub .cultura,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .meta-detalhes .cultura,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .info-sub .cultura {\n  color: #94a3b8 !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .meta-detalhes .area,\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .info-sub .area,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .meta-detalhes .area,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .info-sub .area {\n  color: #ffffff !important;\n  font-weight: 600 !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card .localizacao,\n::ng-deep app-dashboard-produtor-gleba-card .gleba-item .localizacao {\n  font-size: 11px !important;\n  color: #94a3b8 !important;\n  margin-top: 6px !important;\n}\n.vmg-documento-container {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  width: 100%;\n  font-family: "Inter", sans-serif;\n  color: #e2e8f0;\n}\n.vmg-documento-container .vmg-topo-acoes {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  width: 100%;\n  margin-bottom: 4px;\n}\n.vmg-documento-container .vmg-topo-acoes .vmg-main-title {\n  font-size: 24px;\n  font-weight: 800;\n  color: #ffffff;\n  margin: 0;\n  letter-spacing: -0.025em;\n}\n.vmg-documento-container .vmg-topo-acoes .vmg-main-subtitle {\n  font-size: 13px;\n  color: #94a3b8;\n  margin: 6px 0 0 0;\n}\n.vmg-documento-container .vmg-buttons-group {\n  display: flex;\n  gap: 12px;\n  flex-shrink: 0;\n}\n.vmg-documento-container .vmg-buttons-group .vmg-btn-white {\n  border: 1px solid #1a3822 !important;\n  color: #ffffff !important;\n  background: rgba(255, 255, 255, 0.05) !important;\n  font-weight: 600 !important;\n  font-size: 13px !important;\n  height: 38px !important;\n  border-radius: 6px !important;\n}\n.vmg-documento-container .vmg-buttons-group .vmg-btn-green {\n  background-color: #15803d !important;\n  color: #ffffff !important;\n  font-weight: 600 !important;\n  font-size: 13px !important;\n  height: 38px !important;\n  border-radius: 6px !important;\n}\n.vmg-documento-container .vmg-grid-cabecalho {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 16px;\n  width: 100%;\n}\n.vmg-documento-container .vmg-grid-cabecalho .vmg-card-meta {\n  background: #07140b;\n  padding: 16px;\n  border-radius: 12px;\n  border: 1px solid #1a3822;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.vmg-documento-container .vmg-grid-cabecalho .vmg-card-meta .vmg-meta-icon {\n  padding: 10px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 42px;\n  height: 42px;\n}\n.vmg-documento-container .vmg-grid-cabecalho .vmg-card-meta .vmg-meta-icon mat-icon,\n.vmg-documento-container .vmg-grid-cabecalho .vmg-card-meta .vmg-meta-icon .mat-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.vmg-documento-container .vmg-grid-cabecalho .vmg-card-meta .vmg-meta-txt {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.vmg-documento-container .vmg-grid-cabecalho .vmg-card-meta .vmg-meta-txt .vmg-lbl {\n  font-size: 11px;\n  color: #94a3b8;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.025em;\n}\n.vmg-documento-container .vmg-grid-cabecalho .vmg-card-meta .vmg-meta-txt .vmg-val {\n  font-size: 14px;\n  color: #ffffff;\n  margin-top: 3px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.vmg-documento-container .vmg-grid-cabecalho .vmg-card-meta .vmg-meta-txt .vmg-sub {\n  font-size: 11px;\n  color: #94a3b8;\n  margin-top: 2px;\n}\n.vmg-documento-container .vmg-grid-cabecalho .vmg-card-meta .vmg-meta-txt .vmg-status-final-txt {\n  font-size: 14px;\n  font-weight: 800;\n  margin-top: 3px;\n}\n.vmg-documento-container .vmg-secao-box {\n  background: #07140b !important;\n  padding: 24px !important;\n  border-radius: 12px !important;\n  border: 1px solid #1a3822 !important;\n  width: 100% !important;\n}\n.vmg-documento-container .vmg-secao-box .vmg-secao-titulo {\n  font-size: 14px;\n  font-weight: 700;\n  color: #a3e635;\n  margin: 0 0 20px 0;\n  border-bottom: 1px solid #1a3822;\n  padding-bottom: 10px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.vmg-documento-container .vmg-grid-conformidade {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  gap: 20px;\n  width: 100%;\n}\n.vmg-documento-container .vmg-grid-conformidade .vmg-item-conf {\n  border-right: 1px solid #1a3822;\n  padding-right: 16px;\n  display: flex;\n  flex-direction: column;\n}\n.vmg-documento-container .vmg-grid-conformidade .vmg-item-conf:last-child {\n  border-right: none;\n  padding-right: 0;\n}\n.vmg-documento-container .vmg-grid-conformidade .vmg-item-conf .vmg-conf-lbl {\n  font-size: 12px;\n  font-weight: 700;\n  color: #94a3b8;\n}\n.vmg-documento-container .vmg-grid-conformidade .vmg-item-conf .vmg-conf-status {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 14px;\n  font-weight: 700;\n  margin: 8px 0;\n}\n.vmg-documento-container .vmg-grid-conformidade .vmg-item-conf .vmg-conf-status mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.vmg-documento-container .vmg-grid-conformidade .vmg-item-conf .vmg-conf-sub {\n  font-size: 11px;\n  color: #94a3b8;\n  line-height: 1.3;\n}\n.vmg-documento-container .vmg-duas-colunas {\n  display: grid !important;\n  grid-template-columns: 1fr 1fr !important;\n  gap: 20px !important;\n  width: 100% !important;\n}\n.vmg-documento-container .vmg-duas-colunas .vmg-secao-box {\n  height: 100% !important;\n  margin: 0 !important;\n}\n.vmg-documento-container .vmg-lista-info {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.vmg-documento-container .vmg-lista-info .vmg-info-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n}\n.vmg-documento-container .vmg-lista-info .vmg-info-item mat-icon {\n  color: #a3e635;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  margin-top: 2px;\n}\n.vmg-documento-container .vmg-lista-info .vmg-info-item .vmg-info-pair {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.vmg-documento-container .vmg-lista-info .vmg-info-item .vmg-info-pair .vmg-info-lbl-sub {\n  font-size: 11px;\n  color: #94a3b8;\n  font-weight: 500;\n}\n.vmg-documento-container .vmg-lista-info .vmg-info-item .vmg-info-pair .vmg-info-val-sub {\n  font-size: 13px;\n  font-weight: 600;\n  color: #ffffff;\n  margin-top: 3px;\n  line-height: 1.4;\n}\n.vmg-documento-container .vmg-timeline-horizontal {\n  display: flex;\n  justify-content: space-between;\n  position: relative;\n  padding: 24px 20px 10px 20px;\n  margin-top: 20px;\n}\n.vmg-documento-container .vmg-timeline-horizontal .vmg-timeline-line {\n  position: absolute;\n  top: 30px;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background-color: #1a3822;\n  z-index: 1;\n}\n.vmg-documento-container .vmg-timeline-horizontal .vmg-timeline-node {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  position: relative;\n  z-index: 2;\n  min-width: 80px;\n}\n.vmg-documento-container .vmg-timeline-horizontal .vmg-timeline-node .vmg-node-circle {\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  border: 3px solid #07140b;\n  box-shadow: 0 0 0 2px #00ff66;\n  background: #00ff66;\n}\n.vmg-documento-container .vmg-timeline-horizontal .vmg-timeline-node .vmg-node-fase {\n  font-size: 12px;\n  font-weight: 700;\n  color: #ffffff;\n  margin-top: 10px;\n  white-space: nowrap;\n}\n.vmg-documento-container .vmg-timeline-horizontal .vmg-timeline-node .vmg-node-data {\n  font-size: 11px;\n  color: #94a3b8;\n  margin-top: 3px;\n  white-space: nowrap;\n}\n.vmg-documento-container .vmg-donut-chart-box {\n  position: relative;\n  width: 120px;\n  height: 120px;\n  margin: 16px auto;\n}\n.vmg-documento-container .vmg-donut-chart-box .vmg-donut-svg {\n  width: 100%;\n  height: 100%;\n  transform: rotate(-90deg);\n}\n.vmg-documento-container .vmg-donut-chart-box .vmg-donut-bg {\n  fill: none;\n  stroke: rgba(255, 255, 255, 0.05);\n  stroke-width: 4;\n}\n.vmg-documento-container .vmg-donut-chart-box .vmg-donut-fill {\n  fill: none;\n  stroke: #00ff66;\n  stroke-width: 4;\n  stroke-linecap: round;\n}\n.vmg-documento-container .vmg-donut-chart-box .vmg-donut-center-txt {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  line-height: 1.1;\n}\n.vmg-documento-container .vmg-donut-chart-box .vmg-donut-center-txt .vmg-donut-num {\n  font-size: 20px;\n  font-weight: 800;\n  color: #ffffff;\n}\n.vmg-documento-container .vmg-donut-chart-box .vmg-donut-center-txt .vmg-donut-unit {\n  font-size: 10px;\n  color: #94a3b8;\n  text-align: center;\n  font-weight: 600;\n  margin-top: 1px;\n}\n.vmg-documento-container .vmg-chart-legendas {\n  display: flex;\n  justify-content: center;\n  gap: 32px;\n  font-size: 12px;\n  color: #94a3b8;\n  margin-top: 12px;\n  border-top: 1px solid #1a3822;\n  padding-top: 12px;\n  width: 100%;\n}\n.vmg-documento-container .vmg-grid-rastreabilidade {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 24px;\n  font-size: 13px;\n  margin-bottom: 20px;\n}\n.vmg-documento-container .vmg-grid-rastreabilidade .vmg-lbl-rastre {\n  color: #94a3b8;\n  display: block;\n  margin-bottom: 6px;\n  font-weight: 500;\n}\n.vmg-documento-container .vmg-grid-rastreabilidade .vmg-val-rastre {\n  color: #ffffff;\n  font-weight: 600;\n  display: block;\n  line-height: 1.4;\n}\n.vmg-documento-container .vmg-hash-bar {\n  background-color: rgba(255, 255, 255, 0.02);\n  padding: 14px 16px;\n  border-radius: 8px;\n  border: 1px solid #1a3822;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}\n.vmg-documento-container .vmg-hash-bar .vmg-hash-meta {\n  display: flex;\n  flex-direction: column;\n}\n.vmg-documento-container .vmg-hash-bar .vmg-hash-meta .vmg-lbl-hash-top {\n  font-size: 10px;\n  text-transform: uppercase;\n  color: #94a3b8;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n}\n.vmg-documento-container .vmg-hash-bar .vmg-hash-meta .vmg-hash-code {\n  font-size: 12px;\n  color: #a3e635;\n  margin-top: 4px;\n  font-family: monospace;\n  font-weight: 600;\n  word-break: break-all;\n}\n.vmg-documento-container .vmg-hash-bar .vmg-btn-copy {\n  color: #94a3b8;\n  cursor: pointer;\n  border: none;\n  background: transparent;\n}\n.vmg-documento-container .vmg-hash-bar .vmg-btn-copy:hover {\n  color: #ffffff;\n}\n.vmg-documento-container .vmg-legal-footer {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: rgba(0, 255, 102, 0.05);\n  padding: 12px 16px;\n  border-radius: 6px;\n  font-size: 12px;\n  color: #00ff66;\n  margin-top: 20px;\n  font-weight: 500;\n  border: 1px solid rgba(0, 255, 102, 0.15);\n}\n.vmg-documento-container .vmg-legal-footer mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.bg-light-green {\n  background: rgba(0, 255, 102, 0.1);\n}\n.bg-success {\n  background: #15803d;\n}\n.bg-danger {\n  background: #ef4444;\n}\n.text-green {\n  color: #00ff66;\n}\n.text-success {\n  color: #00ff66 !important;\n}\n.text-danger {\n  color: #ef4444 !important;\n}\n.text-warning {\n  color: #f59e0b !important;\n}\n.truncate {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.flex-center {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n}\n.w-full {\n  width: 100%;\n}\n.text-left {\n  text-align: left;\n}\n.mini-mapa-frame {\n  width: 100%;\n  height: 220px;\n  min-height: 220px;\n  border-radius: 8px;\n  overflow: hidden;\n  position: relative;\n  border: 1px solid #1a3822;\n}\n.mini-mapa-frame #mini-mapa-gleba-detalhe,\n.mini-mapa-frame .mapa-canvas {\n  width: 100% !important;\n  height: 100% !important;\n  min-height: 220px !important;\n  display: block !important;\n}\n.vmg-titulo-wrapper {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 0;\n}\n.vmg-titulo-wrapper .vmg-secao-titulo {\n  margin: 0 !important;\n  border-bottom: none !important;\n  padding-bottom: 0 !important;\n}\n.vmg-tooltip-container {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  cursor: help;\n}\n.vmg-tooltip-container .vmg-icone-ajuda {\n  width: 18px;\n  height: 18px;\n  background-color: rgba(255, 255, 255, 0.05);\n  color: #a3e635;\n  border: 1px solid #1a3822;\n  border-radius: 50%;\n  font-size: 11px;\n  font-weight: bold;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s ease;\n}\n.vmg-tooltip-container .vmg-icone-ajuda:hover {\n  background-color: rgba(0, 255, 102, 0.15);\n  border-color: #00ff66;\n  color: #00ff66;\n}\n.vmg-tooltip-container .vmg-tooltip-texto {\n  visibility: hidden;\n  opacity: 0;\n  width: 280px;\n  background-color: #07140b;\n  color: #e2e8f0;\n  text-align: left;\n  border-radius: 8px;\n  padding: 10px 12px;\n  position: absolute;\n  z-index: 100;\n  bottom: 135%;\n  left: 50%;\n  transform: translateX(-50%);\n  transition: opacity 0.2s ease-in-out;\n  font-size: 11px;\n  font-weight: normal;\n  line-height: 1.4;\n  border: 1px solid #1a3822;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);\n  pointer-events: none;\n}\n.vmg-tooltip-container .vmg-tooltip-texto::after {\n  content: "";\n  position: absolute;\n  top: 100%;\n  left: 50%;\n  margin-left: -5px;\n  border-width: 5px;\n  border-style: solid;\n  border-color: #1a3822 transparent transparent transparent;\n}\n.vmg-tooltip-container:hover .vmg-tooltip-texto {\n  visibility: visible;\n  opacity: 1;\n}\n/*# sourceMappingURL=atestado-detalhado.component.css.map */\n'] }]
  }], null, { dadosAtestado: [{
    type: Input,
    args: [{ required: true }]
  }], gleba: [{
    type: Input,
    args: [{ required: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AtestadoDetalhadoComponent, { className: "AtestadoDetalhadoComponent", filePath: "src/app/pages/relatorios/produtor/atestado-detalhado.component/atestado-detalhado.component.ts", lineNumber: 27 });
})();

// src/app/pages/relatorios/produtor/relatorio-produtor.component/relatorio-produtor.component.ts
var _c0 = (a0) => ({ id_gleba: a0 });
function RelatorioProdutorComponent_Conditional_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "mat-spinner", 12);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Carregando atestado socioambiental e agr\xEDcola...");
    \u0275\u0275elementEnd()();
  }
}
function RelatorioProdutorComponent_Conditional_8_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-atestado-detalhado", 11);
  }
  if (rf & 2) {
    const idGleba_r3 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("dadosAtestado", ctx_r1.dadosAtestado())("gleba", \u0275\u0275pureFunction1(2, _c0, idGleba_r3));
  }
}
function RelatorioProdutorComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "app-seletor-safras", 8);
    \u0275\u0275listener("safraSelecionada", function RelatorioProdutorComponent_Conditional_8_Template_app_seletor_safras_safraSelecionada_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSafraSelecionada($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "div", 9);
    \u0275\u0275conditionalCreate(3, RelatorioProdutorComponent_Conditional_8_Conditional_3_Template, 4, 0, "div", 10)(4, RelatorioProdutorComponent_Conditional_8_Conditional_4_Template, 1, 4, "app-atestado-detalhado", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("idGleba", ctx);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.carregando() ? 3 : ctx_r1.dadosAtestado() ? 4 : -1);
  }
}
function RelatorioProdutorComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "mat-icon", 13);
    \u0275\u0275text(2, "touch_app");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Nenhuma Gleba Selecionada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Selecione uma gleba acima para visualizar o Atestado do Produtor.");
    \u0275\u0275elementEnd()();
  }
}
var RelatorioProdutorComponent = class _RelatorioProdutorComponent {
  relatorioService = inject(RelatorioService);
  glebaSelecionadaId = signal(null, ...ngDevMode ? [{ debugName: "glebaSelecionadaId" }] : []);
  safraAtiva = signal(null, ...ngDevMode ? [{ debugName: "safraAtiva" }] : []);
  carregando = signal(false, ...ngDevMode ? [{ debugName: "carregando" }] : []);
  dadosAtestado = signal(null, ...ngDevMode ? [{ debugName: "dadosAtestado" }] : []);
  /**
   * Disparado quando o usuário clica em uma gleba no topo.
   * Recebe diretamente o ID numérico enviado por (glebaSelecionadaChange).
   */
  onGlebaSelecionada(idGleba) {
    if (!idGleba)
      return;
    this.glebaSelecionadaId.set(idGleba);
    this.safraAtiva.set(null);
    this.dadosAtestado.set(null);
  }
  /**
   * Disparado quando o componente <app-seletor-safras> emite a safra escolhida.
   */
  onSafraSelecionada(safraItem) {
    if (safraItem && safraItem.id_safra) {
      this.safraAtiva.set(safraItem.id_safra);
      this.carregarRelatorioAtestado();
    }
  }
  /**
   * Busca os dados do atestado na API enviando o ID da gleba e a safra ativa.
   */
  carregarRelatorioAtestado() {
    const idGleba = this.glebaSelecionadaId();
    const safra = this.safraAtiva();
    if (!idGleba || !safra)
      return;
    this.carregando.set(true);
    this.relatorioService.obterAtestadoPorGlebaESafra(idGleba, safra).subscribe({
      next: (dados) => {
        this.dadosAtestado.set(dados);
        this.carregando.set(false);
      },
      error: (err) => {
        console.error("Erro ao carregar dados do atestado:", err);
        this.dadosAtestado.set(null);
        this.carregando.set(false);
      }
    });
  }
  static \u0275fac = function RelatorioProdutorComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RelatorioProdutorComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RelatorioProdutorComponent, selectors: [["app-relatorio-produtor"]], decls: 10, vars: 1, consts: [[1, "pagina-relatorio-container"], [1, "vmg-header-secao"], [1, "vmg-title-page"], [1, "vmg-subtitle-page"], [1, "vmg-secao-glebas"], [3, "glebaSelecionadaChange"], [1, "vmg-empty-state"], [1, "vmg-secao-safras"], [3, "safraSelecionada", "idGleba"], [1, "vmg-secao-atestado-main"], [1, "vmg-loading-state"], [3, "dadosAtestado", "gleba"], ["diameter", "40"], [1, "icon-hand"]], template: function RelatorioProdutorComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h1", 2);
      \u0275\u0275text(3, "Meus Atestados");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 3);
      \u0275\u0275text(5, "Selecione uma gleba e a safra desejada para visualizar e emitir o atestado socioambiental e agr\xEDcola.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "div", 4)(7, "app-dashboard-produtor-gleba-card", 5);
      \u0275\u0275listener("glebaSelecionadaChange", function RelatorioProdutorComponent_Template_app_dashboard_produtor_gleba_card_glebaSelecionadaChange_7_listener($event) {
        return ctx.onGlebaSelecionada($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(8, RelatorioProdutorComponent_Conditional_8_Template, 5, 2)(9, RelatorioProdutorComponent_Conditional_9_Template, 7, 0, "div", 6);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance(8);
      \u0275\u0275conditional((tmp_0_0 = ctx.glebaSelecionadaId()) ? 8 : 9, tmp_0_0);
    }
  }, dependencies: [
    CommonModule,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    MatIconModule,
    MatIcon,
    DashboardProdutorGlebaCardComponent,
    SeletorSafrasComponent,
    AtestadoDetalhadoComponent
  ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n  background-color: #040a06;\n  color: #e2e8f0;\n}\n.pagina-relatorio-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 24px;\n}\n.vmg-header-secao[_ngcontent-%COMP%]   .vmg-title-page[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: #ffffff;\n  margin: 0;\n}\n.vmg-header-secao[_ngcontent-%COMP%]   .vmg-subtitle-page[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #94a3b8;\n  margin: 4px 0 0 0;\n}\n.vmg-secao-rotulo[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: #a3e635;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  margin: 0 0 12px 0;\n}\n.vmg-secao-safras[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.vmg-secao-safras[_ngcontent-%COMP%]   .vmg-safras-pills-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.vmg-secao-safras[_ngcontent-%COMP%]   .vmg-safras-pills-container[_ngcontent-%COMP%]   .btn-safra-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: rgba(255, 255, 255, 0.02);\n  border: 1px solid #1a3822;\n  border-radius: 6px;\n  padding: 10px 18px;\n  color: #94a3b8;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.vmg-secao-safras[_ngcontent-%COMP%]   .vmg-safras-pills-container[_ngcontent-%COMP%]   .btn-safra-pill[_ngcontent-%COMP%]   .diamond-icon[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #94a3b8;\n}\n.vmg-secao-safras[_ngcontent-%COMP%]   .vmg-safras-pills-container[_ngcontent-%COMP%]   .btn-safra-pill[_ngcontent-%COMP%]   .safra-status-tag[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 500;\n  opacity: 0.8;\n}\n.vmg-secao-safras[_ngcontent-%COMP%]   .vmg-safras-pills-container[_ngcontent-%COMP%]   .btn-safra-pill[_ngcontent-%COMP%]:hover {\n  border-color: rgba(0, 255, 102, 0.4);\n  background: rgba(0, 255, 102, 0.03);\n  color: #ffffff;\n}\n.vmg-secao-safras[_ngcontent-%COMP%]   .vmg-safras-pills-container[_ngcontent-%COMP%]   .btn-safra-pill.ativa[_ngcontent-%COMP%] {\n  background: #a3e635;\n  border-color: #a3e635;\n  color: #000000;\n}\n.vmg-secao-safras[_ngcontent-%COMP%]   .vmg-safras-pills-container[_ngcontent-%COMP%]   .btn-safra-pill.ativa[_ngcontent-%COMP%]   .diamond-icon[_ngcontent-%COMP%] {\n  color: #000000;\n}\n.vmg-secao-safras[_ngcontent-%COMP%]   .vmg-safras-pills-container[_ngcontent-%COMP%]   .btn-safra-pill.ativa[_ngcontent-%COMP%]   .safra-status-tag[_ngcontent-%COMP%] {\n  color: #000000;\n  font-weight: 700;\n}\n.vmg-secao-atestado-main[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.vmg-loading-state[_ngcontent-%COMP%], \n.vmg-empty-state[_ngcontent-%COMP%] {\n  background-color: #07140b;\n  border: 1px solid #1a3822;\n  border-radius: 12px;\n  padding: 60px 20px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  color: #94a3b8;\n}\n.vmg-loading-state[_ngcontent-%COMP%]   .icon-hand[_ngcontent-%COMP%], \n.vmg-empty-state[_ngcontent-%COMP%]   .icon-hand[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #a3e635;\n  margin-bottom: 12px;\n}\n.vmg-loading-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \n.vmg-empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #ffffff;\n  font-size: 18px;\n  margin: 0 0 8px 0;\n}\n  app-dashboard-produtor-gleba-card {\n  display: block;\n  width: 100%;\n}\n  app-dashboard-produtor-gleba-card .card-glebas-container {\n  background: transparent !important;\n  border: none !important;\n  padding: 0 !important;\n}\n  app-dashboard-produtor-gleba-card .lista-glebas {\n  display: grid !important;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)) !important;\n  gap: 16px !important;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card {\n  background: #07140b !important;\n  border: 1px solid #1a3822 !important;\n  border-radius: 8px !important;\n  padding: 16px !important;\n  margin-bottom: 0 !important;\n}\n  app-dashboard-produtor-gleba-card .item-gleba-card.ativo, \n  app-dashboard-produtor-gleba-card .item-gleba-card.selected {\n  border: 1px solid #00ff66 !important;\n  box-shadow: 0 0 12px rgba(0, 255, 102, 0.15) !important;\n}\n/*# sourceMappingURL=relatorio-produtor.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RelatorioProdutorComponent, [{
    type: Component,
    args: [{ selector: "app-relatorio-produtor", standalone: true, imports: [
      CommonModule,
      MatProgressSpinnerModule,
      MatIconModule,
      DashboardProdutorGlebaCardComponent,
      SeletorSafrasComponent,
      AtestadoDetalhadoComponent
    ], template: '<div class="pagina-relatorio-container">\r\n\r\n  <!-- CABE\xC7ALHO DA P\xC1GINA -->\r\n  <div class="vmg-header-secao">\r\n    <h1 class="vmg-title-page">Meus Atestados</h1>\r\n    <p class="vmg-subtitle-page">Selecione uma gleba e a safra desejada para visualizar e emitir o atestado socioambiental e agr\xEDcola.</p>\r\n  </div>\r\n\r\n  <!-- 1. CARDS DE SELE\xC7\xC3O DE GLEBA (DISPARA onGlebaSelecionada COM ID NUM\xC9RICO) -->\r\n  <div class="vmg-secao-glebas">\r\n    <app-dashboard-produtor-gleba-card\r\n      (glebaSelecionadaChange)="onGlebaSelecionada($event)">\r\n    </app-dashboard-produtor-gleba-card>\r\n  </div>\r\n\r\n  @if (glebaSelecionadaId(); as idGleba) {\r\n\r\n    <!-- 2. COMPONENTE DE SELE\xC7\xC3O DE SAFRA (IGUAL A VERIFICA\xC7\xC3O AGR\xCDCOLA) -->\r\n    <div class="vmg-secao-safras">\r\n      <app-seletor-safras\r\n        [idGleba]="idGleba"\r\n        (safraSelecionada)="onSafraSelecionada($event)">\r\n      </app-seletor-safras>\r\n    </div>\r\n\r\n    <!-- 3. RENDERIZA\xC7\xC3O DO ATESTADO -->\r\n    <div class="vmg-secao-atestado-main">\r\n      @if (carregando()) {\r\n        <div class="vmg-loading-state">\r\n          <mat-spinner diameter="40"></mat-spinner>\r\n          <p>Carregando atestado socioambiental e agr\xEDcola...</p>\r\n        </div>\r\n      } @else if (dadosAtestado()) {\r\n        <app-atestado-detalhado\r\n          [dadosAtestado]="dadosAtestado()!"\r\n          [gleba]="{ id_gleba: idGleba }">\r\n        </app-atestado-detalhado>\r\n      }\r\n    </div>\r\n\r\n  } @else {\r\n    <!-- ESTADO INICIAL VAZIO -->\r\n    <div class="vmg-empty-state">\r\n      <mat-icon class="icon-hand">touch_app</mat-icon>\r\n      <h3>Nenhuma Gleba Selecionada</h3>\r\n      <p>Selecione uma gleba acima para visualizar o Atestado do Produtor.</p>\r\n    </div>\r\n  }\r\n\r\n</div>\r\n', styles: ['@charset "UTF-8";\n\n/* src/app/pages/relatorios/produtor/relatorio-produtor.component/relatorio-produtor.component.scss */\n:host {\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n  background-color: #040a06;\n  color: #e2e8f0;\n}\n.pagina-relatorio-container {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 24px;\n}\n.vmg-header-secao .vmg-title-page {\n  font-size: 24px;\n  font-weight: 800;\n  color: #ffffff;\n  margin: 0;\n}\n.vmg-header-secao .vmg-subtitle-page {\n  font-size: 13px;\n  color: #94a3b8;\n  margin: 4px 0 0 0;\n}\n.vmg-secao-rotulo {\n  font-size: 12px;\n  font-weight: 800;\n  color: #a3e635;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  margin: 0 0 12px 0;\n}\n.vmg-secao-safras {\n  display: flex;\n  flex-direction: column;\n}\n.vmg-secao-safras .vmg-safras-pills-container {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.vmg-secao-safras .vmg-safras-pills-container .btn-safra-pill {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: rgba(255, 255, 255, 0.02);\n  border: 1px solid #1a3822;\n  border-radius: 6px;\n  padding: 10px 18px;\n  color: #94a3b8;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.vmg-secao-safras .vmg-safras-pills-container .btn-safra-pill .diamond-icon {\n  font-size: 10px;\n  color: #94a3b8;\n}\n.vmg-secao-safras .vmg-safras-pills-container .btn-safra-pill .safra-status-tag {\n  font-size: 11px;\n  font-weight: 500;\n  opacity: 0.8;\n}\n.vmg-secao-safras .vmg-safras-pills-container .btn-safra-pill:hover {\n  border-color: rgba(0, 255, 102, 0.4);\n  background: rgba(0, 255, 102, 0.03);\n  color: #ffffff;\n}\n.vmg-secao-safras .vmg-safras-pills-container .btn-safra-pill.ativa {\n  background: #a3e635;\n  border-color: #a3e635;\n  color: #000000;\n}\n.vmg-secao-safras .vmg-safras-pills-container .btn-safra-pill.ativa .diamond-icon {\n  color: #000000;\n}\n.vmg-secao-safras .vmg-safras-pills-container .btn-safra-pill.ativa .safra-status-tag {\n  color: #000000;\n  font-weight: 700;\n}\n.vmg-secao-atestado-main {\n  width: 100%;\n}\n.vmg-loading-state,\n.vmg-empty-state {\n  background-color: #07140b;\n  border: 1px solid #1a3822;\n  border-radius: 12px;\n  padding: 60px 20px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  color: #94a3b8;\n}\n.vmg-loading-state .icon-hand,\n.vmg-empty-state .icon-hand {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #a3e635;\n  margin-bottom: 12px;\n}\n.vmg-loading-state h3,\n.vmg-empty-state h3 {\n  color: #ffffff;\n  font-size: 18px;\n  margin: 0 0 8px 0;\n}\n::ng-deep app-dashboard-produtor-gleba-card {\n  display: block;\n  width: 100%;\n}\n::ng-deep app-dashboard-produtor-gleba-card .card-glebas-container {\n  background: transparent !important;\n  border: none !important;\n  padding: 0 !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .lista-glebas {\n  display: grid !important;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)) !important;\n  gap: 16px !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card {\n  background: #07140b !important;\n  border: 1px solid #1a3822 !important;\n  border-radius: 8px !important;\n  padding: 16px !important;\n  margin-bottom: 0 !important;\n}\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card.ativo,\n::ng-deep app-dashboard-produtor-gleba-card .item-gleba-card.selected {\n  border: 1px solid #00ff66 !important;\n  box-shadow: 0 0 12px rgba(0, 255, 102, 0.15) !important;\n}\n/*# sourceMappingURL=relatorio-produtor.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RelatorioProdutorComponent, { className: "RelatorioProdutorComponent", filePath: "src/app/pages/relatorios/produtor/relatorio-produtor.component/relatorio-produtor.component.ts", lineNumber: 25 });
})();
export {
  RelatorioProdutorComponent
};
//# sourceMappingURL=chunk-3OO3JQ6V.mjs.map
