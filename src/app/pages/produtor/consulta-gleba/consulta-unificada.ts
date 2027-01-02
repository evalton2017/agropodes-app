import {Component, inject} from '@angular/core';
import {PessoaService} from '../../../service/pessoa.service';
import {ConsultaGlebaComponent} from './consulta-gleba';
import {AppGlebasListComponent} from '../../monitoramento/analista/components/glebas-list/glebas-list';

@Component({
  selector: 'app-consulta-unificada',
  standalone: true,
  imports: [ConsultaGlebaComponent, AppGlebasListComponent],
  template: `
    @if (pessoa.carregandoPerfil()) {
      <p role="status">Carregando perfil…</p>
    } @else if (pessoa.produtorAtual()?.tipo === 'PRODUTOR') {
      <app-consulta-gleba />
    } @else if (pessoa.produtorAtual()?.tipo === 'ANALISTA' || pessoa.produtorAtual()?.tipo === 'ADMIN') {
      <app-glebas-list />
    } @else {
      <p role="alert">Não foi possível identificar seu perfil.</p>
    }
  `
})
export class ConsultaUnificadaComponent {
  readonly pessoa = inject(PessoaService);
}
