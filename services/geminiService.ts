
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const quizSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            question: {
                type: Type.STRING,
                description: 'The multiple-choice question.'
            },
            options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'An array of exactly 4 potential answers.'
            },
            correctOptionIndex: {
                type: Type.INTEGER,
                description: 'The 0-based index of the correct answer in the options array.'
            },
            explanation: {
                type: Type.STRING,
                description: 'A brief and clear explanation of why the correct answer is correct, referencing concepts from the source text.'
            }
        },
        required: ["question", "options", "correctOptionIndex", "explanation"],
    },
};


export const generateQuizFromText = async (text: string): Promise<QuizQuestion[]> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [{ text: `Generate MCQs from the following text: "${text}"` }]
            },
            config: {
                systemInstruction: "You are an expert biology tutor specializing in creating exam questions for the NEET (National Eligibility cum Entrance Test) in India. Your task is to generate a comprehensive set of multiple-choice questions (MCQs) based on the provided NCERT textbook content. Ensure the questions cover all key concepts, definitions, and important details within the text to aid in thorough understanding and memorization. The output must be a valid JSON array of objects, with each object containing exactly four options. Do not include any introductory text, markdown formatting, or any content outside the JSON structure.",
                responseMimeType: "application/json",
                responseSchema: quizSchema,
            }
        });

        const jsonText = response.text.trim();
        const parsedJson = JSON.parse(jsonText);
        
        // Basic validation
        if (!Array.isArray(parsedJson)) {
            throw new Error("AI response is not a JSON array.");
        }

        // Further validation for each question object
        const validatedQuestions = parsedJson.filter(q => 
            q.question && Array.isArray(q.options) && q.options.length === 4 && typeof q.correctOptionIndex === 'number' && q.explanation
        );
        
        if (validatedQuestions.length !== parsedJson.length) {
            console.warn("Some questions in the AI response were malformed and have been filtered out.");
        }
        
        return validatedQuestions;

    } catch (error) {
        console.error("Error generating quiz from Gemini API:", error);
        throw new Error("The AI failed to generate a valid quiz. This can happen with very complex or ambiguous text. Please try again.");
    }
};
