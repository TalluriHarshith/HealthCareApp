import Tesseract from 'tesseract.js';
import * as FileSystem from 'expo-file-system';

/**
 * Extract text from image using Tesseract.js (FREE, No API Key needed!)
 */
export async function extractTextFromImage(imageUri) {
  try {
    console.log('Starting OCR...');
    
    const result = await Tesseract.recognize(
      imageUri,
      'eng',
      {
        logger: (m) => console.log('OCR Progress:', m.progress),
      }
    );

    console.log('OCR Complete');
    return result.data.text;
  } catch (error) {
    console.error('OCR Error:', error);
    throw new Error('Failed to extract text from image');
  }
}

/**
 * Parse CBC values from extracted text
 */
export function parseCBCValues(extractedText) {
  const text = extractedText.toLowerCase();

  const cbcPatterns = {
    hemoglobin: /hemoglobin|hb\s*[:|=]?\s*([\d.]+)/i,
    hematocrit: /hematocrit|hct\s*[:|=]?\s*([\d.]+)/i,
    rbc: /rbc|red blood cells\s*[:|=]?\s*([\d.]+)/i,
    wbc: /wbc|white blood cells\s*[:|=]?\s*([\d.]+)/i,
    platelets: /platelets|plt\s*[:|=]?\s*([\d.]+)/i,
    mcv: /mcv\s*[:|=]?\s*([\d.]+)/i,
  };

  const parsedData = {};

  Object.entries(cbcPatterns).forEach(([key, pattern]) => {
    const match = text.match(pattern);
    if (match && match[1]) {
      parsedData[key] = parseFloat(match[1]);
    }
  });

  return parsedData;
}