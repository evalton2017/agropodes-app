import './polyfills.server.mjs';
import {
  authGuard
} from "./chunk-TO7RBTIM.mjs";
import "./chunk-PIX6DVSG.mjs";
import "./chunk-X37ZZTG6.mjs";
import "./chunk-AF4QVAWH.mjs";
import "./chunk-TNGPTFJL.mjs";
import "./chunk-TNOAQXMK.mjs";
import {
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// src/app/routes/compartilhado.routes.ts
var COMPARTILHADO_ROUTES = [
  {
    path: "",
    canActivate: [authGuard],
    children: [
      __spreadValues({
        path: "consulta-car",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA", "USER_PRODUTOR"] },
        loadComponent: () => import("./chunk-JGZPSO5G.mjs").then((m) => m.ConsultaCarComponent)
      }, true ? { \u0275entryName: "src/app/components/consulta-car/consulta-car.component.ts" } : {}),
      __spreadValues({
        path: "glebas/detalhe/:id",
        data: { roles: ["USER_PRODUTOR", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-EHAQHFDO.mjs").then((m) => m.AppGlebaDetalheComponent)
      }, true ? { \u0275entryName: "src/app/pages/monitoramento/analista/components/glebas-list/gleba-detalhe/gleba-detalhe.ts" } : {})
    ]
  }
];
export {
  COMPARTILHADO_ROUTES
};
//# sourceMappingURL=chunk-H25M3GSE.mjs.map
