export const TRIBUNAIS = {
  // Tribunais Superiores
  stj: { nome: 'Superior Tribunal de Justiça', sigla: 'STJ', tipo: 'Superior', estado: 'DF' },
  tst: { nome: 'Tribunal Superior do Trabalho', sigla: 'TST', tipo: 'Superior', estado: 'DF' },
  tse: { nome: 'Tribunal Superior Eleitoral', sigla: 'TSE', tipo: 'Superior', estado: 'DF' },
  stm: { nome: 'Superior Tribunal Militar', sigla: 'STM', tipo: 'Superior', estado: 'DF' },
  // Justiça Federal
  trf1: { nome: 'Tribunal Regional Federal 1ª Região', sigla: 'TRF1', tipo: 'Federal', estado: 'DF/MG/GO/MT/MS/PA/AM/RR/AP/AC/RO/TO/MA/PI/BA' },
  trf2: { nome: 'Tribunal Regional Federal 2ª Região', sigla: 'TRF2', tipo: 'Federal', estado: 'RJ/ES' },
  trf3: { nome: 'Tribunal Regional Federal 3ª Região', sigla: 'TRF3', tipo: 'Federal', estado: 'SP/MS' },
  trf4: { nome: 'Tribunal Regional Federal 4ª Região', sigla: 'TRF4', tipo: 'Federal', estado: 'RS/SC/PR' },
  trf5: { nome: 'Tribunal Regional Federal 5ª Região', sigla: 'TRF5', tipo: 'Federal', estado: 'CE/AL/SE/PE/PB/RN' },
  trf6: { nome: 'Tribunal Regional Federal 6ª Região', sigla: 'TRF6', tipo: 'Federal', estado: 'MG' },
  // Justiça Estadual
  tjac: { nome: 'Tribunal de Justiça do Acre', sigla: 'TJAC', tipo: 'Estadual', estado: 'AC' },
  tjal: { nome: 'Tribunal de Justiça de Alagoas', sigla: 'TJAL', tipo: 'Estadual', estado: 'AL' },
  tjam: { nome: 'Tribunal de Justiça do Amazonas', sigla: 'TJAM', tipo: 'Estadual', estado: 'AM' },
  tjap: { nome: 'Tribunal de Justiça do Amapá', sigla: 'TJAP', tipo: 'Estadual', estado: 'AP' },
  tjba: { nome: 'Tribunal de Justiça da Bahia', sigla: 'TJBA', tipo: 'Estadual', estado: 'BA' },
  tjce: { nome: 'Tribunal de Justiça do Ceará', sigla: 'TJCE', tipo: 'Estadual', estado: 'CE' },
  tjdf: { nome: 'Tribunal de Justiça do Distrito Federal', sigla: 'TJDF', tipo: 'Estadual', estado: 'DF' },
  tjes: { nome: 'Tribunal de Justiça do Espírito Santo', sigla: 'TJES', tipo: 'Estadual', estado: 'ES' },
  tjgo: { nome: 'Tribunal de Justiça de Goiás', sigla: 'TJGO', tipo: 'Estadual', estado: 'GO' },
  tjma: { nome: 'Tribunal de Justiça do Maranhão', sigla: 'TJMA', tipo: 'Estadual', estado: 'MA' },
  tjmg: { nome: 'Tribunal de Justiça de Minas Gerais', sigla: 'TJMG', tipo: 'Estadual', estado: 'MG' },
  tjms: { nome: 'Tribunal de Justiça do Mato Grosso do Sul', sigla: 'TJMS', tipo: 'Estadual', estado: 'MS' },
  tjmt: { nome: 'Tribunal de Justiça do Mato Grosso', sigla: 'TJMT', tipo: 'Estadual', estado: 'MT' },
  tjpa: { nome: 'Tribunal de Justiça do Pará', sigla: 'TJPA', tipo: 'Estadual', estado: 'PA' },
  tjpb: { nome: 'Tribunal de Justiça da Paraíba', sigla: 'TJPB', tipo: 'Estadual', estado: 'PB' },
  tjpe: { nome: 'Tribunal de Justiça de Pernambuco', sigla: 'TJPE', tipo: 'Estadual', estado: 'PE' },
  tjpi: { nome: 'Tribunal de Justiça do Piauí', sigla: 'TJPI', tipo: 'Estadual', estado: 'PI' },
  tjpr: { nome: 'Tribunal de Justiça do Paraná', sigla: 'TJPR', tipo: 'Estadual', estado: 'PR' },
  tjrj: { nome: 'Tribunal de Justiça do Rio de Janeiro', sigla: 'TJRJ', tipo: 'Estadual', estado: 'RJ' },
  tjrn: { nome: 'Tribunal de Justiça do Rio Grande do Norte', sigla: 'TJRN', tipo: 'Estadual', estado: 'RN' },
  tjro: { nome: 'Tribunal de Justiça de Rondônia', sigla: 'TJRO', tipo: 'Estadual', estado: 'RO' },
  tjrr: { nome: 'Tribunal de Justiça de Roraima', sigla: 'TJRR', tipo: 'Estadual', estado: 'RR' },
  tjrs: { nome: 'Tribunal de Justiça do Rio Grande do Sul', sigla: 'TJRS', tipo: 'Estadual', estado: 'RS' },
  tjsc: { nome: 'Tribunal de Justiça de Santa Catarina', sigla: 'TJSC', tipo: 'Estadual', estado: 'SC' },
  tjse: { nome: 'Tribunal de Justiça de Sergipe', sigla: 'TJSE', tipo: 'Estadual', estado: 'SE' },
  tjsp: { nome: 'Tribunal de Justiça de São Paulo', sigla: 'TJSP', tipo: 'Estadual', estado: 'SP' },
  tjto: { nome: 'Tribunal de Justiça do Tocantins', sigla: 'TJTO', tipo: 'Estadual', estado: 'TO' },
  // Justiça do Trabalho
  trt1: { nome: 'TRT 1ª Região', sigla: 'TRT1', tipo: 'Trabalho', estado: 'RJ' },
  trt2: { nome: 'TRT 2ª Região', sigla: 'TRT2', tipo: 'Trabalho', estado: 'SP' },
  trt3: { nome: 'TRT 3ª Região', sigla: 'TRT3', tipo: 'Trabalho', estado: 'MG' },
  trt4: { nome: 'TRT 4ª Região', sigla: 'TRT4', tipo: 'Trabalho', estado: 'RS' },
  trt5: { nome: 'TRT 5ª Região', sigla: 'TRT5', tipo: 'Trabalho', estado: 'BA' },
  trt6: { nome: 'TRT 6ª Região', sigla: 'TRT6', tipo: 'Trabalho', estado: 'PE' },
  trt7: { nome: 'TRT 7ª Região', sigla: 'TRT7', tipo: 'Trabalho', estado: 'CE' },
  trt8: { nome: 'TRT 8ª Região', sigla: 'TRT8', tipo: 'Trabalho', estado: 'PA/AP' },
  trt9: { nome: 'TRT 9ª Região', sigla: 'TRT9', tipo: 'Trabalho', estado: 'PR' },
  trt10: { nome: 'TRT 10ª Região', sigla: 'TRT10', tipo: 'Trabalho', estado: 'DF/TO' },
  trt11: { nome: 'TRT 11ª Região', sigla: 'TRT11', tipo: 'Trabalho', estado: 'AM/RR' },
  trt12: { nome: 'TRT 12ª Região', sigla: 'TRT12', tipo: 'Trabalho', estado: 'SC' },
  trt13: { nome: 'TRT 13ª Região', sigla: 'TRT13', tipo: 'Trabalho', estado: 'PB' },
  trt14: { nome: 'TRT 14ª Região', sigla: 'TRT14', tipo: 'Trabalho', estado: 'RO/AC' },
  trt15: { nome: 'TRT 15ª Região', sigla: 'TRT15', tipo: 'Trabalho', estado: 'SP (interior)' },
  trt16: { nome: 'TRT 16ª Região', sigla: 'TRT16', tipo: 'Trabalho', estado: 'MA' },
  trt17: { nome: 'TRT 17ª Região', sigla: 'TRT17', tipo: 'Trabalho', estado: 'ES' },
  trt18: { nome: 'TRT 18ª Região', sigla: 'TRT18', tipo: 'Trabalho', estado: 'GO' },
  trt19: { nome: 'TRT 19ª Região', sigla: 'TRT19', tipo: 'Trabalho', estado: 'AL' },
  trt20: { nome: 'TRT 20ª Região', sigla: 'TRT20', tipo: 'Trabalho', estado: 'SE' },
  trt21: { nome: 'TRT 21ª Região', sigla: 'TRT21', tipo: 'Trabalho', estado: 'RN' },
  trt22: { nome: 'TRT 22ª Região', sigla: 'TRT22', tipo: 'Trabalho', estado: 'PI' },
  trt23: { nome: 'TRT 23ª Região', sigla: 'TRT23', tipo: 'Trabalho', estado: 'MT' },
  trt24: { nome: 'TRT 24ª Região', sigla: 'TRT24', tipo: 'Trabalho', estado: 'MS' },
  // Justiça Eleitoral
  tre_ac: { nome: 'TRE Acre', sigla: 'TRE-AC', tipo: 'Eleitoral', estado: 'AC' },
  tre_al: { nome: 'TRE Alagoas', sigla: 'TRE-AL', tipo: 'Eleitoral', estado: 'AL' },
  tre_am: { nome: 'TRE Amazonas', sigla: 'TRE-AM', tipo: 'Eleitoral', estado: 'AM' },
  tre_ap: { nome: 'TRE Amapá', sigla: 'TRE-AP', tipo: 'Eleitoral', estado: 'AP' },
  tre_ba: { nome: 'TRE Bahia', sigla: 'TRE-BA', tipo: 'Eleitoral', estado: 'BA' },
  tre_ce: { nome: 'TRE Ceará', sigla: 'TRE-CE', tipo: 'Eleitoral', estado: 'CE' },
  tre_df: { nome: 'TRE Distrito Federal', sigla: 'TRE-DF', tipo: 'Eleitoral', estado: 'DF' },
  tre_es: { nome: 'TRE Espírito Santo', sigla: 'TRE-ES', tipo: 'Eleitoral', estado: 'ES' },
  tre_go: { nome: 'TRE Goiás', sigla: 'TRE-GO', tipo: 'Eleitoral', estado: 'GO' },
  tre_ma: { nome: 'TRE Maranhão', sigla: 'TRE-MA', tipo: 'Eleitoral', estado: 'MA' },
  tre_mg: { nome: 'TRE Minas Gerais', sigla: 'TRE-MG', tipo: 'Eleitoral', estado: 'MG' },
  tre_ms: { nome: 'TRE Mato Grosso do Sul', sigla: 'TRE-MS', tipo: 'Eleitoral', estado: 'MS' },
  tre_mt: { nome: 'TRE Mato Grosso', sigla: 'TRE-MT', tipo: 'Eleitoral', estado: 'MT' },
  tre_pa: { nome: 'TRE Pará', sigla: 'TRE-PA', tipo: 'Eleitoral', estado: 'PA' },
  tre_pb: { nome: 'TRE Paraíba', sigla: 'TRE-PB', tipo: 'Eleitoral', estado: 'PB' },
  tre_pe: { nome: 'TRE Pernambuco', sigla: 'TRE-PE', tipo: 'Eleitoral', estado: 'PE' },
  tre_pi: { nome: 'TRE Piauí', sigla: 'TRE-PI', tipo: 'Eleitoral', estado: 'PI' },
  tre_pr: { nome: 'TRE Paraná', sigla: 'TRE-PR', tipo: 'Eleitoral', estado: 'PR' },
  tre_rj: { nome: 'TRE Rio de Janeiro', sigla: 'TRE-RJ', tipo: 'Eleitoral', estado: 'RJ' },
  tre_rn: { nome: 'TRE Rio Grande do Norte', sigla: 'TRE-RN', tipo: 'Eleitoral', estado: 'RN' },
  tre_ro: { nome: 'TRE Rondônia', sigla: 'TRE-RO', tipo: 'Eleitoral', estado: 'RO' },
  tre_rr: { nome: 'TRE Roraima', sigla: 'TRE-RR', tipo: 'Eleitoral', estado: 'RR' },
  tre_rs: { nome: 'TRE Rio Grande do Sul', sigla: 'TRE-RS', tipo: 'Eleitoral', estado: 'RS' },
  tre_sc: { nome: 'TRE Santa Catarina', sigla: 'TRE-SC', tipo: 'Eleitoral', estado: 'SC' },
  tre_se: { nome: 'TRE Sergipe', sigla: 'TRE-SE', tipo: 'Eleitoral', estado: 'SE' },
  tre_sp: { nome: 'TRE São Paulo', sigla: 'TRE-SP', tipo: 'Eleitoral', estado: 'SP' },
  tre_to: { nome: 'TRE Tocantins', sigla: 'TRE-TO', tipo: 'Eleitoral', estado: 'TO' },
  // Justiça Militar
  tjm_mg: { nome: 'TJM Minas Gerais', sigla: 'TJM-MG', tipo: 'Militar', estado: 'MG' },
  tjm_rs: { nome: 'TJM Rio Grande do Sul', sigla: 'TJM-RS', tipo: 'Militar', estado: 'RS' },
  tjm_sp: { nome: 'TJM São Paulo', sigla: 'TJM-SP', tipo: 'Militar', estado: 'SP' },
  cjf: { nome: 'Conselho da Justiça Federal', sigla: 'CJF', tipo: 'Federal', estado: 'DF' },
};

