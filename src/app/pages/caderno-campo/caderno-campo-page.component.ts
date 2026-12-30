import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';

import { CadernoCampoDetalhadoComponent } from './caderno-campo-detalhado.component/caderno-campo-detalhado.component';
import { MonitoramentoService } from '../../service/monitoramento.service';
import { DashboardProdutorGlebaCardComponent } from '../../components/dashboard-produtor-gleba-card.component/dashboard-produtor-gleba-card.component';
import { SeletorSafrasComponent } from '../../components/safras-glebas/seletor-safras.component';

@Component({
  selector: 'app-caderno-campo-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    DashboardProdutorGlebaCardComponent,
    SeletorSafrasComponent,
    CadernoCampoDetalhadoComponent
  ],
  templateUrl: './caderno-campo-page.component.html',
  styleUrls: ['./caderno-campo-page.component.scss']
})
export class CadernoCampoPageComponent {
  private readonly monitoramentoService = inject(MonitoramentoService);
  private readonly destroyRef = inject(DestroyRef);

  public glebaSelecionadaId = signal<number | null>(null);
  public safraSelecionada = signal<string | null>(null);
  public cadernoAtivo = signal<any | null>(null);
  public carregando = signal<boolean>(false);

  public erroConsulta = signal<string | null>(null);
  private requisicao = 0;

  public onGlebaSelecionada(idGleba: number | null): void {
    if (idGleba === this.glebaSelecionadaId()) return;
    this.requisicao++;
    this.glebaSelecionadaId.set(idGleba);
    this.safraSelecionada.set(null);
    this.cadernoAtivo.set(null);
    this.erroConsulta.set(null);
    this.carregando.set(false);
  }

  public onSafraSelecionada(event: string | { id_safra: string }): void {
    const safra = typeof event === 'string' ? event : event?.id_safra;
    const idGleba = this.glebaSelecionadaId();
    if (idGleba == null || !safra || safra === this.safraSelecionada()) return;

    this.safraSelecionada.set(safra);
    this.buscarCadernoCampoGleba(idGleba, safra);
  }

  public tentarNovamente(): void {
    const idGleba = this.glebaSelecionadaId();
    const safra = this.safraSelecionada();
    if (idGleba != null && safra) this.buscarCadernoCampoGleba(idGleba, safra);
  }

  private buscarCadernoCampoGleba(idGleba: number, safra: string): void {
    const requisicao = ++this.requisicao;
    this.cadernoAtivo.set(null);
    this.erroConsulta.set(null);
    this.carregando.set(true);
    this.monitoramentoService.obterCadernoCampo(idGleba, safra)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (resposta) => {
          if (requisicao !== this.requisicao) return;
          this.cadernoAtivo.set(resposta);
          this.carregando.set(false);
        },
        error: (erro) => {
          if (requisicao !== this.requisicao) return;
          this.erroConsulta.set(erro.status === 404
            ? 'Caderno de Campo indisponível para esta safra.'
            : 'Não foi possível consultar o Caderno de Campo.');
          this.carregando.set(false);
        }
      });
  }
}
