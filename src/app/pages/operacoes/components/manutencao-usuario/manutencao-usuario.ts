import {Component, inject, OnInit, signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {MatTableModule} from '@angular/material/table';
import {MatPaginatorModule, PageEvent} from '@angular/material/paginator';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {PessoaService} from '../../../../service/pessoa.service';
import {ManutencaoService} from '../../manutencao.service';
import {MascaraUtils} from '../../../../shared/util/mascaras.util';
import {AlertService} from '../../../../components/service/alert.service';


@Component({
  selector: 'app-manutencao-usuario',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule
  ],
  templateUrl: './manutencao-usuario.html',
  styleUrls: ['./manutencao-usuario.scss']
})
export class ManutencaoUsuarioComponent implements OnInit {
  readonly pessoaServiceLogada = inject(PessoaService);
  perfisPermitidos() {
    return this.listaPerfis().filter(p => this.pessoaServiceLogada.administrador() || p.tipoBase !== 'ADMIN');
  }
  private readonly manutencaoService = inject(ManutencaoService);
  private readonly pessoaService = inject(PessoaService);
  private readonly alertaService = inject(AlertService)

  displayedColumns: string[] = ['nome', 'email', 'tipo', 'cpfCnpj','empresa', 'perfil', 'status', 'acoes'];
  dataSource = signal<any[]>([]);
  totalElements = signal(0);
  pageSize = signal(10);
  pageIndex = signal(0);

  drawerAberto = signal<boolean>(false);
  modoEdicao = signal<boolean>(true);

  usuarioSelecionado = signal<any>({
    nome: '',
    sobrenome: '',
    email: '',
    username: '',
    password: '',
    cnpjEmpresa: '',
    perfilId: null,
    empresaId: null,
    ativo: true
  });

  listaPerfis = signal<any[]>([]);
  listaEmpresas = signal<any[]>([]);
  erroLista = signal<string | null>(null);
  salvando = signal(false);

  ngOnInit(): void {
    this.carregarUsuarios();
    this.carregarPerfis();
    if (this.pessoaServiceLogada.administrador()) this.manutencaoService.listarEmpresasPaginated(0, 200).subscribe({next: r => this.listaEmpresas.set(r.content), error: () => this.alertaService.error("Não foi possível carregar empresas.")});
  }

  carregarUsuarios(page = 0, size = 10) {
    this.erroLista.set(null);
    if (!this.pessoaServiceLogada.administrador() && !this.pessoaServiceLogada.produtorAtual()?.empresa?.id) {
      this.dataSource.set([]);
      this.totalElements.set(0);
      return;
    }
    this.manutencaoService.listarTodosUsuarios(page, size).subscribe({
      next: (res: any) => {
        this.dataSource.set(res.content);
        this.totalElements.set(res.totalElements);
      },
      error: (err) => { this.dataSource.set([]); this.totalElements.set(0); this.erroLista.set(err.status === 403 ? 'Acesso administrativo necessário.' : 'Não foi possível carregar os usuários.'); }
    });
  }

  carregarPerfis() {
    this.manutencaoService.listarPerfis().subscribe({
      next: (res: any) => {
        this.listaPerfis.set(res);
      },
      error: () => {
        this.listaPerfis.set([]);
        this.alertaService.error('Não foi possível carregar os perfis. Recarregue a página e tente novamente.');
      }
    });
  }

  mudarPagina(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this.carregarUsuarios(event.pageIndex, event.pageSize);
  }

  abrirNovoCadastro() {
    this.modoEdicao.set(false);
    this.usuarioSelecionado.set({
      nome: '',
      sobrenome: '',
      username: '',
      email: '',
      password: '',
      cpfCnpj: '',
      cnpjEmpresa: '',
      perfilId: null,
      ativo: true
    });
    this.drawerAberto.set(true);
  }


  abrirEdicao(pessoa: any) {
    this.modoEdicao.set(true);
    this.usuarioSelecionado.set({
      ...pessoa,
      cpfCnpj: pessoa.cpfCnpj || pessoa.cpf || '',
      cnpjEmpresa: pessoa.empresa?.cnpj || '',
      empresaId: pessoa.empresa?.id ?? null,
      perfilId: pessoa.perfil?.id ?? null,
      telefoneDdd: pessoa.telefoneDdd ?? '',
      telefoneNumero: pessoa.telefoneNumero ?? ''
    });
    this.drawerAberto.set(true);
  }

  onCnpjEmpresaInput(event: any) {
    const valor = event.target.value.replace(/\D/g, '');
    this.usuarioSelecionado.update(u => ({ ...u, cnpjEmpresa: valor }));

    if (valor.length >= 5) {
      this.manutencaoService.buscarEmpresaPorCnpj(valor).subscribe({
        next: (empresa) => {
          if (!empresa) {
            this.alertaService.warning('Empresa não cadastrada.');
          } else {
            this.alertaService.warning(`Empresa encontrada: ${empresa.razaoSocial}`);
          }
        },
        error: () => {
          this.alertaService.error(`Empresa não cadastrada no sistema`);
        }
      });
    }
  }


  fecharActionbar() {
    this.drawerAberto.set(false);
  }

  salvar() {
    const dados = this.usuarioSelecionado();
    if (this.salvando()) return;
    if (this.modoEdicao()) {
      this.salvando.set(true);
      this.manutencaoService.atualizarUsuarioAdmin(dados.id, {
        nome: dados.nome, email: dados.email, ativo: dados.ativo,
        perfilId: dados.perfilId, empresaId: dados.empresaId,
        telefoneDdd: dados.telefoneDdd, telefoneNumero: dados.telefoneNumero
      }).subscribe({
        next: () => {
          this.salvando.set(false);
          this.alertaService.success('Usuário atualizado com sucesso!');
          this.fecharActionbar();
          this.carregarUsuarios(this.pageIndex(), this.pageSize());
        },
        error: (err) => {
          this.salvando.set(false);
          const mensagemErro = err.error?.detail || err.error?.message || 'Erro ao atualizar usuário.';
          this.alertaService.error(mensagemErro);
        }
      });
    } else {
      // Cadastrar Novo Produtor
      const payload = {
        username: dados.username || dados.email,
        email: dados.email,
        firstName: dados.nome,
        lastName: dados.sobrenome || '',
        password: dados.password,
        cpfCnpj: dados.cpfCnpj,
        cnpjEmpresa: dados.cnpjEmpresa
      };

      this.manutencaoService.cadastrarProdutor(payload, dados.perfilId).subscribe({
        next: () => {
          this.alertaService.success('Produtor cadastrado com sucesso!');
          this.fecharActionbar();
          this.carregarUsuarios(this.pageIndex(), this.pageSize());
        },
        error: (err) => {
          const mensagemErro = err.error?.detail || err.error?.message || 'Erro ao cadastrar produtor.';
          this.alertaService.error(mensagemErro);
        }
      });
    }
  }

  onCpfCnpjInput(event: any) {
    const valorFormatado = MascaraUtils.aplicarCpfCnpj(event.target.value);
    this.usuarioSelecionado.update(u => ({ ...u, cpfCnpj: valorFormatado }));
  }


}
