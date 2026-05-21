/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { limitFunction } from 'p-limit';
import { GoogleGenAI } from "@google/genai";

const retryWithBackoff = async (fn, { retries = 3, initialDelay = 1000 } = {}) => {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const isQuota = err.status === 429 || (err.message && err.message.includes('429')) || (err.message && err.message.includes('quota'));
      const isOverloaded = err.message && (err.message.includes('overloaded') || err.message.includes('high demand'));
      
      if (!isQuota && !isOverloaded && err.status !== 503 && err.status !== 500) {
        throw err;
      }
      
      if (attempt === retries - 1) throw err;
      const delay = Math.pow(2, attempt) * initialDelay + (Math.random() * 1000);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
};

const textGenLimiter = limitFunction(
  async ({
    model: requestedModel,
    systemInstruction,
    contents,
    temperature,
    searchJurisprudence,
    onChunk,
  }) => {
    const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Chave API não configurada.");
    }

    const ai = new GoogleGenAI({ apiKey });
    const modelsToTry = [
      "gemini-3-flash-preview", 
      "gemini-3.1-flash-lite-preview", 
      "gemini-3.1-pro-preview",
      "gemini-flash-latest"
    ];
    
    const fallbackSequence = [...new Set([requestedModel, ...modelsToTry].filter(Boolean))];
    let fullText = "";
    let lastError = null;

    for (const modelString of fallbackSequence) {
      try {
        const stream = await retryWithBackoff(() => ai.models.generateContentStream({
          model: modelString,
          contents,
          config: {
            systemInstruction,
            temperature,
            tools: searchJurisprudence ? [{ googleSearch: {} }] : undefined,
            toolConfig: searchJurisprudence ? { includeServerSideToolInvocations: true } : undefined,
          },
        }), { retries: 2 });

        let lastChunk = null;
        for await (const chunk of stream) {
          if (chunk.text) {
            fullText += chunk.text;
            if (onChunk) {
              onChunk(fullText);
            }
          }
          lastChunk = chunk;
        }
        
        return lastChunk || { text: fullText };
      } catch (err) {
        console.error(`[Gemini Client - ${modelString}]:`, err);
        lastError = err;
        
        // Check if error is recoverable for fallback
        const isQuota = err.status === 429 || (err.message && err.message.includes('429'));
        const isBlocked = err.status === 400 && err.message && err.message.includes('SAFETY');
        
        if (isBlocked) {
            // If one model blocks for safety, others might too, but we try anyway or abort
            continue;
        }
        
        // Continue to next model in sequence
        continue;
      }
    }

    throw lastError || new Error("Falha ao gerar conteúdo com todos os modelos disponíveis.");
  },
  { concurrency: 5 }
);

export const llmGen = textGenLimiter;

export async function generateProcessSummary(processoTexto) {
  const prompt = `
Você é o JUSTIFIKISI, assistente jurídico de IA. Analise o processo abaixo e forneça:
1. 📋 RESUMO: Um resumo claro e objetivo do processo em 2-3 frases
2. 📊 ESTADO ATUAL: Qual é a situação atual do processo com base nos últimos movimentos
3. ⚖️ O QUE O JUSTIFIKISI PODE FAZER: Liste 2-3 serviços específicos do Justifikisi que podem ajudar neste caso (ex: "Elaborar recurso de apelação", "Preparar petição de cumprimento de sentença", "Redigir memorial descritivo", etc.)

Dados do processo:
${processoTexto}

Responda em português, de forma profissional mas acessível.
`.trim();

  try {
    const result = await llmGen({
      model: "gemini-3-flash-preview",
      systemInstruction: "Você é um advogado brasileiro experiente e assistente jurídico de IA chamado JUSTIFIKISI.",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      temperature: 0.7
    });
    return result.text;
  } catch (err) {
    console.error("Erro ao gerar resumo IA:", err);
    return "Não foi possível gerar o resumo automático para este processo no momento.";
  }
}

// Expose to window for global access
if (typeof window !== 'undefined') {
  window.generateAISummary = generateProcessSummary;
}
