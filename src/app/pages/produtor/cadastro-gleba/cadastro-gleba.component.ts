import { concatMap, filter, from, map, Subscription, take } from 'rxjs';
import { ReferenciasCicloComponent } from './referencias-ciclo.component';
import { intervalos, recortar } from './janelas-zarc';
import type { CalendarioAgricola } from '../../../service/gleba.service';
import {
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  OnInit,
  signal,
  ViewChild
} from '@angular/core';
import {CommonModule, formatDate} from '@angular/common';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {MatStepper, MatStepperModule} from '@angular/material/stepper';

// Imports do Material
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {PessoaService} from '../../../service/pessoa.service';
import {
  CarFeicoesAmbientaisResponse,
  DominioCultura,
  CenarioZarc, JanelaSugerida, JanelaGeralZarcResponse,
  MunicipioResponse, ValidarZarcSimplificadoResponse,
} from '../../model/gleba.model';
import {MatAutocompleteModule} from '@angular/material/autocomplete';
import {MapaLocalizacaoComponent} from '../../../components/mapa-localizacao.component/mapa-localizacao.component';
import {MapaDelimitacaoComponent} from '../../../components/mapa-delimitacao.component/mapa-delimitacao.component';
import {MatIconModule} from '@angular/material/icon';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material/core';
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import {ModalConfirmacaoCarComponent} from '../modal/modal-confirmacao-car.component';
import {EventoAlertaZarc, GlebaService, SafraEmEspera} from '../../../service/gleba.service';
import {NgxMatSelectSearchModule} from 'ngx-mat-select-search';

export interface ZarcSuccessResponse {
  status_validacao: string;
  mensagem: string;
  sugestoes_janelas_plantio?: any[];
}

@Component({
  selector: 'app-cadastro-gleba-gleba',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatAutocompleteModule,
    MatCheckboxModule,
    MatDialogModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule,
    MapaLocalizacaoComponent,
    MapaDelimitacaoComponent,
    ReferenciasCicloComponent,
    NgxMatSelectSearchModule
  ],
  templateUrl: './cadastro-gleba.component.html',
  styleUrls: ['./cadastro-gleba.component.scss']
})
export class CadastroGlebaComponent implements OnInit {
  @ViewChild('stepper') stepper!: MatStepper;
  @ViewChild(MapaLocalizacaoComponent) mapaFilho!: MapaLocalizacaoComponent;
  @ViewChild(MapaDelimitacaoComponent) mapaDesenhoFilho!: MapaDelimitacaoComponent;

  public filtroCulturaCtrl = new FormControl('');
  public culturaFiltroTexto = signal<string>('');

  public statusZarc = signal<ValidarZarcSimplificadoResponse | null>(null);
  private readonly destroyRef = inject(DestroyRef);
  public decendioSelecionado = signal<number | null>(null);
  public sugestoesZarcDisponiveis = signal<JanelaGeralZarcResponse | null>(null);
  public carregandoSugestoes = signal<boolean>(false);
  public consentimentoLgpd = signal<boolean>(false);
  public readonly anoAtual = new Date().getFullYear();

