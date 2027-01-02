import {Component, inject} from '@angular/core';
import {CommonModule, DOCUMENT, Location} from '@angular/common';
import {Router} from '@angular/router';
import Keycloak from 'keycloak-js';
import {MatDialog} from '@angular/material/dialog';
import {ConteudoHomeComponent} from '../conteudo-home.component/conteudo-home.component';
import {environment} from '../../../../environments/environment';
import {ContatoModalComponent} from '../../../components/modal/email/contato-modal.component';

@Component({
  selector: 'home-publico',
  standalone: true,
  imports: [CommonModule, ConteudoHomeComponent],
  templateUrl: './home-publico.component.html',
  styleUrls: ['./home-publico.component.scss']
})
export class HomePublicoComponent {
  private readonly location = inject(Location);
  private readonly router = inject(Router);
  private readonly keycloak = inject(Keycloak);
  private readonly dialog = inject(MatDialog);
  private readonly document = inject(DOCUMENT);
  menuMobileAberto = false;
  resolveImageUrl(url: string): string { return this.location.prepareExternalUrl(url); }
  irParaSecao(id: string, event: MouseEvent): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    this.menuMobileAberto = false;
    const secao = this.document.getElementById(id);
    if (!secao) return;
    const movimentoReduzido = this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    secao.scrollIntoView({behavior: movimentoReduzido ? 'instant' : 'smooth', block: 'start'});
  }
  fazerLogin(): void { void this.keycloak.login({redirectUri: environment.redirectUri}); }
  cadastrarUsuario(): void { void this.router.navigate(['cadastrar-usuario']); }
  abrirModalContato(): void {
    this.dialog.open(ContatoModalComponent, {width: '450px', maxWidth: '95vw', disableClose: true});
  }
}
