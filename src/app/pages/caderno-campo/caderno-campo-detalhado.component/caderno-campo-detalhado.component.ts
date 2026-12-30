import {
  Component,
  Input,
  OnChanges,
  inject,
  signal,
  DestroyRef
} from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { MonitoramentoService } from '../../../service/monitoramento.service';
import { MapaGrid3dComponent } from '../mapa-grid.component/mapa-grid.component';

@Component({
  selector: 'app-caderno-campo-detalhado',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    DecimalPipe,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MapaGrid3dComponent
  ],
  templateUrl: './caderno-campo-detalhado.component.html',
  styleUrls: ['./caderno-campo-detalhado.component.scss']
})
export class CadernoCampoDetalhadoComponent implements OnChanges {
  @Input() glebaId!: number;
  @Input() safra?: string;
  @Input() caderno!: any;
  @Input() perfilAnalista: boolean = true;
  @Input() focoAbaInicial: 'GERAL' | 'CLIMA' | 'IA_CULTURAS' | 'PRODUTIVIDADE' = 'GERAL';

  private readonly monitoramentoService = inject(MonitoramentoService);
  private readonly destroyRef = inject(DestroyRef);

  public cadernoDados = signal<any | null>(null);
  public carregandoCaderno = signal(false);
  private requisicao = 0;

  ngOnChanges(): void {
    const requisicao = ++this.requisicao;
    this.cadernoDados.set(this.caderno ?? null);
    this.carregandoCaderno.set(false);
    if (!this.perfilAnalista || !this.glebaId) return;

    this.cadernoDados.set(null);
    this.carregandoCaderno.set(true);
    this.monitoramentoService.obterCadernoCampo(this.glebaId, this.safra)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (caderno) => {
          if (requisicao !== this.requisicao) return;
          this.cadernoDados.set(caderno);
          this.carregandoCaderno.set(false);
        },
        error: () => {
          if (requisicao === this.requisicao) this.carregandoCaderno.set(false);
        }
      });
  }

  protected statusLegivel(status?: string): string {
    if (!status) return 'Indisponível';
    if (status === 'REVISAO_MANUAL') return 'Revisão manual';
    if (status === 'DADOS_INSUFICIENTES') return 'Dados insuficientes';
    return status.charAt(0) + status.slice(1).toLowerCase().replaceAll('_', ' ');
  }
}
