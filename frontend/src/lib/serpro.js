/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

/**
 * Cria uma mensagem de erro detalhada a partir de uma resposta de API.
 * @param {Response} response O objeto de resposta da fetch.
 * @param {string} context Uma string de contexto.
 * @returns {Promise<Error>} Um objeto de erro com uma mensagem amigável.
 */
async function createApiError(response, context) {
    let errorMessage = `Erro ao ${context}: ${response.status} ${response.statusText}`;
    const responseBodyText = await response.text();

    if (responseBodyText.trim().toLowerCase().startsWith('<!doctype html')) {
        return new Error('O serviço de verificação de CNPJ está temporariamente indisponível devido a uma falha no proxy. Por favor, tente novamente mais tarde.');
    }

    try {
        const errorBody = JSON.parse(responseBodyText);
        errorMessage = errorBody.message || errorBody.title || JSON.stringify(errorBody);
    } catch (e) {
        if (responseBodyText) {
            errorMessage = responseBodyText.substring(0, 150); // Limita o tamanho do erro
        }
    }

    if (response.status === 404) {
      errorMessage = 'CNPJ não encontrado na base de dados da Receita Federal.';
    } else if (response.status === 401) {
      errorMessage = 'Acesso não autorizado. As credenciais da API podem ser inválidas ou ter expirado.';
    } else if (response.status >= 500) {
      errorMessage = `O serviço de consulta de CNPJ está indisponível no momento (Erro ${response.status}). Tente novamente mais tarde.`;
    }

    return new Error(errorMessage);
}


/**
 * Consulta um CNPJ através da API do Serpro usando o backend como proxy.
 * @param {string} cnpj O número do CNPJ para consultar.
 * @param {string} type O tipo de consulta ('basica', 'qsa', 'empresa').
 * @returns {Promise<object>} Os dados do CNPJ.
 */
export async function consultarCnpj(cnpj, type = 'basica') {
    const cleanedCnpj = cnpj.replace(/\D/g, '');

    let response;
    try {
        response = await fetch('/api/serpro', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                cnpj: cleanedCnpj,
                type
            })
        });
    } catch (networkError) {
        console.error('[Serpro CNPJ] Network Error:', networkError);
        throw new Error('Falha na rede ao consultar o CNPJ. Verifique sua conexão com a internet.');
    }

    if (!response.ok) {
        const error = await createApiError(response, `consultar CNPJ (${cleanedCnpj})`);
        console.error('[Serpro CNPJ] API Error:', error.message);
        throw error;
    }

    try {
        const text = await response.text();
        return JSON.parse(text);
    } catch (parseError) {
        console.error('[Serpro CNPJ] JSON Parse Error:', parseError);
        throw new Error('Falha ao processar a resposta da API de consulta de CNPJ.');
    }
}