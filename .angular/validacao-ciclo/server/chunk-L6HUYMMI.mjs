import './polyfills.server.mjs';
import {
  HttpClient,
  HttpParams,
  environment
} from "./chunk-OF4M3TVI.mjs";
import {
  Injectable,
  inject,
  map,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-D6EDYFVF.mjs";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// src/app/service/gleba.service.ts
var GlebaService = class _GlebaService {
  http = inject(HttpClient);
  baseUrl = `${environment.urlProc}/gleba`;
  buscarSafra(idGleba) {
    return this.http.get(`${environment.urlProc}/gleba/${idGleba}/safras`);
  }
  obterMetadadosRaster(idRaster) {
    return this.http.get(`${environment.urlProc}/gleba/raster/${idRaster}/metadados`);
  }
  buscarDetalhesCar(numeroCar) {
    return this.http.get(`${environment.urlProc}/produtor/car/${encodeURIComponent(numeroCar)}`);
  }
  geocodificarCentroide(lat, lon) {
    return this.http.get(`${environment.urlProc}/produtor/geocodificar-centroide?lat=${lat}&lon=${lon}`);
  }
  getMunicipios() {
    return this.http.get(`${environment.urlProc}/produtor/municipios`);
  }
  calcularAreaGeometria(wktGeometria) {
    return this.http.post(`${environment.urlProc}/produtor/calcular-area-geometria`, { geometria: wktGeometria });
  }
  getFiltrosAgricolas() {
    return this.http.get(`${environment.urlProc}/produtor/culturas?ativo=true`);
  }
  validarZarcSimplificado(payload) {
    return this.http.post(`${environment.urlProc}/produtor/validar-zarc`, payload);
  }
  calendarioAgricola(municipio, cultura) {
    return this.http.get(environment.urlProc + "/produtor/calendario-agricola", {
      params: { municipio_ibge: municipio, cultura }
    });
  }
  listarEsperas() {
    return this.http.get(environment.urlProc + "/produtor/planejamentos");
  }
  confirmarCenario(id, cenario_zarc) {
    return this.http.put(environment.urlProc + "/produtor/planejamentos/" + id + "/cenario", { cenario_zarc });
  }
  obtenerJanelaGeralZarc(cultura, municipioIbge, safra) {
    const params = new HttpParams().set("cultura", cultura.trim()).set("municipio_ibge", municipioIbge.toString()).set("safra", safra.toString());
    return this.http.get(`${environment.urlProc}/produtor/janela-geral`, { params });
  }
  obterPainelGerencialGlebas(idProdutor) {
    const params = new HttpParams().set("id_produtor", idProdutor.toString());
    return this.http.get(`${environment.urlProc}/produtor/${idProdutor}/consulta-glebas`, { params });
  }
  consultarGlebaProdutor(idProdutor) {
    const params = new HttpParams();
    params.set("id_produtor", idProdutor.toString());
    return this.http.get(`${environment.urlProc}/produtor/${idProdutor}/glebas`, { params });
  }
  getGlebasByProdutorId(idProdutor) {
    return this.http.get(`${environment.urlProc}/produtor/${idProdutor}/glebas`).pipe(map((response) => {
      return response.map((gleba) => __spreadProps(__spreadValues({}, gleba), {
        coordenadas: this.parseGeometriaHexOuWkt(gleba.geometria)
      }));
    }));
  }
  cadastrarGleba(gleba) {
    return this.http.post(`${environment.urlProc}/produtor/cadastrar-gleba`, gleba);
  }
  obterGlebasGeometria(idProdutor) {
    return this.http.get(`${environment.urlProc}/produtor/${idProdutor}/glebas`);
  }
  obterDetalheLaudoGleba(idGleba, safra) {
    let params = new HttpParams();
    if (safra) {
      params = params.set("safra", safra);
    }
    return this.http.get(`${environment.urlProc}/gleba/${idGleba}/laudo-detalhado`, { params });
  }
  atualizarCulturaGleba(idGleba, cultura) {
    return this.http.patch(`${this.baseUrl}/${idGleba}/cultura`, { cultura });
  }
  parseWktPolygon(wkt) {
    try {
      if (!wkt)
        return [];
      const cleanString = wkt.replace(/[A-Z]+\s*/i, "").replace(/[\(\)]/g, "").trim();
      const coordinatePairs = cleanString.split(",");
      return coordinatePairs.map((pair) => {
        const [lng, lat] = pair.trim().split(/\s+/).map(Number);
        return [lng, lat];
      });
    } catch (error) {
      console.error("Erro ao converter geometria WKT:", error);
      return [];
    }
  }
  parseGeometriaHexOuWkt(geometria) {
    if (!geometria)
      return [];
    try {
      if (/^[0-9A-Fa-f]+$/.test(geometria.trim())) {
        return this.parseEwkbHex(geometria.trim());
      }
      const coordinateString = geometria.replace(/POLYGON\s*\(\s*\(\s*/i, "").replace(/\s*\)\s*\)\s*$/, "");
      return coordinateString.split(",").map((pair) => {
        const [lng, lat] = pair.trim().split(/\s+/).map(Number);
        return [lng, lat];
      });
    } catch (e) {
      console.error("Erro ao processar campo geom\xE9trico:", e);
      return [];
    }
  }
  parseEwkbHex(hex) {
    const coordenadas = [];
    try {
      const bytes = hex.match(/[\da-f]{2}/gi).map((h) => parseInt(h, 16));
      const view = new DataView(new Uint8Array(bytes).buffer);
      for (let i = 0; i < view.byteLength - 8; i += 8) {
        const val1 = view.getFloat64(i, true);
        const val2 = view.getFloat64(i + 8, true);
        if (val1 < -30 && val1 > -60 && val2 < -3 && val2 > -25) {
          coordenadas.push([val1, val2]);
          i += 8;
        }
      }
    } catch (err) {
      console.error("Erro no parser bin\xE1rio Hex:", err);
    }
    return coordenadas;
  }
  static \u0275fac = function GlebaService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GlebaService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _GlebaService, factory: _GlebaService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GlebaService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  GlebaService
};
//# sourceMappingURL=chunk-L6HUYMMI.mjs.map
