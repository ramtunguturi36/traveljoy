import { GoogleGenAI, Type, Schema } from "@google/genai";
import { User, Itinerary } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateTripItinerary = async (
  destination: string,
  days: number,
  budget: string,
  interests: string[]
): Promise<Itinerary | null> => {
  if (!apiKey) {
    console.error("API Key missing");
    return null;
  }

  const prompt = `Create a detailed ${days}-day travel itinerary for ${destination}. 
  Budget level: ${budget}. 
  Interests: ${interests.join(', ')}.
  Provide specific activities, approximate times, and location names.`;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      destination: { type: Type.STRING },
      title: { type: Type.STRING },
      days: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.NUMBER },
            title: { type: Type.STRING },
            activities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  time: { type: Type.STRING },
                  activity: { type: Type.STRING },
                  location: { type: Type.STRING },
                  notes: { type: Type.STRING },
                },
                required: ['time', 'activity', 'location'],
              },
            },
          },
          required: ['day', 'title', 'activities'],
        },
      },
    },
    required: ['destination', 'title', 'days'],
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: schema,
      },
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text) as Itinerary;
    }
    return null;
  } catch (error) {
    console.error("Error generating itinerary:", error);
    return null;
  }
};

export const checkCompatibility = async (user1: User, user2: User): Promise<{ score: number; analysis: string }> => {
    if (!apiKey) return { score: 0, analysis: "API Key missing" };

    const prompt = `Analyze the travel compatibility between these two users based on their profiles.
    
    User 1: ${JSON.stringify(user1)}
    User 2: ${JSON.stringify(user2)}
    
    Return a JSON object with a score (0-100) and a short analysis paragraph explanation.`;

    const schema: Schema = {
        type: Type.OBJECT,
        properties: {
            score: { type: Type.INTEGER },
            analysis: { type: Type.STRING }
        },
        required: ['score', 'analysis']
    };

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: schema
            }
        });

        const text = response.text;
        if(text) {
            return JSON.parse(text);
        }
        return { score: 0, analysis: "Failed to parse result." };
    } catch (e) {
        console.error(e);
        return { score: 0, analysis: "Error during compatibility check." };
    }
}