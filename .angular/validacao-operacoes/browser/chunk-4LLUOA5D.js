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

// src/app/routes/compartilhado.routes.ts
var COMPARTILHADO_ROUTES = [
  {
    path: "",
    canActivate: [authGuard],
    children: [
      __spreadValues({
        path: "consulta-car",
        data: { roles: ["USER_ADMIN", "USER_ANALISTA", "USER_PRODUTOR"] },
        loadComponent: () => import("./chunk-Q2CR44BS.js").then((m) => m.ConsultaCarComponent)
      }, false ? { \u0275entryName: "src/app/components/consulta-car/consulta-car.component.ts" } : {}),
      __spreadValues({
        path: "glebas/detalhe/:id",
        data: { roles: ["USER_PRODUTOR", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-I3CMF7Z2.js").then((m) => m.AppGlebaDetalheComponent)
      }, false ? { \u0275entryName: "src/app/pages/monitoramento/analista/components/glebas-list/gleba-detalhe/gleba-detalhe.ts" } : {})
    ]
  }
];
export {
  COMPARTILHADO_ROUTES
};
//# sourceMappingURL=chunk-4LLUOA5D.js.map
