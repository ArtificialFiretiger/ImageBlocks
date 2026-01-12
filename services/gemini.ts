
import { GoogleGenAI, Type } from "@google/genai";
import { incrementTokenUsage } from "./storage";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const enhancePrompt = async (currentPrompt: string, referenceImageBase64?: string): Promise<string> => {
  if (!currentPrompt.trim() && !referenceImageBase64) return "";

  try {
    const parts: any[] = [];

    if (referenceImageBase64) {
      const match = referenceImageBase64.match(/^data:(.*?);base64,(.*)$/);
      if (match) {
        parts.push({
          inlineData: {
            mimeType: match[1],
            data: match[2]
          }
        });
      }
    }

    const instructions = `You are an expert AI art prompt engineer. Optimize the following prompt for a high-quality image generation model. 
      Make it descriptive, adding details about lighting, composition, texture, and mood. 
      ${referenceImageBase64 ? "Take the provided image into account as a visual reference." : ""}
      Keep it fluid natural language or comma-separated. 
      RETURN ONLY THE ENHANCED PROMPT TEXT. NO EXPLANATIONS.
      
      Original Prompt: "${currentPrompt}"`;

    parts.push({ text: instructions });

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts },
      config: {
        temperature: 0.8,
      }
    });

    const text = response.text || currentPrompt;
    return text.trim();
  } catch (error) {
    console.error("Enhancement failed:", error);
    throw error;
  }
};

export const generateActionScript = async (currentPrompt: string): Promise<string> => {
  if (!currentPrompt.trim()) return "";
  try {
    const instructions = `Transform the following image prompt into a highly detailed 15-second cinematic clip script for a video generation model.
      Include:
      1. Precise Camera: Specific angles (e.g., low-angle, OTS), lens types (e.g., anamorphic, wide), and movements (e.g., dolly in, fast whip pan).
      2. Character Performance: Actions, facial expressions, and 1-2 lines of dialogue or voice-over.
      3. Scene Events: Environmental dynamics (e.g., shattering glass, flickering neon, sudden thunder).
      4. Visual FX: Particle effects, lighting transitions, or supernatural elements.
      
      Structure the output as a cohesive, high-intensity cinematic description optimized for video AI.
      RETURN ONLY THE SCRIPT TEXT. NO EXPLANATIONS.
      
      Input Prompt: "${currentPrompt}"`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: instructions,
      config: { temperature: 0.8 }
    });

    return response.text?.trim() || currentPrompt;
  } catch (error) {
    console.error("Action script generation failed:", error);
    throw error;
  }
};

export const generateCharacterDescription = async (inputs: {
  genre: string,
  role: string,
  traits: string,
  props: string,
  environment: string,
  style: string
}): Promise<string> => {
  try {
    const prompt = `Create a highly detailed, professional character design prompt snippet for an AI image generator.
    Character Details:
    - Genre: ${inputs.genre}
    - Role/Career: ${inputs.role}
    - Physical Traits: ${inputs.traits}
    - Props/Attire: ${inputs.props}
    - Environment/Origin: ${inputs.environment}
    - Aesthetic/Style: ${inputs.style}

    Focus on anatomy, clothing materials, specific equipment, and how their environment has shaped their appearance.
    Return only the descriptive character block text. Do not include introductory text or "Here is your prompt".`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { temperature: 0.9 }
    });

    return response.text?.trim() || "";
  } catch (error) {
    console.error("Character generation failed:", error);
    throw error;
  }
};

export const analyzePromptForBlocks = async (prompt: string): Promise<any[]> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `Analyze the art prompt below. Break it down into reusable modular blocks.
            Focus on extracting:
            1. Art Styles
            2. Lighting/Atmosphere
            3. Camera/Technical
            4. Specific descriptive components
            
            For each block:
            - title: Short clear name.
            - content: Exact text segment.
            - tag: Main category (Style, Lighting, Camera, Subject).
            - subTag: nuance.
  
            Prompt: "${prompt}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING },
                            content: { type: Type.STRING },
                            tag: { type: Type.STRING },
                            subTag: { type: Type.STRING }
                        },
                        required: ["title", "content", "tag"]
                    }
                }
            }
        });

        return JSON.parse(response.text || '[]');
    } catch (e) {
        console.error("Analysis failed", e);
        throw e;
    }
}
