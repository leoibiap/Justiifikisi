/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

/**
 * Resizes an image file to ensure its dimensions are within specified limits.
 * Helpful for avoiding "image dimensions exceed max allowed size" errors in LLM APIs.
 * 
 * @param {File} file - The image file to resize.
 * @param {number} maxDimension - The maximum width or height allowed (e.g., 2000).
 * @returns {Promise<{data: string, mimeType: string}>} - Base64 data and mime type.
 */
export async function resizeImage(file, maxDimension = 2000) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Calculate new dimensions
        if (width > height) {
          if (width > maxDimension) {
            height = Math.round(height * (maxDimension / width));
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width = Math.round(width * (maxDimension / height));
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Get base64 string (removing the data URL prefix)
        const base64Content = canvas.toDataURL(file.type, 0.85).split(',')[1];
        resolve({
          data: base64Content,
          mimeType: file.type
        });
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
}

/**
 * Converts a non-image file (e.g., PDF) to base64 for LLM processing.
 * 
 * @param {File} file - The file to convert.
 * @returns {Promise<{data: string, mimeType: string}>}
 */
export async function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const base64String = reader.result.split(',')[1];
            resolve({
                data: base64String,
                mimeType: file.type
            });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}