export const ESTADOS = [
  { sigla: 'AC', nome: 'Acre' }, { sigla: 'AL', nome: 'Alagoas' }, { sigla: 'AP', nome: 'Amapá' },
  { sigla: 'AM', nome: 'Amazonas' }, { sigla: 'BA', nome: 'Bahia' }, { sigla: 'CE', nome: 'Ceará' },
  { sigla: 'DF', nome: 'Distrito Federal' }, { sigla: 'ES', nome: 'Espírito Santo' }, { sigla: 'GO', nome: 'Goiás' },
  { sigla: 'MA', nome: 'Maranhão' }, { sigla: 'MT', nome: 'Mato Grosso' }, { sigla: 'MS', nome: 'Mato Grosso do Sul' },
  { sigla: 'MG', nome: 'Minas Gerais' }, { sigla: 'PA', nome: 'Pará' }, { sigla: 'PB', nome: 'Paraíba' },
  { sigla: 'PR', nome: 'Paraná' }, { sigla: 'PE', nome: 'Pernambuco' }, { sigla: 'PI', nome: 'Piauí' },
  { sigla: 'RJ', nome: 'Rio de Janeiro' }, { sigla: 'RN', nome: 'Rio Grande do Norte' }, { sigla: 'RS', nome: 'Rio Grande do Sul' },
  { sigla: 'RO', nome: 'Rondônia' }, { sigla: 'RR', nome: 'Roraima' }, { sigla: 'SC', nome: 'Santa Catarina' },
  { sigla: 'SP', nome: 'São Paulo' }, { sigla: 'SE', nome: 'Sergipe' }, { sigla: 'TO', nome: 'Tocantins' }
];

