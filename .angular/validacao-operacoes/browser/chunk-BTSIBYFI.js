import {
  authGuard
} from "./chunk-G7VN2MUH.js";
import "./chunk-SL5ZBFJ2.js";
import "./chunk-7S6CU4HN.js";
import "./chunk-2XOPDT3S.js";
import "./chunk-TNWWXWDR.js";
import "./chunk-BTU3U3MB.js";
import {
  __spreadValues
} from "./chunk-46DXP6YY.js";

// src/app/routes/analista.routes.ts
var ANALISTA_ROUTES = [
  {
    path: "",
    canActivate: [authGuard],
    children: [
      __spreadValues({
        path: "operacoes",
        canActivate: [authGuard],
        data: { roles: ["USER_ADMIN"] },
        loadComponent: () => import("./chunk-RCD25F6R.js").then((m) => m.OperacoesComponent)
      }, false ? { \u0275entryName: "src/app/pages/operacoes/operacoes.component/operacoes.component.ts" } : {}),
      __spreadValues({
        path: "relatorios-analista",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-ORMDSY4E.js").then((m) => m.RelatorioAnalistaComponent)
      }, false ? { \u0275entryName: "src/app/pages/relatorios/analista/relatorio-analista.component.ts" } : {}),
      __spreadValues({
        path: "contestacao-analista",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-O7HTHDLV.js").then((m) => m.ContestacaoAnalistaComponent)
      }, false ? { \u0275entryName: "src/app/pages/contestacoes/analista/contestacao-analista.component/contestacao-analista.component.ts" } : {}),
      __spreadValues({
        path: "aprovacoes",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-XGWXZCJS.js").then((m) => m.AprovacoesAnalistaComponent)
      }, false ? { \u0275entryName: "src/app/pages/contestacoes/analista/aprovacoes-analista.component/aprovacoes-analista.component.ts" } : {}),
      __spreadValues({
        path: "monitoramento-clima",
        data: { roles: ["USER_ANALISTA"] },
        loadComponent: () => import("./chunk-645OGABT.js").then((m) => m.ClimaPageComponent)
      }, false ? { \u0275entryName: "src/app/pages/monitoramento/analista/clima/clima-page.component.ts" } : {}),
      __spreadValues({
        path: "relatorio-contestaca",
        data: { roles: ["USER_ANALISTA"] },
        loadComponent: () => import("./chunk-NG3COIHI.js").then((m) => m.ContestacaoRelatorioComponent)
      }, false ? { \u0275entryName: "src/app/pages/contestacoes/analista/contestacao.relatorio.component/contestacao.relatorio.component.ts" } : {})
    ]
  }
];
export {
  ANALISTA_ROUTES
};
//# sourceMappingURL=chunk-BTSIBYFI.js.map
