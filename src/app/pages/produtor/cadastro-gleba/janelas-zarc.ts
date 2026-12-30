import type { CenarioZarc, JanelaSugerida } from '../../model/gleba.model';

export function recortar(janelas: JanelaSugerida[], min: string, max: string): JanelaSugerida[] {
  if (!min || !max || min > max) return [];
  return janelas.filter(j => j.inicio <= max && j.fim >= min && j.inicio <= j.fim)
    .map(j => ({...j, inicio: j.inicio < min ? min : j.inicio, fim: j.fim > max ? max : j.fim}))
    .sort((a, b) => a.inicio.localeCompare(b.inicio));
}

// Intervalos informativos. A validação sempre exige o cenário da gleba.
export function intervalos(cenarios: CenarioZarc[], min: string, max: string): string {
  const faixas: {inicio: string; fim: string}[] = [];
  for (const j of recortar(cenarios.flatMap(c => c.janelas), min, max)) {
    const anterior = faixas[faixas.length - 1];
    if (anterior && Date.parse(j.inicio) <= Date.parse(anterior.fim) + 86400000) {
      if (j.fim > anterior.fim) anterior.fim = j.fim;
    } else {
      faixas.push({inicio: j.inicio, fim: j.fim});
    }
  }
  const br = (iso: string) => iso.split('-').reverse().join('/');
  return faixas.map(f => f.inicio === f.fim ? br(f.inicio) : br(f.inicio) + ' a ' + br(f.fim)).join(' ou ');
}