export async function searchByProcessNumber(numeroProcesso, tribunalKey) {
  const cleanNumber = numeroProcesso.replace(/\D/g, '');
  const body = { 
    query: { 
      match: { 
        numeroProcesso: cleanNumber 
      } 
    } 
  };

  try {
    const res = await fetch(`/api/datajud/${tribunalKey}`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify(body)
    });
    
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      let msg = `Erro ${res.status} no tribunal ${tribunalKey.toUpperCase()}`;
      if (errorData.error) {
        if (typeof errorData.error === 'string') {
          msg = errorData.error;
        } else if (errorData.error.reason) {
          msg = errorData.error.reason;
        } else {
          msg = JSON.stringify(errorData.error);
        }
      }
      throw new Error(msg);
    }
    return res.json();
  } catch (err) {
    if (err.name === 'TypeError' && err.message.toLowerCase().includes('fetch')) {
      throw new Error('⚠️ Busca indisponível no preview. Após o deploy, a busca funcionará normalmente. Teste em: https://api-publica.datajud.cnj.jus.br');
    }
    throw err;
  }
}

export async function searchByName(nome, tribunalKey) {
  const body = {
    size: 10,
    query: { 
      multi_match: { 
        query: nome, 
        fields: ['partes.nome', 'partes.documento'], 
        fuzziness: 'AUTO' 
      } 
    }
  };

  try {
    const res = await fetch(`/api/datajud/${tribunalKey}`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify(body)
    });
    
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      let msg = `Erro ${res.status} no tribunal ${tribunalKey}`;
      if (errorData.error) {
        if (typeof errorData.error === 'string') {
          msg = errorData.error;
        } else if (errorData.error.reason) {
          msg = errorData.error.reason;
        } else {
          msg = JSON.stringify(errorData.error);
        }
      }
      throw new Error(msg);
    }
    return res.json();
  } catch (err) {
    if (err.name === 'TypeError' && err.message.toLowerCase().includes('fetch')) {
      throw new Error('⚠️ Busca indisponível no preview. Após o deploy, a busca funcionará normalmente. Teste em: https://api-publica.datajud.cnj.jus.br');
    }
    throw err;
  }
}

