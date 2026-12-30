import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { REFERENCIAS_CICLO, ReferenciaCiclo } from './referencias-ciclo.dados';

@Component({
  selector: 'app-referencias-ciclo',
  standalone: true,
  template: `
    @if (resumo) {
      <section class="referencias" aria-label="Ciclo informado">
        <strong>Ciclo informado</strong>
        @if (diasInformados !== null) {
          <p>Intervalo entre plantio e colheita · {{ diasInformados }} dias.</p>
        } @else {
          <p>Informe datas válidas de plantio e colheita.</p>
        }
        <p>Consulte a referência da cultivar abaixo para conferir a duração.</p>
      </section>
    }
    <details class="referencias" open>
      <summary>Consultar referências de ciclo da cultura</summary>
      @if (!cultura) {
        <p>Selecione a cultura para consultar as referências.</p>
      } @else if (!linhas.length) {
        <p>Sem referência oficial catalogada para esta cultura. Consulte a assistência técnica e o obtentor da cultivar.</p>
      } @else {
        <p>Referências por ato e grupo. Confirme a cultivar e a modalidade antes de usar.</p>
        @if (!aplicaveis) {
          <p class="aviso">Referências de outra UF ou safra, apenas para consulta.</p>
        }
        @if (aplicaveis && plantio && gruposComFaixa.length) {
          <label for="grupo-ciclo">Grupo de ciclo da cultivar</label>
          <select id="grupo-ciclo" #grupo (change)="selecionar(grupo.value)">
            <option value="">Selecione o grupo informado para a cultivar</option>
            @for (r of gruposComFaixa; track r.grupo) {
              <option [value]="r.grupo" [selected]="r.grupo === grupoSelecionado">{{ r.grupo }} · {{ r.referencia }}</option>
            }
          </select>
          @if (selecionada; as r) {
            @if (projecao(r); as data) {
              <p><strong>Maturidade estimada a partir do plantio · {{ data }}</strong></p>
              <p>Para planejar a colheita, considere a maturação e o manejo. Confirme a data no campo de colheita.</p>
              <button type="button" (click)="usarEstimativa(r)">Usar ponto médio da maturidade como estimativa inicial</button>
            }
          }
        }
        <div class="tabela">
          <table>
            <thead><tr><th>UF / safra</th><th>Grupo</th><th>Referência</th><th>Marcos</th><th>Fonte</th></tr></thead>
            <tbody>
              @for (r of linhas; track $index) {
                <tr>
                  <td>{{ r.uf }} · {{ r.safra }}</td><td>{{ r.grupo }}</td>
                  <td>{{ r.referencia }}<small>{{ r.nota }}</small></td>
                  <td>{{ r.marco }}@if (projecao(r); as data) { <small>Estimativa de maturidade: {{ data }}</small> }</td>
                  <td><a [href]="r.fonte" target="_blank" rel="noopener noreferrer">{{ r.ato }}</a></td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <p>A maturidade fisiológica pode anteceder a colheita. Informe a data estimada conforme a cultivar e o manejo reais.</p>
      }
    </details>
  `,
  styles: [`
    .referencias { margin: 16px 0; padding: 14px; border: 1px solid #ffffff30; border-radius: 8px; }
    summary { cursor: pointer; color: #b7e849; font-weight: 600; }
    .tabela { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 9px; border-bottom: 1px solid #ffffff25; vertical-align: top; }
    small { display: block; margin-top: 4px; opacity: .85; }
    a { color: #a6d5ff; }
    .aviso { color: #ffda68; }
    select, button { display: block; margin: 8px 0; padding: 8px; color: inherit; background: #23352e; border: 1px solid #809388; border-radius: 5px; }
    button { cursor: pointer; }
  `]
})
export class ReferenciasCicloComponent implements OnChanges {
  @Input() cultura = '';
  @Input() uf = '';
  @Input() safra = '';
  @Input() plantio = '';
  @Input() colheita = '';
  @Input() resumo = false;
  @Output() estimativaColheita = new EventEmitter<string>();
  grupoSelecionado = '';

  get diasInformados(): number | null {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(this.plantio) || !/^\d{4}-\d{2}-\d{2}$/.test(this.colheita)) return null;
    const dias = (Date.parse(this.colheita + 'T00:00:00Z') - Date.parse(this.plantio + 'T00:00:00Z')) / 86400000;
    return Number.isFinite(dias) && dias > 0 ? dias : null;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['cultura'] || changes['uf'] || changes['safra']) this.grupoSelecionado = '';
  }

  get gruposComFaixa(): ReferenciaCiclo[] {
    return this.linhas.filter(r => r.uf === this.uf && r.safra === this.safra &&
      r.minimo != null && r.maximo != null && r.marco === 'Semeadura à maturidade fisiológica');
  }

  get selecionada(): ReferenciaCiclo | undefined {
    return this.gruposComFaixa.find(r => r.grupo === this.grupoSelecionado);
  }

  selecionar(grupo: string): void { this.grupoSelecionado = grupo; }

  usarEstimativa(r: ReferenciaCiclo): void {
    if (!this.projecao(r) || r.minimo == null || r.maximo == null) return;
    const data = new Date(Date.parse(this.plantio + 'T00:00:00Z') +
      Math.round((r.minimo + r.maximo) / 2) * 86400000);
    this.estimativaColheita.emit(data.toISOString().slice(0, 10));
  }

  private normalizar(s: string): string {
    return (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/ª/g, 'A').replace(/º/g, 'O').trim().toUpperCase();
  }

  private get porCultura(): ReferenciaCiclo[] {
    let cultura = this.normalizar(this.cultura);
    if (/^CAFE( |$)/.test(cultura)) cultura = 'CAFE';
    if (cultura === 'ALGODAO') cultura = 'ALGODAO HERBACEO';
    return REFERENCIAS_CICLO.filter(r => this.normalizar(r.cultura) === cultura);
  }

  get aplicaveis(): boolean {
    return this.porCultura.some(r => (r.uf === this.uf && r.safra === this.safra) ||
      (r.uf === 'BR' && r.safra === 'GERAL'));
  }

  get linhas(): ReferenciaCiclo[] {
    return this.aplicaveis
      ? this.porCultura.filter(r => (r.uf === this.uf && r.safra === this.safra) ||
          (r.uf === 'BR' && r.safra === 'GERAL'))
      : this.porCultura;
  }

  projecao(r: ReferenciaCiclo): string {
    if (r.uf !== this.uf || r.safra !== this.safra || r.minimo == null || r.maximo == null ||
        r.marco !== 'Semeadura à maturidade fisiológica' || !/^\d{4}-\d{2}-\d{2}$/.test(this.plantio)) return '';
    const base = Date.parse(this.plantio + 'T00:00:00Z');
    if (!Number.isFinite(base)) return '';
    const formato = new Intl.DateTimeFormat('pt-BR', {timeZone: 'UTC'});
    const adicionar = (dias: number) => formato.format(new Date(base + dias * 86400000));
    return adicionar(r.minimo) + ' a ' + adicionar(r.maximo);
  }
}
