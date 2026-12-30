import {
  AfterViewInit, Component, DestroyRef, ElementRef, Input, OnChanges, ViewChild, inject, signal
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import * as maplibregl from 'maplibre-gl';
import type { FeatureCollection, MultiPolygon, Point, Polygon } from 'geojson';
import { MonitoramentoService } from '../../../service/monitoramento.service';

const FONTE_GLEBA = 'limite-gleba';
const FONTE_NDVI = 'pontos-ndvi';

interface GradeNdvi {
  geometria_delimitada: Polygon | MultiPolygon | null;
  data_ultima_captura: string | null;
  grid_propriedades: Array<{ lng: number; lat: number; saude_plantas?: { valor_ndvi: number } }>;
}

@Component({
  selector: 'app-mapa-grid-3d',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './mapa-grid.component.html',
  styleUrls: ['./mapa-grid.component.scss']
})
export class MapaGrid3dComponent implements OnChanges, AfterViewInit {
  @Input() idContrato!: number;
  @Input() safra?: string;
  @Input() set glebaId(id: number) { if (id) this.idContrato = id; }
  @Input() set idGleba(id: number) { if (id) this.idContrato = id; }
  @ViewChild('mapContainer') mapContainer!: ElementRef<HTMLDivElement>;

  private readonly servico = inject(MonitoramentoService);
  private readonly destroyRef = inject(DestroyRef);
  private mapa?: maplibregl.Map;
  private pronto = false;
  private requisicao = 0;
  private popup?: maplibregl.Popup;
  private limites?: maplibregl.LngLatBounds;
  protected readonly carregando = signal(true);
  protected readonly mensagem = signal('');
  protected readonly captura = signal<string | null>(null);
  protected readonly total = signal(0);
  protected readonly vista3d = signal(false);
  protected readonly temEnquadramento = signal(false);

  ngAfterViewInit(): void {
    const mapa = new maplibregl.Map({
      container: this.mapContainer.nativeElement,
      style: {
        version: 8,
        sources: {
          'esri-imagery': {
            type: 'raster',
            tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
            tileSize: 256,
            attribution: '&copy; Esri'
          }
        },
        layers: [{ id: 'imagem-base', type: 'raster', source: 'esri-imagery' }]
      },
      center: [-52, -15],
      zoom: 3,
      pitch: 0,
      scrollZoom: false
    });
    this.mapa = mapa;
    mapa.addControl(new maplibregl.NavigationControl(), 'top-right');
    mapa.once('load', () => {
      this.pronto = true;
      this.carregarGrade();
    });
    this.destroyRef.onDestroy(() => mapa.remove());
  }

  ngOnChanges(): void {
    if (this.pronto) this.carregarGrade();
  }

  private carregarGrade(): void {
    const mapa = this.mapa;
    if (!mapa || !this.idContrato) return;

    const requisicao = ++this.requisicao;
    this.popup?.remove();
    for (const camada of ['amostras-ndvi', 'contorno-gleba', 'preenchimento-gleba']) {
      if (mapa.getLayer(camada)) mapa.removeLayer(camada);
    }
    for (const fonte of [FONTE_NDVI, FONTE_GLEBA]) {
      if (mapa.getSource(fonte)) mapa.removeSource(fonte);
    }
    this.limites = undefined;
    this.temEnquadramento.set(false);
    this.captura.set(null);
    this.total.set(0);
    this.mensagem.set('');
    this.carregando.set(true);

    this.servico.obterGrid3D(this.idContrato, this.safra)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (dados: GradeNdvi) => {
          if (requisicao !== this.requisicao) return;
          this.desenharGrade(mapa, dados);
          this.carregando.set(false);
        },
        error: (erro) => {
          if (requisicao !== this.requisicao) return;
          this.mensagem.set(erro.status === 404
            ? 'Sem captura NDVI disponível para esta safra.'
            : 'Não foi possível carregar a captura NDVI.');
          this.carregando.set(false);
        }
      });
  }

  private desenharGrade(mapa: maplibregl.Map, dados: GradeNdvi): void {
    const limites = new maplibregl.LngLatBounds();
    const geometria = dados.geometria_delimitada;
    if (geometria?.type === 'Polygon' || geometria?.type === 'MultiPolygon') {
      const poligonos = geometria.type === 'Polygon' ? [geometria.coordinates] : geometria.coordinates;
      for (const poligono of poligonos) {
        for (const anel of poligono) {
          for (const [lng, lat] of anel) {
            if (Number.isFinite(lng) && Number.isFinite(lat)) limites.extend([lng, lat]);
          }
        }
      }
      mapa.addSource(FONTE_GLEBA, { type: 'geojson', data: geometria });
      mapa.addLayer({
        id: 'preenchimento-gleba', type: 'fill', source: FONTE_GLEBA,
        paint: { 'fill-color': '#38bdf8', 'fill-opacity': 0.15 }
      });
      mapa.addLayer({
        id: 'contorno-gleba', type: 'line', source: FONTE_GLEBA,
        paint: { 'line-color': '#7dd3fc', 'line-width': 3 }
      });
    }

    const pontos: FeatureCollection<Point, { ndvi: number }> = { type: 'FeatureCollection', features: [] };
    for (const ponto of dados.grid_propriedades ?? []) {
      const ndvi = ponto.saude_plantas?.valor_ndvi;
      if (!Number.isFinite(ponto.lng) || !Number.isFinite(ponto.lat) ||
          ndvi == null || !Number.isFinite(ndvi) || ndvi < -1 || ndvi > 1) continue;
      limites.extend([ponto.lng, ponto.lat]);
      pontos.features.push({
        type: 'Feature', geometry: { type: 'Point', coordinates: [ponto.lng, ponto.lat] },
        properties: { ndvi }
      });
    }
    if (pontos.features.length) {
      mapa.addSource(FONTE_NDVI, { type: 'geojson', data: pontos });
      mapa.addLayer({
        id: 'amostras-ndvi', type: 'circle', source: FONTE_NDVI,
        paint: {
          'circle-radius': 7,
          'circle-color': ['step', ['get', 'ndvi'], '#fbbf24', 0.3, '#a3e635', 0.6, '#059669'],
          'circle-stroke-width': 2, 'circle-stroke-color': '#ffffff'
        }
      });
      // O listener global é instalado uma vez e usa a camada atualmente exibida.
      if (!this.popup) {
        const popup = new maplibregl.Popup({ offset: 12 });
        this.popup = popup;
        mapa.on('click', (evento) => {
          if (!mapa.getLayer('amostras-ndvi')) return;
          const amostra = mapa.queryRenderedFeatures(evento.point, { layers: ['amostras-ndvi'] })[0];
          if (amostra?.geometry.type !== 'Point') return;
          const [lng, lat] = amostra.geometry.coordinates;
          const valor = Number(amostra.properties['ndvi']).toLocaleString('pt-BR', {
            minimumFractionDigits: 2, maximumFractionDigits: 4
          });
          popup.setLngLat([lng, lat]).setText(`NDVI da amostra · ${valor}`).addTo(mapa);
        });
      }
    } else {
      this.mensagem.set('A captura da safra não contém pontos NDVI disponíveis.');
    }

    this.total.set(pontos.features.length);
    this.captura.set(dados.data_ultima_captura);
    if (!limites.isEmpty()) {
      this.limites = limites;
      this.temEnquadramento.set(true);
      this.enquadrarGleba();
    }
  }

  protected enquadrarGleba(): void {
    if (!this.limites || !this.mapa) return;
    this.mapa.fitBounds(this.limites, { padding: 52, maxZoom: 17.5, duration: 0, bearing: 0 });
    this.mapa.setPitch(this.vista3d() ? 45 : 0);
  }

  protected alternarPerspectiva(): void {
    this.vista3d.update(valor => !valor);
    this.mapa?.easeTo({ pitch: this.vista3d() ? 45 : 0, duration: 400 });
  }
}
