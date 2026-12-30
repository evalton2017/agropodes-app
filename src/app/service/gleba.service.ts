export interface CalendarioAgricola {
  referencia: string;
  limite: string;
  vigente: string;
  mes_inicio: number;
  opcoes: {safra: string; inicio: string; fim: string; parcial: boolean; tipo: string}[];
}

import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {
  CalculoAreaResponse,
  CarFeicoesAmbientaisResponse,
  DominioCultura,
  GlebaData,
  JanelaGeralZarcResponse,
  MunicipioResponse,
  RespostaConsultaGlebasPainel, SafrasGlebaAPIResponse,
  ValidarZarcSimplificadoResponse,
  ValidarZarcRequest,

} from '../pages/model/gleba.model'
import {environment} from '../../environments/environment';
import {RasterMetadadosResponse} from '../pages/model/raster.model';
import {GlebaGeometriaResponse, GlebaItem} from '../pages/dashboard/model/dashboard-produtor.model';
import {GlebeApiResponse} from '../dto/response/gleba.response';
import {CadastroGlebaResponse} from '../dto/response/cadastro-gleba.response';
import {FiltrosDashboard} from '../pages/dashboard/service/dashboard-filtro.service';



export interface SafraEmEspera {
  id: number;
  nome_gleba: string;
  cultura: string;
  safra: string;
  municipio_ibge: number;
  plantio: string;
  status: string;
  motivo_espera: string | null;
  status_processamento: string;
  status_zarc: string;
  motivo_zarc: string | null;
  status_elegibilidade_atestado: string;
}

export interface EventoAlertaZarc {
  id: number;
  codigo: string;
  severidade: string;
  acao: string;
  criado_em: string;
  ator_sub: string | null;
  ativo: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class GlebaService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = `${environment.urlProc}/gleba`;

  desativarGleba(id: number): Observable<{id_gleba: number; ativo: boolean}> {
    return this.http.patch<{id_gleba: number; ativo: boolean}>(
      `${environment.urlProc}/glebas/${id}/estado`, {ativo: false});
  }


  buscarSafra(idGleba: number): Observable<SafrasGlebaAPIResponse> {
    return this.http.get<SafrasGlebaAPIResponse>(
      `${environment.urlProc}/gleba/${idGleba}/safras`
    );
  }

  obterMetadadosRaster(idRaster: number | string): Observable<RasterMetadadosResponse> {
    return this.http.get<RasterMetadadosResponse>(
      `${environment.urlProc}/gleba/raster/${idRaster}/metadados`
    );
  }


  buscarDetalhesCar(numeroCar: string): Observable<CarFeicoesAmbientaisResponse> {
    return this.http.get<CarFeicoesAmbientaisResponse>(
      `${environment.urlProc}/produtor/car/${encodeURIComponent(numeroCar)}`
    );
  }

  geocodificarCentroide(lat: number, lon: number): Observable<MunicipioResponse> {
    return this.http.get<MunicipioResponse>(
      `${environment.urlProc}/produtor/geocodificar-centroide?lat=${lat}&lon=${lon}`
    );
  }

  getMunicipios(): Observable<MunicipioResponse[]> {
    return this.http.get<MunicipioResponse[]>(
      `${environment.urlProc}/produtor/municipios`
    );
  }

  calcularAreaGeometria(wktGeometria: string): Observable<CalculoAreaResponse> {
    return this.http.post<CalculoAreaResponse>(
      `${environment.urlProc}/produtor/calcular-area-geometria`,
      { geometria: wktGeometria }
    );
  }

  getFiltrosAgricolas(): Observable<DominioCultura[]> {
    return this.http.get<DominioCultura[]>(
      `${environment.urlProc}/produtor/culturas?ativo=true`
    );
  }

  validarZarcSimplificado(payload: ValidarZarcRequest): Observable<ValidarZarcSimplificadoResponse> {
    return this.http.post<ValidarZarcSimplificadoResponse>(`${environment.urlProc}/produtor/validar-zarc`, payload);
  }

  calendarioAgricola(municipio: number, cultura: string): Observable<CalendarioAgricola> {
    return this.http.get<CalendarioAgricola>(environment.urlProc + '/produtor/calendario-agricola', {
      params: {municipio_ibge: municipio, cultura}
    });
  }

  listarEsperas() {
    return this.http.get<SafraEmEspera[]>(environment.urlProc + '/produtor/planejamentos');
  }

  listarAlertasZarc(id: number) {
    return this.http.get<EventoAlertaZarc[]>(environment.urlProc + '/produtor/planejamentos/' + id + '/alertas');
  }

