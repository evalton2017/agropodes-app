import './polyfills.server.mjs';
import {
  authGuard
} from "./chunk-GSXEF2QL.mjs";
import "./chunk-MCXCNFK5.mjs";
import "./chunk-GJ5EGX2Z.mjs";
import "./chunk-AF4QVAWH.mjs";
import "./chunk-UNMJMLMA.mjs";
import "./chunk-W6DPN5J2.mjs";
import {
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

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
        loadComponent: () => import("./chunk-KVMEXMNZ.mjs").then((m) => m.OperacoesComponent)
      }, true ? { \u0275entryName: "src/app/pages/operacoes/operacoes.component/operacoes.component.ts" } : {}),
      __spreadValues({
        path: "relatorios-analista",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-VUY5KTJO.mjs").then((m) => m.RelatorioAnalistaComponent)
      }, true ? { \u0275entryName: "src/app/pages/relatorios/analista/relatorio-analista.component.ts" } : {}),
      __spreadValues({
        path: "contestacao-analista",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-BWW4PZBN.mjs").then((m) => m.ContestacaoAnalistaComponent)
      }, true ? { \u0275entryName: "src/app/pages/contestacoes/analista/contestacao-analista.component/contestacao-analista.component.ts" } : {}),
      __spreadValues({
        path: "aprovacoes",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-U2TXXS4Z.mjs").then((m) => m.AprovacoesAnalistaComponent)
      }, true ? { \u0275entryName: "src/app/pages/contestacoes/analista/aprovacoes-analista.component/aprovacoes-analista.component.ts" } : {}),
      __spreadValues({
        path: "monitoramento-clima",
        data: { roles: ["USER_ANALISTA"] },
        loadComponent: () => import("./chunk-XSF2LO3H.mjs").then((m) => m.ClimaPageComponent)
      }, true ? { \u0275entryName: "src/app/pages/monitoramento/analista/clima/clima-page.component.ts" } : {}),
      __spreadValues({
        path: "relatorio-contestaca",
        data: { roles: ["USER_ANALISTA"] },
        loadComponent: () => import("./chunk-5E2ED6WW.mjs").then((m) => m.ContestacaoRelatorioComponent)
      }, true ? { \u0275entryName: "src/app/pages/contestacoes/analista/contestacao.relatorio.component/contestacao.relatorio.component.ts" } : {})
    ]
  }
];
export {
  ANALISTA_ROUTES
};
//# sourceMappingURL=chunk-6TEP2VHG.mjs.map
