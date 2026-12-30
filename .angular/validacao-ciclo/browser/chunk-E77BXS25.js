import {
  authGuard
} from "./chunk-ZBJ2DLLG.js";
import "./chunk-BKLMTUCX.js";
import "./chunk-KTW3X2WO.js";
import "./chunk-2XOPDT3S.js";
import "./chunk-ZMNBNL74.js";
import "./chunk-BQADMKFZ.js";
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
        loadComponent: () => import("./chunk-DPVB2OWF.js").then((m) => m.ConsultaCarComponent)
      }, false ? { \u0275entryName: "src/app/components/consulta-car/consulta-car.component.ts" } : {}),
      __spreadValues({
        path: "glebas/detalhe/:id",
        data: { roles: ["USER_PRODUTOR", "USER_ANALISTA"] },
        loadComponent: () => import("./chunk-3Q4CAJ53.js").then((m) => m.AppGlebaDetalheComponent)
      }, false ? { \u0275entryName: "src/app/pages/monitoramento/analista/components/glebas-list/gleba-detalhe/gleba-detalhe.ts" } : {})
    ]
  }
];
export {
  COMPARTILHADO_ROUTES
};
//# sourceMappingURL=chunk-E77BXS25.js.map
