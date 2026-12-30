import {Component, DestroyRef, inject, Input, OnInit, PLATFORM_ID, signal} from '@angular/core';
import {CommonModule, isPlatformBrowser} from '@angular/common';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {EMPTY, timer} from 'rxjs';
import {catchError, finalize, switchMap} from 'rxjs/operators';
import {environment} from '../../../../../../../environments/environment';

interface Periodo {
  id: number;
  safra: string;
  data_inicio: string;
  data_fim: string;
  status: string;
  tentativas: number;
  erro: string | null;
  resultado: {
    quantidade_imagens?: number;
    quantidade_multiespectrais?: number;
    capturas_parciais?: number;
    classificacao?: { cultura?: string; status?: string; confianca?: number };
    limitacao?: string;
  } | null;
}
interface Analise {
  id: number;
  periodo_inicio: string;
  data_referencia: string;
  criado_em: string;
  finalizados: number;
  total_periodos: number;
  periodos: Periodo[];
}

@Component({
  selector: 'app-historico-agricola',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './historico-agricola.component.html',
  styleUrls: ['./historico-agricola.component.scss']
})
export class HistoricoAgricolaComponent implements OnInit {
  @Input({required: true}) glebaId!: number;
  private readonly http=inject(HttpClient);
  private readonly destroyRef=inject(DestroyRef);
  private readonly browser=isPlatformBrowser(inject(PLATFORM_ID));
  readonly autorizado=signal<boolean | null>(null);
  readonly solicitacoes=signal<Analise[]>([]);
  readonly erro=signal('');
  readonly mensagem=signal('');
  readonly enviando=signal(false);
  readonly exportando=signal<number | null>(null);
  private get base(): string { return `${environment.urlProc}/historico-agricola/glebas/${this.glebaId}/solicitacoes`; }

  ngOnInit(): void {
    if (!this.browser) return;
    timer(0, 10000).pipe(
      switchMap(() => this.http.get<{solicitacoes: Analise[]}>(this.base).pipe(
        catchError((erro: HttpErrorResponse) => {
          if (erro.status === 403) this.autorizado.set(false);
          else this.erro.set('Não foi possível consultar o histórico. Tentaremos novamente.');
          return EMPTY;
        })
      )),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(res => {
      this.autorizado.set(true);
      this.erro.set('');
      this.solicitacoes.set(res.solicitacoes);
    });
  }

  andamento(): boolean {
    return this.solicitacoes().some(a => a.periodos.some(p => p.status === 'PENDENTE' || p.status === 'PROCESSANDO'));
  }

  solicitar(): void {
    if (this.enviando() || this.andamento()) return;
    this.enviando.set(true);
    this.mensagem.set('');
    this.http.post<{mensagem: string}>(this.base, {}).pipe(
      finalize(() => this.enviando.set(false)),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: res => {
        this.mensagem.set(res.mensagem);
        this.atualizar();
      },
      error: () => this.erro.set('Não foi possível solicitar a análise histórica.')
    });
  }

  atualizar(): void {
    this.http.get<{solicitacoes: Analise[]}>(this.base).pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({next: res => this.solicitacoes.set(res.solicitacoes),
                  error: () => this.erro.set('Não foi possível atualizar o histórico.')});
  }

  exportar(id: number): void {
    if (!this.browser || this.exportando() !== null) return;
    this.exportando.set(id);
    this.http.get(`${this.base}/${id}/exportar`, {responseType: 'blob'}).pipe(
      finalize(() => this.exportando.set(null)), takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: arquivo => {
        const url=URL.createObjectURL(arquivo);
        const link=document.createElement('a');
        link.href=url;
        link.download=`historico_gleba_${this.glebaId}_${id}.json`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      },
      error: () => this.erro.set('Não foi possível exportar o relatório.')
    });
  }
}
