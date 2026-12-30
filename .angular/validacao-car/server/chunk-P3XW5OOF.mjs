import './polyfills.server.mjs';
import {
  authGuard
} from "./chunk-DPPLGH7K.mjs";
import "./chunk-62YVEFXO.mjs";
import "./chunk-GDBTMAWV.mjs";
import "./chunk-AF4QVAWH.mjs";
import "./chunk-3WEWMDMD.mjs";
import "./chunk-W6DPN5J2.mjs";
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
        loadComponent: () => import("./chunk-3NKESYK7.mjs").then((m) => m.ConsultaCarComponent)
      }, true ? { \u0275entryName: "src/app/components/consulta-car/consulta-car.component.ts" } : {}),
      __spreadValues({
        path: "glebas/detalhe/:id",
        data: { roles: ["USER_PRODUTOR", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-HX7EKPUE.mjs").then((m) => m.AppGlebaDetalheComponent)
      }, true ? { \u0275entryName: "src/app/pages/monitoramento/analista/components/glebas-list/gleba-detalhe/gleba-detalhe.ts" } : {})
    ]
  }
];
export {
  COMPARTILHADO_ROUTES
};
//# sourceMappingURL=chunk-P3XW5OOF.mjs.map
