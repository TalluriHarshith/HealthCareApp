import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("YOUR_GEMINI_API_KEY"); // Free from Google

export async function getAIGuidance(cbcAnalysis) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const abnormalValuesText = cbcAnalysis.abnormalValues
    .map((v) => `${v.parameterName}: ${v.value} (${v.status})`)
    .join("\n");

  const prompt = `
    A patient has these abnormal CBC test results:
    ${abnormalValuesText}

    Provide:
    1. Simple explanation of what these mean
    2. Practical lifestyle recommendations
    3. When to see a doctor

    Keep it simple and reassuring. Do NOT diagnose.
  `;

  const result = await model.generateContent(prompt);
  return result.response.text();
}
