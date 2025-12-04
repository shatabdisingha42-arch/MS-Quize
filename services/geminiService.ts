import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Subject, Question } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      questionText: {
        type: Type.STRING,
        description: "The text of the question.",
      },
      options: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "A list of 4 possible answers.",
      },
      correctOptionIndex: {
        type: Type.INTEGER,
        description: "The index (0-3) of the correct answer in the options array.",
      },
    },
    required: ["questionText", "options", "correctOptionIndex"],
  },
};

export const generateQuestions = async (
  subject: Subject,
  level: number,
  count: number
): Promise<Question[]> => {
  
  // Adjust the prompt based on level
  let difficultyDescription = "";
  if (level < 100) difficultyDescription = "elementary school level, very basic";
  else if (level < 300) difficultyDescription = "middle school level";
  else if (level < 600) difficultyDescription = "high school level";
  else if (level < 800) difficultyDescription = "undergraduate university level";
  else difficultyDescription = "expert, PhD level, extremely challenging and obscure";

  const prompt = `
    Generate ${count} multiple-choice quiz questions for the subject: "${subject}".
    The difficulty level is ${level} out of 1000.
    Context for difficulty: ${difficultyDescription}.
    
    Ensure:
    1. Each question has exactly 4 options.
    2. The correct answer index is accurate.
    3. Questions are diverse within the subject.
    4. Questions are factually correct.
    
    Return the output strictly as a JSON array.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7, // Some creativity, but mostly factual
      },
    });

    const rawData = JSON.parse(response.text || "[]");
    
    // Map to our internal Question type
    return rawData.map((item: any, index: number) => ({
      id: index,
      text: item.questionText,
      options: item.options,
      correctAnswerIndex: item.correctOptionIndex
    }));

  } catch (error) {
    console.error("Gemini generation error:", error);
    throw new Error("Failed to generate quiz questions. Please try again.");
  }
};