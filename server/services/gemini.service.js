import { GoogleGenAI } from "@google/genai";

export const askAi = async (messages) => {
    try {

        console.log("GEMINI_API_KEY =>", process.env.GEMINI_API_KEY);

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY,
        });

        if (!messages || !Array.isArray(messages) || messages.length === 0) {
            throw new Error("Messages array is empty.");
        }

        const prompt = messages
            .map((msg) => `${msg.role.toUpperCase()}:\n${msg.content}`)
            .join("\n\n");

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        console.log(response);

        return response.text;

    } catch (error) {
        console.error(error);
        throw error;
    }
};