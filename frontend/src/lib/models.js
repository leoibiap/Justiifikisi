/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

const models = {
  flashLatest: {
    name: 'Gemini 3 Flash',
    version: '3.0',
    modelString: 'gemini-3-flash-preview',
    shortName: 'Flash'
  },
  flash3: {
    name: 'Gemini 3.1 Flash Lite',
    version: '3.1',
    modelString: 'gemini-3.1-flash-lite-preview',
    shortName: 'Lite'
  },
  pro3: {
    name: 'Gemini 3.1 Pro',
    version: '3.1',
    modelString: 'gemini-3.1-pro-preview',
    shortName: 'Pro'
  }
}

export const legacyMapping = {
  'flash': 'flashLatest',
  'pro': 'pro3'
}

export const getModelDef = (key) => {
  if (models[key]) return models[key];
  if (legacyMapping[key] && models[legacyMapping[key]]) return models[legacyMapping[key]];
  return models.flashLatest; // Default to flashLatest if unknown
}

export default models;