  confirmarCenario(id: number, cenario_zarc: string) {
    return this.http.put<{mensagem: string}>(environment.urlProc + '/produtor/planejamentos/' + id + '/cenario', {cenario_zarc});
  }

  public obtenerJanelaGeralZarc(cultura: string, municipioIbge: number, safra: string): Observable<JanelaGeralZarcResponse> {
    const params = new HttpParams()
      .set('cultura', cultura.trim())
      .set('municipio_ibge', municipioIbge.toString())
      .set('safra', safra.toString());

    return this.http.get<JanelaGeralZarcResponse>(`${environment.urlProc}/produtor/janela-geral`, { params });
  }

  obterPainelGerencialGlebas(idProdutor: number): Observable<RespostaConsultaGlebasPainel> {
    const params = new HttpParams()
      .set('id_produtor', idProdutor.toString())

    return this.http.get<RespostaConsultaGlebasPainel>(`${environment.urlProc}/produtor/${idProdutor}/consulta-glebas`, { params });
  }

  consultarGlebaProdutor(idProdutor: number): Observable<GlebaItem[]> {
    const params = new HttpParams();
    params.set('id_produtor', idProdutor.toString())
    return this.http.get<GlebaItem[]>(`${environment.urlProc}/produtor/${idProdutor}/glebas`, { params });
  }


  getGlebasByProdutorId(idProdutor: number): Observable<(GlebeApiResponse & { coordenadas: [number, number][] })[]> {
    return this.http.get<GlebeApiResponse[]>(`${environment.urlProc}/produtor/${idProdutor}/glebas`).pipe(
      map((response: GlebeApiResponse[]) => {
        return response.map(gleba => ({
          ...gleba,
          coordenadas: this.parseGeometriaHexOuWkt(gleba.geometria)
        }));
      })
    );
  }

  cadastrarGleba(gleba: any): Observable<CadastroGlebaResponse> {
    return this.http.post<CadastroGlebaResponse>(
      `${environment.urlProc}/produtor/cadastrar-gleba`,
      gleba
    );
  }

  obterGlebasGeometria(idProdutor: number): Observable<GlebaGeometriaResponse> {
    return this.http.get<GlebaGeometriaResponse>(
      `${environment.urlProc}/produtor/${idProdutor}/glebas`);
  }

  obterDetalheLaudoGleba(idGleba: number, safra?: string): Observable<GlebaData> {
    let params = new HttpParams();
    if (safra) {
      params = params.set('safra', safra);
    }

    return this.http.get<GlebaData>(`${environment.urlProc}/gleba/${idGleba}/laudo-detalhado`, { params });
  }

  atualizarCulturaGleba(idGleba: number, cultura: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${idGleba}/cultura`, { cultura });
  }


  public parseWktPolygon(wkt: string): [number, number][] {
    try {
      if (!wkt) return [];

      const cleanString = wkt
        .replace(/[A-Z]+\s*/i, '') // Remove o texto descritivo da feição
        .replace(/[\(\)]/g, '')    // Remove absolutamente todos os parênteses ( ( ( ) ) )
        .trim();
      const coordinatePairs = cleanString.split(',');

      return coordinatePairs.map(pair => {
        const [lng, lat] = pair.trim().split(/\s+/).map(Number);
        return [lng, lat] as [number, number]; // Retorna [Longitude, Latitude] puro
      });
    } catch (error) {
      console.error('Erro ao converter geometria WKT:', error);
      return [];
    }
  }

  private parseGeometriaHexOuWkt(geometria: string): [number, number][] {
    if (!geometria) return [];

    try {
      if (/^[0-9A-Fa-f]+$/.test(geometria.trim())) {
        return this.parseEwkbHex(geometria.trim());
      }

      const coordinateString = geometria
        .replace(/POLYGON\s*\(\s*\(\s*/i, '')
        .replace(/\s*\)\s*\)\s*$/, '');

      return coordinateString.split(',').map(pair => {
        const [lng, lat] = pair.trim().split(/\s+/).map(Number);
        return [lng, lat] as [number, number];
      });
    } catch (e) {
      console.error('Erro ao processar campo geométrico:', e);
      return [];
    }
  }

  private parseEwkbHex(hex: string): [number, number][] {
    const coordenadas: [number, number][] = [];
    try {
      const bytes = hex.match(/[\da-f]{2}/gi)!.map(h => parseInt(h, 16));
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
      console.error('Erro no parser binário Hex:', err);
    }
    return coordenadas;
  }




}
