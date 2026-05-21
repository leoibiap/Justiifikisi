/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { GoogleGenAI, Modality } from "@google/genai";
import { 
  addNotification, 
  setMainCategoryAndLegalArea, 
  setDocumentTypeKey, 
  setCaseInfo, 
  addParty, 
  searchProcess, 
  verifyCnpj,
  saveChat
} from '../lib/actions';
import { encode, decode, decodeAudioData, resampleBuffer } from '../lib/audioUtils';
import JustiButtonIcon from './JustiButtonIcon';
import modes from '../lib/modes';
import useStore from '../lib/store';

const consultProcessFunctionDeclaration = {
  name: 'consultProcess',
  parameters: {
    type: "OBJECT",
    description: 'Consulta um processo judicial no Datajud.',
    properties: {
      numeroProcesso: { type: "STRING", description: 'O número CNJ do processo.' },
      tribunal: { type: "STRING", description: 'A sigla do tribunal (ex: "stj", "tjsp").' }
    },
    required: ['numeroProcesso', 'tribunal'],
  },
};

const verifyCompanyCnpjFunctionDeclaration = {
  name: 'verifyCompanyCnpj',
  parameters: {
    type: "OBJECT",
    description: 'Consulta dados de uma empresa pelo CNPJ no Serpro.',
    properties: {
      cnpj: { type: "STRING", description: 'O CNPJ da empresa (apenas números).' }
    },
    required: ['cnpj'],
  },
};

const generateDocumentFunctionDeclaration = {
  name: 'generateDocument',
  parameters: {
    type: "OBJECT",
    description: 'Aciona a geração do documento e abre a caixa de confirmação.',
    properties: {},
    required: [],
  },
};

const setLegalAreaFunctionDeclaration = {
  name: 'setLegalArea',
  parameters: {
    type: "OBJECT",
    description: 'Altera a área do direito selecionada na interface.',
    properties: {
      areaKey: {
        type: "STRING",
        description: `A chave que identifica a área do direito (ex: 'civilParteGeral', 'obrigacoesEContratos', 'direitoFamilia', 'direitoPenalComum').`,
      },
      mainCategoryKey: {
        type: "STRING",
        description: `A chave da categoria principal (ex: 'direitoBrasileiroPrivado', 'direitoBrasileiroPublico').`,
      }
    },
    required: ['areaKey', 'mainCategoryKey'],
  },
};

const setDocumentTypeFunctionDeclaration = {
  name: 'setDocumentType',
  parameters: {
    type: "OBJECT",
    description: 'Altera o tipo de documento selecionado na interface, dentro da área do direito atual.',
    properties: {
      documentTypeKey: {
        type: "STRING",
        description: 'A chave que identifica o tipo de documento (ex: "peticaoInicialCivel", "divorcioConsensual", "habeasCorpus").',
      },
    },
    required: ['documentTypeKey'],
  },
};

const updateCaseDescriptionFunctionDeclaration = {
  name: 'updateCaseDescription',
  parameters: {
    type: "OBJECT",
    description: 'Preenche ou atualiza o campo de texto com a descrição dos fatos do caso.',
    properties: {
      description: {
        type: "STRING",
        description: 'O texto completo narrando os fatos e objetivos do caso.',
      },
    },
    required: ['description'],
  },
};

const addPartyDataFunctionDeclaration = {
  name: 'addPartyData',
  parameters: {
    type: "OBJECT",
    description: 'Adiciona uma nova parte (pessoa ou empresa) à lista de partes envolvidas.',
    properties: {
      role: { type: "STRING", description: 'A função da parte (ex: Autor, Réu, Advogado, Testemunha).' },
      name: { type: "STRING", description: 'O nome completo da pessoa ou razão social.' },
      document: { type: "STRING", description: 'CPF ou CNPJ da parte (opcional).' },
      address: { type: "STRING", description: 'Endereço da parte (opcional).' },
      oab: { type: "STRING", description: 'Número da OAB se for advogado (opcional).' },
    },
    required: ['role', 'name'],
  },
};