  private readonly fb = inject(FormBuilder);
  private readonly glebaService = inject(GlebaService);
  private readonly pessoaService = inject(PessoaService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly dialog = inject(MatDialog);

  passoAtual = signal<number>(1);
  orientacoesVisiveis = signal(true);
  readonly orientacoesCadastro = [
    { titulo: 'Dados gerais', texto: 'Informe o CAR e o nome da gleba. Se o nome da propriedade não vier da base, você poderá preenchê-lo.' },
    { titulo: 'Localização', texto: 'Confira no mapa a localização e o município informados para o imóvel.' },
    { titulo: 'Delimitação', texto: 'Desenhe no mapa o limite da área que deseja monitorar.' },
    { titulo: 'Informações agrícolas', texto: 'Escolha a cultura e a safra, informe o volume e as datas. Se conhecer, selecione o cenário ZARC da sua área.' },
    { titulo: 'Revisão', texto: 'Confira os dados e os avisos. Se estiver de acordo, registre seu consentimento e envie a solicitação.' }
  ];
  carregando = signal<boolean>(false);
  erroMensagem = signal<string | null>(null);


  produtor = computed(() => this.pessoaService.produtorAtual());
  readonly latitudeCentroide = signal<string>('-13.975810');
  readonly longitudeCentroide = signal<string>('-59.757567');
  readonly calendario = signal<CalendarioAgricola | null>(null);
  readonly falhaCalendario = signal(false);

  dadosCar = signal<CarFeicoesAmbientaisResponse | null>(null);
  listaMunicipios = signal<MunicipioResponse[]>([]);
  filtrosAgricolas = signal<DominioCultura[] | null>([]);
  areaCalculadaMapa = signal<{ area_hectares: number; perimetro_metros: number } | null>(null);

  formWizard!: FormGroup;

  public culturasFiltradas = computed(() => {
    const termo = this.culturaFiltroTexto().toLowerCase().trim();
    const originais = this.filtrosAgricolas() || [];
    const cafes = originais.filter(c => (c.nome_ia || '').toUpperCase() === 'CAFÉ');
    const listaOriginal = originais.filter(c => (c.nome_ia || '').toUpperCase() !== 'CAFÉ');
    if (cafes.length) listaOriginal.push({...cafes[0], nome: 'CAFÉ', nome_ia: 'CAFÉ'});

    if (!termo) {
      return listaOriginal;
    }

    return listaOriginal.filter(c => c.nome.toLowerCase().includes(termo));
  });

  public referenciasCafeZarc = computed(() => (this.filtrosAgricolas() || []).filter(c =>
    (c.nome_ia || '').toUpperCase() === 'CAFÉ' &&
    ['CAFÉ ARÁBICA IMPLANTAÇÃO', 'CAFÉ ARÁBICA PRODUÇÃO', 'CAFÉ CANÉFORA IMPLANTAÇÃO', 'CAFÉ CANÉFORA PRODUÇÃO'].includes(c.nome.toUpperCase())));

  constructor() {
    effect(() => {
      const produtor = this.pessoaService.produtorAtual();


      if (produtor && this.formWizard) {
        const cpfCnpjCtrl = this.formWizard.get('cpf_cnpj');
        const proprietarioCtrl = this.formWizard.get('proprietario');

        // 1. Atualiza os valores do formulário
        this.formWizard.patchValue({
          proprietario: produtor.nome,
          cpf_cnpj: produtor.cpfCnpj
        }, {emitEvent: false});

        if (produtor.cpfCnpj) {
          cpfCnpjCtrl?.setValidators([Validators.required]);
          cpfCnpjCtrl?.updateValueAndValidity({emitEvent: false});
        }

        this.cdr.detectChanges();
      }
    });
  }

  ngOnInit(): void {
    this.filtroCulturaCtrl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(valor => {
        this.culturaFiltroTexto.set(valor || '');
      });

    this.inicializarFormularioBase();
    this.carregarDadosIniciais();
  }


  private inicializarFormularioBase(): void {
    const produtorAtual = this.produtor();

    this.formWizard = this.fb.group({
      nome_gleba: ['Plantação Soja 2026', [Validators.required, Validators.maxLength(150)]],
      nome_propriedade: ['', [Validators.maxLength(255)]],
      codigo_interno: ['FBV-01'],
      matricula_transcricao: ['12.345'],
      numero_car: ['', [Validators.required]],
      cpf_cnpj: ['', [Validators.required]],
      proprietario: ['', [Validators.required]],
      codigo_municipio: [null, [Validators.required]],
      bioma: ['Cerrado'],
      bacia_hidrografica: [''],
      regiao_planejamento: [''],
      estado: ['', [Validators.required]],
      geometria: ['', [Validators.required]],
      cultura_declarada: ['', [Validators.required]],

      // 🟢 NOVO CONTROLE: Armazena o rótulo sanitizado para o .pkl ('CAFÉ', 'SOJA', etc.)
      cultura_declarada_ia: [''],
      cultura_zarc: [''],

      finalidade: ['MONITORAMENTO', Validators.required],
      safra: ['', [Validators.required]],
      volume_declarado_comercializar: new FormControl(0, [Validators.required, Validators.min(0)]),
      data_estimada_plantio: new FormControl('', Validators.required),
      data_estimada_colheita: new FormControl({value: '', disabled: false}, Validators.required),
    });

    this.formWizard.get('codigo_municipio')?.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.carregarCalendario());
    this.formWizard.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.revisao++;
      this.statusZarc.set(null);
      const data = this.formWizard.get('data_estimada_plantio')?.value;
      const cenario = this.cenario();
      const janela = [...(cenario?.janelas ?? []), ...(cenario?.acima ?? [])]
        .find(j => data >= j.inicio && data <= j.fim);
      this.decendioSelecionado.set(janela?.decendio ?? null);
    });
  }

  // 2. Método acionado no evento (selectionChange) do mat-select de culturas
  public aoSelecionarCultura(nome: string): void {
    const culturaObjeto = this.culturasFiltradas().find(c => c.nome === nome);
    if (!culturaObjeto) {
      this.formWizard.patchValue({cultura_declarada: '', cultura_declarada_ia: ''});
      this.carregarCalendario();
      return;
    }

    // Seta simultaneamente o nome de exibição e a tag da IA
    this.formWizard.patchValue({
      cultura_declarada: culturaObjeto.nome,
      cultura_declarada_ia: culturaObjeto.nome_ia || culturaObjeto.nome,
      cultura_zarc: '' 
    });

    this.carregarCalendario();
  }

  // 3. Injeção no envio do payload final
  finalizarCadastro(): void {
    const produtorAtual = this.produtor();
    if (!produtorAtual || !produtorAtual.id || this.formWizard.invalid || !this.revisado || !this.isPasso4Valido || !this.consentimentoLgpd()) return;

    this.carregando.set(true);

    const formValues = this.formWizard.getRawValue();

    const payload = {
      ...formValues,
      consentimento_lgpd_ledger: this.consentimentoLgpd(),
      id_produtor: produtorAtual.id,
      cultura_declarada: formValues.cultura_declarada,
      cultura_declarada_ia: formValues.cultura_declarada_ia, // 🟢 ENVIADO PARA A REQUISICAOGLEBA (API)
      cenario_zarc: this.cenario()?.id ?? null,
      area_hectares: this.areaCalculadaMapa()?.area_hectares || 0,
      ip_origem: '127.0.0.1',
      dispositivo_token: 'angular_ssr_token_2026'
    };

    this.glebaService.cadastrarGleba(payload).subscribe({
      next: () => {
        this.carregando.set(false);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.carregando.set(false);
        this.erroMensagem.set(err.error?.detail?.mensagem || err.error?.detail || 'Erro ao registrar.');
      }
    });
  }

  get isPasso1Valido(): boolean {
    const nomeGlebaValid = this.formWizard.get('nome_gleba')?.valid ?? false;
    const numeroCarValid = this.formWizard.get('numero_car')?.valid ?? false;
    const cpfCnpjValid = this.formWizard.get('cpf_cnpj')?.valid ?? false;
    return nomeGlebaValid && numeroCarValid && cpfCnpjValid;
  }

  get isPasso2Valido(): boolean {
    const control = this.formWizard.get('codigo_municipio');
    if (!control) return false;
    return control.valid || control.disabled;
  }

  readonly esperas = signal<SafraEmEspera[]>([]);
  readonly avisoFila = signal('');
  readonly filaAtiva = signal<number | null>(null);
  readonly filaAlertasAtiva = signal<number | null>(null);
  readonly alertasFila = signal<EventoAlertaZarc[]>([]);
  readonly opcoesFila = signal<CenarioZarc[]>([]);
  readonly consultandoFila = signal(false);

  listarEsperas() {
    this.filaAtiva.set(null);
    this.consultandoFila.set(true);
    this.esperas.set([]);
    this.avisoFila.set('Consultando fila…');
    this.glebaService.listarEsperas().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: itens => {
        this.consultandoFila.set(false);
        this.esperas.set(itens);
        this.avisoFila.set(itens.length ? '' : 'Nenhuma safra cadastrada.');
      },
      error: () => { this.consultandoFila.set(false); this.avisoFila.set('Não foi possível consultar a fila.'); }
    });
  }

  consultarAlertas(id: number): void {
    this.filaAlertasAtiva.set(id);
    this.alertasFila.set([]);
    this.consultandoFila.set(true);
    this.glebaService.listarAlertasZarc(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: itens => { this.consultandoFila.set(false); this.alertasFila.set(itens); },
      error: () => { this.consultandoFila.set(false); this.filaAlertasAtiva.set(null); this.avisoFila.set('Não foi possível consultar os alertas.'); }
    });
  }

  consultarEspera(item: SafraEmEspera) {
    this.filaAtiva.set(item.id);
    this.opcoesFila.set([]);
    this.consultandoFila.set(true);
    this.avisoFila.set('Consultando cenários…');
    this.glebaService.obtenerJanelaGeralZarc(item.cultura, item.municipio_ibge, item.safra)
      .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: info => {
          this.consultandoFila.set(false);
          const opcoes = info.cenarios.filter(c => c.safra_informada !== false);
          this.opcoesFila.set(opcoes);
          this.avisoFila.set(opcoes.length ? 'Confirme o cenário da sua gleba; o risco e a data serão avaliados após a seleção.' :
            info.cenarios.length ? 'As referências disponíveis exigem confirmação de vigência.' : info.mensagem_auxiliar);
        },
        error: () => { this.consultandoFila.set(false); this.avisoFila.set('Falha ao consultar os cenários.'); }
      });
  }

  confirmarEspera(id: number, cenario: string) {
    this.consultandoFila.set(true);
    this.glebaService.confirmarCenario(id, cenario).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: res => {
        this.consultandoFila.set(false);
        this.filaAtiva.set(null);
        this.listarEsperas();
        this.avisoFila.set('');
      },
      error: err => { this.consultandoFila.set(false); this.avisoFila.set(err.error?.detail?.mensagem || 'Não foi possível confirmar o cenário. Consulte novamente.'); }
    });
  }

  get isPasso4Valido(): boolean {
    const v = this.formWizard.getRawValue();
    return !!this.periodo && !!v.data_estimada_plantio && this.formWizard.valid &&
      v.data_estimada_plantio >= this.minPlantio && v.data_estimada_plantio <= this.maxPlantio &&
      v.data_estimada_colheita > v.data_estimada_plantio;
  }

  private carregarDadosIniciais(): void {
    this.glebaService.getMunicipios().subscribe({
      next: (res) => this.listaMunicipios.set(res),
      error: () => this.erroMensagem.set('Erro ao carregar lista de municípios.')
    });

    this.glebaService.getFiltrosAgricolas().subscribe({
      next: (res) => this.filtrosAgricolas.set(res),
      error: () => this.erroMensagem.set('Erro ao carregar parâmetros agrícolas.')
    });
  }

  validarPasso1(): void {
    const numeroCar = this.formWizard.get('numero_car')?.value;
    if (!numeroCar || !this.isPasso1Valido) return;

    this.carregando.set(true);
    this.erroMensagem.set(null);

    this.glebaService.buscarDetalhesCar(numeroCar).subscribe({
      next: (res: CarFeicoesAmbientaisResponse) => {
        this.carregando.set(false);

        const podeAvancar = res.pode_cadastrar_gleba ?? ['AT', 'ATIVO'].includes(res.status.toUpperCase());

        // Abre o Modal de Confirmação antes de prosseguir
        const dialogRef = this.dialog.open(ModalConfirmacaoCarComponent, {
          width: '600px',
          disableClose: true,
          data: {
            dadosCar: res,
            podeAvancar: podeAvancar
          }
        });

        dialogRef.afterClosed().subscribe((confirmado: boolean) => {
          if (confirmado && podeAvancar) {
            if (this.formWizard.get('numero_car')?.value !== numeroCar) return;
            const municipio = Number(res.municipio_ibge);
            const uf = res.uf_car?.trim().toUpperCase();
            if (!Number.isInteger(municipio) || municipio < 1000000 || municipio > 9999999 || !uf) {
              this.erroMensagem.set('O CAR não possui município e UF suficientes para o cadastro. Solicite revisão territorial.');
              return;
            }
            const mudouCar = this.dadosCar()?.cod_imovel !== res.cod_imovel;
            this.formWizard.patchValue({
              numero_car: res.cod_imovel,
              nome_propriedade: res.nom_imovel?.trim() || (mudouCar && this.dadosCar() ? '' : this.formWizard.get('nome_propriedade')?.value || ''),
              codigo_municipio: municipio,
              estado: uf,
              bacia_hidrografica: '',
              regiao_planejamento: '',
              ...(mudouCar ? {geometria: ''} : {})
            });
            if (mudouCar) this.areaCalculadaMapa.set(null);
            this.formWizard.get('estado')?.disable({emitEvent: false});
            this.formWizard.get('codigo_municipio')?.disable({emitEvent: false});
            this.dadosCar.set(res);
            this.avancarPasso();
          } else if (!podeAvancar) {
            this.erroMensagem.set(
              `CAR ${res.cod_imovel} — ${res.status}${res.ind_status ? ' (' + res.ind_status + ')' : ''}. O cadastro de gleba exige CAR ativo.`
            );
          }
        });
      },
      error: (err) => {
        this.carregando.set(false);
        this.erroMensagem.set(err.error?.detail || 'Erro ao validar e consultar CAR nas bases oficiais.');
      }
    });
  }


  calcularGeometriaPostGis(): void {
    const wkt = this.formWizard.get('geometria')?.value;
    this.carregando.set(true);

    this.glebaService.calcularAreaGeometria(wkt).subscribe({
      next: (res) => {
        this.areaCalculadaMapa.set(res);
        this.carregando.set(false);
        this.avancarPasso();
      },
      error: () => {
        this.carregando.set(false);
        this.erroMensagem.set('Falha ao processar cálculo geométrico.');
      }
    });
  }

  avancarPasso(): void {
    setTimeout(() => {
      this.stepper.next();
      this.executarSincronizacaoMapa();
    });
  }

  voltarPasso(): void {
    if (this.stepper && this.stepper.selectedIndex > 0) {
      setTimeout(() => {
        this.stepper.previous();
        this.executarSincronizacaoMapa();
      });
    }
  }

  aoMudarPasso(index: number): void {
    this.passoAtual.set(index + 1);
    this.executarSincronizacaoMapa();
    if (index === 3 && !this.sugestoesZarcDisponiveis() && !this.carregandoSugestoes()) {
      this.atualizarJanelasZarc();
    }
  }

  private executarSincronizacaoMapa(): void {
    setTimeout(() => {
      const index = this.stepper.selectedIndex;

      if (index === 1 && this.mapaFilho) {
        this.mapaFilho.forcarRecalculoZoomEamanho();
      }

      if (index === 2 && this.mapaDesenhoFilho) {
        this.mapaDesenhoFilho.forcarRecalculoTamanho();
      }

      this.cdr.detectChanges();
    }, 200);
  }

  onPassoAnimacaoConcluida(): void {
    if (this.stepper && this.stepper.selectedIndex === 1 && this.mapaFilho) {
      this.mapaFilho.forcarRecalculoZoomEamanho();
    }
  }

  public atualizarCoordenadasDoCentroide(lat: string, lng: string): void {
    this.latitudeCentroide.set(lat);
    this.longitudeCentroide.set(lng);
    this.cdr.detectChanges();
  }

  readonly areaFormatadaRevisao = computed(() => {
    const dados = this.areaCalculadaMapa();
    return dados ? `${dados.area_hectares.toLocaleString('pt-BR', {minimumFractionDigits: 2})} ha` : '0,00 ha';
  });

  readonly perimetroFormatadoRevisao = computed(() => {
    const dados = this.areaCalculadaMapa();
    return dados ? `${dados.perimetro_metros.toLocaleString('pt-BR', {minimumFractionDigits: 2})} m` : '0,00 m';
  });

  public definirMetricasCalculadasPostGis(areaHa: number, perimetroM: number): void {
    this.areaCalculadaMapa.set({
      area_hectares: areaHa,
      perimetro_metros: perimetroM
    });
    this.cdr.detectChanges();
  }

  get planejando(): boolean {
    return this.formWizard.get('finalidade')?.value === 'PLANEJAMENTO';
  }

  get revisado(): boolean {
    return this.planejando ? this.statusZarc()?.status_validacao === 'PLANEJAMENTO' :
      ['CONFORME', 'AGUARDANDO_ZARC'].includes(this.statusZarc()?.status_validacao ?? '');
  }

  get periodo() {
    return this.calendario()?.opcoes.find(p => p.safra === this.formWizard.get('safra')?.value);
  }

  get minPlantio(): string {
    return this.calendario()?.limite ?? '';
  }

  get maxPlantio(): string {
    return this.periodo?.fim ?? '';
  }

  get janelasDisponiveis() {
    const c = this.cenario();
    return recortar([...(c?.janelas ?? []), ...(c?.acima ?? [])], this.minPlantio, this.maxPlantio);
  }

  get datasCenario(): string {
    const c = this.cenario();
    return c ? intervalos([c], this.periodo?.inicio ?? '', this.periodo?.fim ?? '') : '';
  }

  faixasPorCenario(c: CenarioZarc): { risco: number; datas: string }[] {
    const todas = [...c.janelas, ...(c.acima ?? [])];
    return [20, 30, 40].map(risco => {
      const janelas = c.janelas_por_risco?.[String(risco)] ?? todas.filter(j => j.risco_pct === risco);
      // Referência oficial completa, sem recorte pelas datas permitidas no formulário.
      return {risco, datas: intervalos([{...c, janelas}], '0001-01-01', '9999-12-31')};
    });
  }

  readonly datasGerais = signal('');
  readonly alternativa = signal<{safra: string; datas: string} | null>(null);
  readonly busca = signal<'inativa' | 'buscando' | 'vazia' | 'erro'>('inativa');
  private buscaSafras?: Subscription;

  private limparDatas(): void {
    this.buscaSafras?.unsubscribe();
    this.busca.set('inativa');
    this.alternativa.set(null);
    this.datasGerais.set('');
  }

  private buscarOutraSafra(info: JanelaGeralZarcResponse, safra: string): void {
    const cal = this.calendario();
    if (!cal) return;
    const planejamento = this.planejando;
    const opcoes = cal.opcoes.filter(o => o.safra !== safra &&
      (o.tipo === 'VIGENTE' || o.tipo === (planejamento ? 'FUTURA' : 'HISTORICA')))
      .sort((a,b) => Math.abs(+a.safra.slice(0,4) - +safra.slice(0,4)) -
                     Math.abs(+b.safra.slice(0,4) - +safra.slice(0,4)));
    this.busca.set('buscando');
    this.buscaSafras = from(opcoes).pipe(
      concatMap(o => this.glebaService.obtenerJanelaGeralZarc(info.cultura, info.municipio_ibge, o.safra)
        .pipe(map(res => ({
          safra: o.safra,
          datas: intervalos(res.cenarios,
            planejamento && o.inicio < cal.referencia ? cal.referencia : o.inicio,
            !planejamento && o.fim > cal.referencia ? cal.referencia : o.fim)
        })))),
      filter(o => !!o.datas), take(1), takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: opcao => this.alternativa.set(opcao),
      complete: () => this.busca.set(this.alternativa() ? 'inativa' : 'vazia'),
      error: () => this.busca.set('erro')
    });
  }

  public usarSafra(safra: string): void {
    this.formWizard.get('safra')?.setValue(safra);
    this.carregarSugestoesZarc();
  }

  public dataBR(iso: string): string {
    return iso.split('-').reverse().join('/');
  }

  public mudarFinalidade(): void {
    this.formWizard.get('safra')?.setValue(this.calendario()?.vigente ?? '');
    this.carregarSugestoesZarc();
  }

  public carregarCalendario(): void {
    this.limparDatas();
    const versao = ++this.consulta;
    const {cultura_declarada, codigo_municipio} = this.formWizard.getRawValue();
    this.calendario.set(null);
    this.falhaCalendario.set(false);
    this.formWizard.get('safra')?.setValue('');
    this.sugestoesZarcDisponiveis.set(null);
    this.carregandoSugestoes.set(false);
    this.selecionarCenario(null);
    if (!cultura_declarada || !codigo_municipio) return;
    this.glebaService.calendarioAgricola(Number(codigo_municipio), cultura_declarada)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: calendario => {
          if (versao !== this.consulta) return;
          this.calendario.set(calendario);
          this.mudarFinalidade();
        },
        error: () => {
          if (versao === this.consulta) this.falhaCalendario.set(true);
        }
      });
  }

  public cenario = signal<CenarioZarc | null>(null);
  private consulta = 0;
  private revisao = 0;

  public selecionarCenario(cenario: CenarioZarc | null): void {
    this.cenario.set(cenario);
    if (!cenario) {
      this.formWizard.patchValue({data_estimada_plantio: '', data_estimada_colheita: ''});
    } else {
      this.formWizard.updateValueAndValidity();
    }
  }

  public carregarSugestoesZarc(): void {
    this.limparDatas();
    const consulta = ++this.consulta;
    const {cultura_declarada, cultura_zarc, codigo_municipio, safra} = this.formWizard.getRawValue();
    this.sugestoesZarcDisponiveis.set(null);
    this.selecionarCenario(null);
    this.carregandoSugestoes.set(false);
    if (!cultura_declarada || !codigo_municipio || !safra) return;
    this.carregandoSugestoes.set(true);
    this.glebaService.obtenerJanelaGeralZarc(cultura_zarc || cultura_declarada, Number(codigo_municipio), safra)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: info => {
          if (consulta !== this.consulta) return;
          this.carregandoSugestoes.set(false);
          this.sugestoesZarcDisponiveis.set(info);
          this.datasGerais.set(intervalos(info.cenarios, this.periodo?.inicio ?? '', this.periodo?.fim ?? ''));
          if (!this.datasGerais()) this.buscarOutraSafra(info, safra);
        },
        error: () => {
          if (consulta !== this.consulta) return;
          this.carregandoSugestoes.set(false);
          this.statusZarc.set({status_validacao: 'INDISPONIVEL', mensagem: 'Falha ao consultar o ZARC. Tente novamente.'});
        }
      });
  }

  public atualizarJanelasZarc(): void {
    const {cultura_declarada, cultura_zarc, codigo_municipio, safra} = this.formWizard.getRawValue();
    if (!cultura_declarada || !codigo_municipio || !safra) return;
    const consulta = ++this.consulta;
    this.revisao++;
    this.statusZarc.set(null);
    this.carregandoSugestoes.set(true);
    this.glebaService.obtenerJanelaGeralZarc(cultura_zarc || cultura_declarada, Number(codigo_municipio), safra)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: info => {
          if (consulta !== this.consulta) return;
          this.carregandoSugestoes.set(false);
          this.sugestoesZarcDisponiveis.set(info);
          this.datasGerais.set(intervalos(info.cenarios, this.periodo?.inicio ?? '', this.periodo?.fim ?? ''));
          const atual = this.cenario();
          const atualizado = atual ? info.cenarios.find(c => c.id === atual.id) ?? null : null;
          this.cenario.set(atualizado);
          const data = this.formWizard.get('data_estimada_plantio')?.value;
          const janela = [...(atualizado?.janelas ?? []), ...(atualizado?.acima ?? [])]
            .find(j => data >= j.inicio && data <= j.fim);
          this.decendioSelecionado.set(janela?.decendio ?? null);
        },
        error: () => {
          if (consulta !== this.consulta) return;
          this.carregandoSugestoes.set(false);
          this.sugestoesZarcDisponiveis.set(null);
          this.cenario.set(null);
          this.decendioSelecionado.set(null);
          this.statusZarc.set({status_validacao: 'INDISPONIVEL', mensagem: 'Falha ao consultar o ZARC. Tente novamente.'});
        }
      });
  }

  public selecionarJanelaObrigatoria(janela: JanelaSugerida): void {
    this.formWizard.get('data_estimada_plantio')?.setValue(janela.inicio < this.minPlantio ? this.minPlantio : janela.inicio);
  }

  public executarEnvioFinalCadastro(): void {
    if (this.formWizard.invalid) return;

    if (!this.isPasso4Valido) return;
    if (this.planejando) {
      this.statusZarc.set({status_validacao: 'PLANEJAMENTO', mensagem: 'Previsão sem validação para emissão.'});
      this.avancarPasso();
      return;
    }
    const valores = this.formWizard.getRawValue();
    const safraSelecionada = valores.safra;
    const codigoIbgeMunicipio = this.formWizard.get('codigo_municipio')?.value || 0;

    const cenario = this.cenario();
    const versao = ++this.revisao;
    this.statusZarc.set(null);
    const payloadValidacao = {
      id_gleba: 0,
      cenario_zarc: cenario?.id ?? null,
      municipio_ibge: Number(codigoIbgeMunicipio),
      cultura: (valores.cultura_zarc || valores.cultura_declarada || '').trim(),
      safra: safraSelecionada.trim(),
      volumeDeclaradoComercializar: Number(valores.volume_declarado_comercializar) || 0,
      dataEstimadaPlantio: valores.data_estimada_plantio,
      dataEstimadaColheita: valores.data_estimada_colheita
    };

    this.glebaService.validarZarcSimplificado(payloadValidacao)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (resposta) => {
          if (versao !== this.revisao) return;
          this.revisao++;
          // A validação devolve a mesma consulta utilizada para decidir.
          // Descartar uma consulta anterior ainda em trânsito.
          this.consulta++;
          this.carregandoSugestoes.set(false);
          const janela = resposta.janela_consultada;
          this.sugestoesZarcDisponiveis.set(janela ?? null);
          if (janela) {
            this.datasGerais.set(intervalos(janela.cenarios, this.periodo?.inicio ?? '', this.periodo?.fim ?? ''));
            const atual = this.cenario();
            if (atual) this.cenario.set(janela.cenarios.find(c => c.id === atual.id) ?? null);
            const selecionado = this.cenario();
            const data = this.formWizard.get('data_estimada_plantio')?.value;
            const faixa = [...(selecionado?.janelas ?? []), ...(selecionado?.acima ?? [])]
              .find(j => data >= j.inicio && data <= j.fim);
            this.decendioSelecionado.set(faixa?.decendio ?? null);
          } else {
            this.datasGerais.set('');
            this.cenario.set(null);
            this.decendioSelecionado.set(null);
          }
          this.statusZarc.set(resposta);
          if (resposta.status_validacao !== 'CONFORME') {
            this.statusZarc.set({...resposta, status_validacao: 'AGUARDANDO_ZARC'});
          }
          this.avancarPasso();
        },
        error: (err) => {
          if (versao !== this.revisao) return;
          if (err.status === 503) {
            this.statusZarc.set({status_validacao: 'AGUARDANDO_ZARC', mensagem: 'Consulta ZARC indisponível.'});
            this.avancarPasso();
            return;
          }
          this.statusZarc.set({
            status_validacao: 'INDISPONIVEL',
            mensagem: err.error?.detail?.mensagem || 'Erro ao processar validação no servidor.'
          });
        }
      });
  }

}
