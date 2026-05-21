import { useState, useEffect, useRef } from 'react';
import useStore from '../lib/store';
import { addNotification, importProcessData } from '../lib/actions';
import { 
  TRIBUNAIS, 
  ESTADOS, 
  searchByProcessNumber, 
  searchByName, 
  searchByEstado, 
  formatProcessoParaIA 
} from '../lib/datajud';

// Utility for court grouping
const getTribunalGroups = () => {
  const groups = {
    'Superior': [],
    'Federal': [],
    'Estadual': [],
    'Trabalho': [],
    'Eleitoral': [],
    'Militar': []
  };
  Object.entries(TRIBUNAIS).forEach(([key, t]) => {
    if (groups[t.tipo]) groups[t.tipo].push({ key, ...t });
  });
  return groups;
};

export default function ProcessSearch() {
  const [activeTab, setActiveTab] = useState('numero');
  const [query, setQuery] = useState('');
  const [tribunalKey, setTribunalKey] = useState('tjsp');
  const [estadoSigla, setEstadoSigla] = useState('SP');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const [aiSummaries, setAiSummaries] = useState({}); // id -> text
  const [isSummarizing, setIsSummarizing] = useState({}); // id -> bool
  
  // Voice Search State
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'pt-BR';

      recognitionRef.current.onresult = (event) => {
        const currentTranscript = Array.from(event.results)
          .map(result => result[0])
          .map(result => result.transcript)
          .join('');
        
        setTranscript(currentTranscript);
        setQuery(currentTranscript);

        if (event.results[0].isFinal) {
          setIsListening(false);
          handleSearch();
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscript('');
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!query) return;

    setIsSearching(true);
    setError(null);
    setResults([]);

    try {
      let data;
      if (activeTab === 'numero') {
        data = await searchByProcessNumber(query, tribunalKey);
        setResults(data.hits?.hits || []);
      } else if (activeTab === 'nome') {
        data = await searchByName(query, tribunalKey);
        setResults(data.hits?.hits || []);
      } else if (activeTab === 'estado') {
        data = await searchByEstado(query, estadoSigla);
        setResults(data || []);
      }
      
      if ((data.hits?.total?.value === 0 || (Array.isArray(data) && data.length === 0))) {
        setError('Nenhum processo encontrado. Tente ajustar os termos ou o tribunal.');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Erro ao realizar busca. Verifique sua conexão ou tente novamente mais tarde.');
    } finally {
      setIsSearching(false);
    }
  };

  const generateSummary = async (processo, id) => {
    if (aiSummaries[id]) return;
    
    setIsSummarizing(prev => ({ ...prev, [id]: true }));
    try {
      const text = formatProcessoParaIA(processo);
      if (window.generateAISummary) {
        const summary = await window.generateAISummary(text);
        setAiSummaries(prev => ({ ...prev, [id]: summary }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSummarizing(prev => ({ ...prev, [id]: false }));
    }
  };

  const tribunalGroups = getTribunalGroups();

  const getBadgeColor = (tipo) => {
    switch (tipo) {
      case 'Superior': return 'bg-purple-100 text-purple-700';
      case 'Federal': return 'bg-blue-100 text-blue-700';
      case 'Estadual': return 'bg-green-100 text-green-700';
      case 'Trabalho': return 'bg-orange-100 text-orange-700';
      case 'Eleitoral': return 'bg-red-100 text-red-700';
      case 'Militar': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="process-search-v2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-gray-100 bg-gray-50/50">
        {[
          { id: 'numero', label: 'Por Número', icon: 'tag' },
          { id: 'nome', label: 'Por Nome', icon: 'person' },
          { id: 'estado', label: 'Por Estado', icon: 'map' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setError(null); setResults([]); }}
            className={`flex-1 flex items-center justify-center gap-2 py-4 px-2 text-sm font-medium transition-all ${
              activeTab === tab.id 
                ? 'text-primary bg-white border-b-2 border-primary' 
                : 'text-gray-500 hover:text-primary hover:bg-gray-50'
            }`}
          >
            <span className="icon text-lg">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Input & Voice */}
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder={activeTab === 'numero' ? "0000000-00.0000.0.00.0000" : "Nome da parte ou CPF/CNPJ"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              />
              <button
                type="button"
                onClick={toggleListening}
                className={`absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full transition-all ${
                  isListening ? 'bg-red-500 text-white animate-pulse' : 'text-gray-400 hover:bg-gray-100'
                }`}
                title="Pesquisa por voz"
              >
                <span className="icon">{isListening ? 'mic' : 'mic_none'}</span>
              </button>
            </div>

            {/* Tribunal Selector */}
            {activeTab !== 'estado' && (
              <div className="w-full md:w-64">
                <select
                  value={tribunalKey}
                  onChange={(e) => {
                    const val = e.target.value;
                    setTribunalKey(val);
                    useStore.setState(state => { state.processSearchTribunal = val; });
                  }}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none bg-white"
                >
                  {Object.entries(tribunalGroups).map(([group, list]) => (
                    <optgroup key={group} label={group}>
                      {list.map(t => (
                        <option key={t.key} value={t.key}>{t.sigla} - {t.nome.substring(0, 30)}...</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            )}

            {/* Estado Selector */}
            {activeTab === 'estado' && (
              <div className="w-full md:w-48">
                <select
                  value={estadoSigla}
                  onChange={(e) => setEstadoSigla(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none bg-white"
                >
                  {ESTADOS.map(est => (
                    <option key={est.sigla} value={est.sigla}>{est.nome}</option>
                  ))}
                </select>
              </div>
            )}

            <button
              type="submit"
              disabled={isSearching || !query}
              className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:brightness-110 active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              <span className="icon">{isSearching ? 'sync' : 'search'}</span>
              {isSearching ? 'Buscando...' : 'Pesquisar'}
            </button>
          </div>
          
          {isListening && (
            <div className="text-sm text-red-500 flex items-center gap-2 animate-pulse mt-2">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              Ouvindo... {transcript && <span className="text-gray-600 italic">"{transcript}"</span>}
            </div>
          )}
        </form>

        {/* Status Messages */}
        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-100 text-red-700 rounded-lg flex items-center gap-3">
            <span className="icon">error_outline</span>
            <div className="flex-1">
              <p>{error}</p>
              <button 
                onClick={handleSearch}
                className="text-sm font-bold underline mt-1 block"
              >
                Tentar novamente
              </button>
            </div>
          </div>
        )}

        {/* Results */}
        <div className="mt-8 space-y-6">
          {results.map((hit, idx) => {
            const source = hit._source || hit;
            const id = hit._id || idx;
            const movements = (source.movimentos || []).slice(-3).reverse();
            
            return (
              <div key={id} className="bg-gray-50 border border-gray-100 rounded-xl overflow-hidden animate-fade-in">
                <div className="p-5">
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getBadgeColor(TRIBUNAIS[source.siglaTribunal?.toLowerCase() || tribunalKey]?.tipo || 'Superior')}`}>
                          {source.siglaTribunal || tribunalKey}
                        </span>
                        <h4 className="text-lg font-bold text-gray-800">{source.numeroProcesso}</h4>
                      </div>
                      <p className="text-sm text-gray-600">{source.classe?.nome || 'Classe não informada'}</p>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => generateSummary(source, id)}
                        disabled={isSummarizing[id]}
                        className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold border border-primary/20 hover:bg-primary hover:text-white transition-all flex items-center gap-2"
                      >
                        <span className="icon text-lg">psychology</span>
                        {isSummarizing[id] ? 'Analisando...' : (aiSummaries[id] ? 'Resumo Pronto' : 'Resumo IA')}
                      </button>

                      <button
                        onClick={() => {
                          useStore.setState(state => { state.processSearchResult = source; });
                          importProcessData();
                        }}
                        className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-bold border border-gray-200 hover:bg-gray-200 transition-all flex items-center gap-2"
                      >
                        <span className="icon text-lg">file_download</span>
                        Importar
                      </button>
                    </div>
                  </div>

                  {/* AI Summary Card */}
                  {aiSummaries[id] && (
                    <div className="mb-6 animate-slide-up">
                      <div className="bg-gradient-to-br from-[#f8f5e6] to-white border-2 border-primary/30 p-5 rounded-xl shadow-inner">
                        <div className="flex items-center gap-2 mb-3 text-primary">
                          <span className="text-xl">⚖️</span>
                          <h5 className="font-bold uppercase tracking-wider text-xs">Análise por IA Justifikisi</h5>
                        </div>
                        <div className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
                          {aiSummaries[id]}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                    <div className="space-y-2">
                      <p><strong>Assunto:</strong> {(source.assuntos || []).map(a => a.nome).join(', ') || 'N/A'}</p>
                      <p><strong>Órgão Julgador:</strong> {source.orgaoJulgador?.nome || 'N/A'}</p>
                      <p><strong>Grau:</strong> {source.grau || '1º Grau'}</p>
                    </div>
                    <div className="space-y-2">
                      <p><strong>Data de Ajuizamento:</strong> {source.dataAjuizamento ? new Date(source.dataAjuizamento).toLocaleDateString('pt-BR') : 'N/A'}</p>
                      <p><strong>Última Atualização:</strong> {source.dataHoraUltimaAtualizacao ? new Date(source.dataHoraUltimaAtualizacao).toLocaleDateString('pt-BR') : 'N/A'}</p>
                      <p><strong>Nível de Sigilo:</strong> {source.nivelSigilo === 0 ? 'Público' : 'Sigiloso'}</p>
                    </div>
                  </div>

                  {/* Movements */}
                  <div className="mt-5 pt-5 border-t border-gray-200">
                    <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Últimas Movimentações</h5>
                    <div className="space-y-3">
                      {movements.map((m, mIdx) => (
                        <div key={mIdx} className="flex gap-3">
                          <div className="mt-1.5 w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
                          <div>
                            <p className="text-xs font-bold text-gray-500">
                              {m.dataHora ? new Date(m.dataHora).toLocaleDateString('pt-BR') : 'Data N/A'}
                            </p>
                            <p className="text-sm text-gray-700">{m.nome || m.descricao}</p>
                          </div>
                        </div>
                      ))}
                      {movements.length === 0 && <p className="text-sm text-gray-400 italic">Nenhum movimento registrado recentemente.</p>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