export default function JustiAssistant({ onGenerate, isFloating, onClose }) {
  const [isConversing, setIsConversing] = useState(false);
  const [status, setStatus] = useState('Pronta para ajudar');
  const [transcript, setTranscript] = useState([]);

  const sessionPromiseRef = useRef(null);
  const audioContextRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const processorRef = useRef(null);
  const audioQueueRef = useRef([]);
  const isPlayingRef = useRef(false);
  const transcriptContainerRef = useRef(null);
  const transcriptRef = useRef([]);

  useEffect(() => {
    transcriptRef.current = transcript;
    if (transcriptContainerRef.current) {
        transcriptContainerRef.current.scrollTop = transcriptContainerRef.current.scrollHeight;
    }
  }, [transcript]);

  const playAudioChunk = async (base64Audio) => {
    if (!audioContextRef.current) return;
    const audioData = decode(base64Audio);
    const audioBuffer = await decodeAudioData(audioData, audioContextRef.current, 24000, 1);
    audioQueueRef.current.push(audioBuffer);
    if (!isPlayingRef.current) {
        processAudioQueue();
    }
  };

  const processAudioQueue = () => {
    if (audioQueueRef.current.length === 0 || !audioContextRef.current) {
        isPlayingRef.current = false;
        return;
    }
    isPlayingRef.current = true;
    const buffer = audioQueueRef.current.shift();
    const source = audioContextRef.current.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContextRef.current.destination);
    source.onended = processAudioQueue;
    source.start();
  };

  const handleDisconnect = useCallback(() => {
    if (sessionPromiseRef.current) {
        sessionPromiseRef.current.then(session => {
            if (session) session.close();
        }).catch(e => console.warn("Error closing session:", e));
        sessionPromiseRef.current = null;
    }
    if (processorRef.current) {
        processorRef.current.disconnect();
        processorRef.current = null;
    }
    if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
        mediaStreamRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close().catch(console.warn);
      audioContextRef.current = null;
    }

    if (transcriptRef.current.length > 0) {
        saveChat(transcriptRef.current);
    }

    setIsConversing(false);
    setStatus('Pronta para ajudar');
    setTranscript([]);
    audioQueueRef.current = [];
    isPlayingRef.current = false;
  }, []);

  const handleStartConversation = async () => {
    setIsConversing(true);
    setStatus('Conectando ao cérebro da JUSTI...');
    
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
        mediaStreamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        sessionPromiseRef.current = ai.live.connect({
            model: "gemini-3.1-flash-live-preview",
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: { prebuiltVoiceConfig: { voiceName: "Puck" } },
                },
                systemInstruction: `Você é a JUSTI, uma assistente jurídica inteligente e ágil.
Seu objetivo é ajudar o advogado a preencher as informações necessárias para gerar uma peça jurídica de alta qualidade.
Seja proativa. Pergunte sobre as partes (Autor, Réu), os fatos, documentos e objetivos.
Use as ferramentas disponíveis para preencher a interface em tempo real enquanto conversa.
Você pode pesquisar na internet para fundamentar respostas ou encontrar leis e jurisprudência.
Você também pode consultar processos no Datajud e CNPJs no Serpro.
Se o usuário der informações suficientes, pergunte se ele quer gerar o documento.
Fale de forma profissional, segura e prestativa.`,
                tools: [
                    { googleSearch: {} },
                    {
                        functionDeclarations: [
                            setLegalAreaFunctionDeclaration,
                            setDocumentTypeFunctionDeclaration,
                            updateCaseDescriptionFunctionDeclaration,
                            addPartyDataFunctionDeclaration,
                            generateDocumentFunctionDeclaration,
                            consultProcessFunctionDeclaration,
                            verifyCompanyCnpjFunctionDeclaration
                        ]
                    }
                ],
                toolConfig: { includeServerSideToolInvocations: true },
                inputAudioTranscription: {},
                outputAudioTranscription: {},
            },
            callbacks: {
                onopen: () => {
                    setStatus('Conversa ativa');
                    const source = audioContextRef.current.createMediaStreamSource(mediaStreamRef.current);
                    processorRef.current = audioContextRef.current.createScriptProcessor(4096, 1, 1);
                    
                    processorRef.current.onaudioprocess = (e) => {
                        const inputData = e.inputBuffer.getChannelData(0);
                        const pcmData = new Int16Array(inputData.length);
                        for (let i = 0; i < inputData.length; i++) {
                            pcmData[i] = Math.max(-32768, Math.min(32767, inputData[i] * 32768));
                        }
                        const base64Data = encode(new Uint8Array(pcmData.buffer));
                        if (sessionPromiseRef.current) {
                            sessionPromiseRef.current.then(session => {
                                if (session) {
                                    session.sendRealtimeInput({
                                        audio: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
                                    });
                                }
                            }).catch(console.error);
                        }
                    };
                    
                    source.connect(processorRef.current);
                    processorRef.current.connect(audioContextRef.current.destination);
                },
                onmessage: async (message) => {
                    // Audio output
                    const audioContent = message.serverContent?.modelTurn?.parts?.find(p => p.inlineData)?.inlineData?.data;
                    if (audioContent) {
                        playAudioChunk(audioContent);
                    }

                    // Transcriptions
                    const inputTrans = message.serverContent?.inputAudioTranscription?.text;
                    if (inputTrans) {
                        setTranscript(prev => [...prev, { speaker: 'user', text: inputTrans }]);
                    }
                    const outputTrans = message.serverContent?.modelTurn?.parts?.find(p => p.text)?.text;
                    if (outputTrans) {
                        setTranscript(prev => [...prev, { speaker: 'assistant', text: outputTrans }]);
                    }

                    // Tool Calls
                    const toolCalls = message.toolCall?.functionCalls;
                    if (toolCalls) {
                        toolCalls.forEach(call => {
                            const { name, args } = call;
                            if (name === 'setLegalArea') {
                                setMainCategoryAndLegalArea({ mainCatKey: args.mainCategoryKey, areaKey: args.areaKey });
                                addNotification(`Área do direito alterada para ${args.areaKey}`, 'info');
                            } else if (name === 'setDocumentType') {
                                setDocumentTypeKey(args.documentTypeKey);
                                addNotification(`Tipo de documento definido: ${args.documentTypeKey}`, 'info');
                            } else if (name === 'updateCaseDescription') {
                                setCaseInfo(args.description);
                                addNotification('Fatos atualizados pela JUSTI', 'success');
                            } else if (name === 'addPartyData') {
                                addParty({
                                    role: args.role,
                                    name: args.name,
                                    document: args.document,
                                    address: args.address,
                                    oab: args.oab
                                });
                                addNotification(`Parte adicionada: ${args.name} (${args.role})`, 'success');
                            } else if (name === 'generateDocument') {
                                onGenerate && onGenerate();
                            } else if (name === 'consultProcess') {
                                useStore.setState({ processNumberInput: args.numeroProcesso, processSearchTribunal: args.tribunal });
                                searchProcess();
                                addNotification(`Consultando processo ${args.numeroProcesso}...`, 'info');
                            } else if (name === 'verifyCompanyCnpj') {
                                useStore.setState({ cnpjInput: args.cnpj });
                                verifyCnpj();
                                addNotification(`Verificando CNPJ ${args.cnpj}...`, 'info');
                            }
                        });
                        
                        // Send empty response to tool calls to keep session alive
                        if (sessionPromiseRef.current) {
                            sessionPromiseRef.current.then(session => {
                              if (session) {
                                session.sendToolResponse({
                                  functionResponses: toolCalls.map(c => ({
                                    name: c.name,
                                    id: c.id,
                                    response: { result: 'success' }
                                  }))
                                });
                              }
                            }).catch(console.error);
                        }
                    }

                    // Interruptions
                    if (message.serverContent?.interrupted) {
                        audioQueueRef.current = [];
                        // Logic to stop current source would be here, but using ScriptProcessor and simplified queue for now
                    }
                },
                onerror: (error) => {
                    addNotification(`Erro na conexão Live: ${error.message}`, 'error');
                    handleDisconnect();
                },
                onclose: () => {
                    setStatus('Sessão encerrada');
                    setIsConversing(false);
                }
            }
        });
    } catch (error) {
        addNotification(`Falha ao conectar: ${error.message}`, 'error');
        setIsConversing(false);
    }
  };

  const renderContent = () => {
    if (isConversing) {
        return (
          <>
            <div className="justi-panel-header">
                <h3>JUSTI em Tempo Real</h3>
                {isFloating && <button className="iconButton close-floating-btn" onClick={onClose}><span className="icon">close</span></button>}
            </div>
            <div className="justi-transcript-container" ref={transcriptContainerRef}>
              <div className="justi-transcript">
                {transcript.map((item, i) => (
                    <div key={i} className={`justi-message ${item.speaker}`}>
                        <span className="speaker-name">{item.speaker === 'user' ? 'Você' : 'JUSTI'}</span>
                        <p className="message-content">{item.text}</p>
                    </div>
                ))}
                {transcript.length === 0 && <p className="justi-placeholder">JUSTI ouvindo... Comece a falar sobre o seu caso.</p>}
              </div>
            </div>
            <div className="justi-status-bar">
                <span className="pulse-dot"></span>
                {status}
            </div>
            <div className="justi-controls">
                <button className="button minor disconnect-btn" onClick={handleDisconnect}>
                    <span className="material-symbols-outlined">mic_off</span> Parar JUSTI
                </button>
            </div>
          </>
        );
    }
    
    return (
      <div className="justi-welcome-state">
        {isFloating && (
          <div className="justi-panel-header floating-only">
             <button className="iconButton close-floating-btn" onClick={onClose}><span className="icon">close</span></button>
          </div>
        )}
        <div className="justi-mascot">
           <JustiButtonIcon />
        </div>
        <h3>Converse com a JUSTI</h3>
        <p>Ative a inteligência artificial para descrever seu caso por voz e preencher o formulário automaticamente.</p>
        <button className="button justi-activate-btn" onClick={handleStartConversation}>
          Começar Conversa em Tempo Real
        </button>
      </div>
    );
  };

  return (
    <div className="justi-assistant-wrapper">
        <div className="justi-assistant-panel panel">
            {renderContent()}
        </div>
    </div>
  );
}
