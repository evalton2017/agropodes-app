import {Component, inject} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {ResultadoCarPanelComponent} from '../resultado-car-panel.component/resultado-car-panel.component';

@Component({
  selector: 'app-conteudo-home',
  standalone: true,
  templateUrl: './conteudo-home.component.html',
  styleUrls: ['./conteudo-home.component.scss']
})
export class ConteudoHomeComponent {
  private readonly dialog = inject(MatDialog);
  abaAtiva = 0;
  readonly modulos = [
    {numero:'01', titulo:'Verificação agrícola', resumo:'Área, cultura e conformidade.', recursos:['Delimitação da gleba e consulta por centroide','Cultura declarada e observada por safra','Camadas socioambientais e histórico disponível']},
    {numero:'02', titulo:'Monitoramento de safra', resumo:'Acompanhamento da produção.', recursos:['Contratos e caderno de campo','Imagens e metadados GeoTIFF','Clima, produtividade e evidências por safra']},
    {numero:'03', titulo:'Assessoramento digital', resumo:'Orientações para o manejo.', recursos:['Janela de plantio e informações do ZARC','Orientações sobre chuvas e manejo de solo','Indicadores de matéria orgânica disponíveis']},
    {numero:'04', titulo:'Atestados VMG', resumo:'Consulta e rastreabilidade.', recursos:['Emissão conforme validações aplicáveis','Identificador único e validade','Cadeia de custódia e trilha de auditoria']}
  ];
  readonly abas = [
    {titulo:'Cultura', descricao:'Comparação da cultura declarada com a classificação observada nas imagens disponíveis.', barras:[36,58,82,65,90,72]},
    {titulo:'Produtividade', descricao:'Estimativa por gleba e safra, com metodologia e status de revisão registrados.', barras:[40,51,49,70,77,88]},
    {titulo:'Clima', descricao:'Observações de chuva, temperatura e vento com fonte e período de cobertura.', barras:[75,30,88,45,62,37]},
    {titulo:'Solo', descricao:'Camadas disponíveis de matéria orgânica, nitrogênio e vigor vegetativo.', barras:[48,76,55,90,62,80]},
    {titulo:'Mapa', descricao:'Visualização da área delimitada e das camadas geográficas disponíveis para a análise.', barras:[65,80,50,73,92,60]}
  ];
  consultarCar(codigo: string, event: Event): void {
    event.preventDefault();
    const car = codigo.trim();
    if (!car) return;
    this.dialog.open(ResultadoCarPanelComponent, {
      width:'650px', maxWidth:'90vw', panelClass:'modal-car-center-overlay',
      autoFocus:false, data:{codCarInicial:car}
    });
  }
}