export async function searchByEstado(query, estadoSigla) {
  const tribunaisDoEstado = Object.entries(TRIBUNAIS)
    .filter(([, t]) => t.estado.includes(estadoSigla))
    .map(([key]) => key);

  const resultados = await Promise.allSettled(
    tribunaisDoEstado.map(key => searchByProcessNumber(query, key))
  );

  return resultados
    .filter(r => r.status === 'fulfilled' && r.value?.hits?.hits?.length > 0)
    .flatMap(r => r.value.hits.hits.map(h => ({ ...h, _tribunal: h._index })));
}

export function formatProcessoParaIA(processo) {
  const s = processo._source || processo;
  const ultimosMovimentos = (s.movimentos || [])
    .slice(-5)
    .map(m => m.nome || m.descricao)
    .filter(Boolean)
    .join(', ');

  return `
Processo: ${s.numeroProcesso}
Tribunal: ${s.tribunal || s.siglaTribunal || 'N/A'}
Classe: ${s.classe?.nome || 'N/A'}
Assunto: ${(s.assuntos || []).map(a => a.nome).join(', ') || 'N/A'}
Grau: ${s.grau || 'N/A'}
Órgão Julgador: ${s.orgaoJulgador?.nome || 'N/A'}
Data de Ajuizamento: ${s.dataAjuizamento ? new Date(s.dataAjuizamento).toLocaleDateString('pt-BR') : 'N/A'}
Última Atualização: ${s.dataHoraUltimaAtualizacao ? new Date(s.dataHoraUltimaAtualizacao).toLocaleDateString('pt-BR') : 'N/A'}
Últimos Movimentos: ${ultimosMovimentos || 'Nenhum'}
Nível de Sigilo: ${s.nivelSigilo === 0 ? 'Público' : 'Sigiloso'}
`.trim();
}
