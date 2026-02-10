
import { GoogleGenAI, Type } from "@google/genai";
import { incrementTokenUsage } from "./storage";
import { ModelType, MusicVideoPlan } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const enhancePrompt = async (
  currentPrompt: string, 
  model: ModelType = ModelType.FLASH,
  referenceImageBase64?: string
): Promise<string> => {
  if (!currentPrompt.trim() && !referenceImageBase64) return "";
  try {
    const ai = getAI();
    const parts: any[] = [];
    if (referenceImageBase64) {
      const match = referenceImageBase64.match(/^data:(.*?);base64,(.*)$/);
      if (match) parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
    }
    const instructions = `You are an expert AI art prompt engineer. Optimize the following prompt for a high-quality image generation model. RETURN ONLY THE ENHANCED PROMPT TEXT. NO EXPLANATIONS. Original Prompt: "${currentPrompt}"`;
    parts.push({ text: instructions });
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts },
      config: { temperature: 0.8 }
    });
    if (response.usageMetadata) await incrementTokenUsage(response.usageMetadata.promptTokenCount, response.usageMetadata.candidatesTokenCount);
    return response.text?.trim() || currentPrompt;
  } catch (error: any) {
    handleApiError(error);
    throw error;
  }
};

export const generateSurrealPrompt = async (
  inputs: {
    subject: string;
    transformation: string;
    environment: string;
    tone: string;
    modifiers: string[];
    enhancers: string[];
  },
  model: ModelType = ModelType.FLASH
): Promise<string> => {
  try {
    const ai = getAI();
    const promptText = `Generate a high-concept surreal art prompt based on this logic structure:
    - CORE SUBJECT: ${inputs.subject}
    - SYMBOLIC TRANSFORMATION: ${inputs.transformation}
    - IMPOSSIBLE ENVIRONMENT: ${inputs.environment}
    - EMOTIONAL TONE: ${inputs.tone}
    - SURREAL MODIFIERS: ${inputs.modifiers.join(', ')}
    - QUALITY ENHANCERS: ${inputs.enhancers.join(', ')}
    
    Style: Symbolic Surrealism, Metaphysical, Dream Logic.
    Requirements: Hyper-detailed textures, paradoxical elements, high artistic value.
    RETURN ONLY THE PROMPT. NO INTRO OR OUTRO.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: promptText,
      config: { temperature: 0.9 }
    });
    if (response.usageMetadata) await incrementTokenUsage(response.usageMetadata.promptTokenCount, response.usageMetadata.candidatesTokenCount);
    return response.text?.trim() || "";
  } catch (error: any) {
    handleApiError(error);
    throw error;
  }
};

export const generateLandscapePrompt = async (
  inputs: {
    environment: string;
    biome: string;
    atmosphere: string;
    tone: string;
    modifiers: string[];
    enhancers: string[];
  },
  model: ModelType = ModelType.FLASH
): Promise<string> => {
  try {
    const ai = getAI();
    const promptText = `Generate an epic and beautiful landscape art prompt based on this logic structure:
    - PRIMARY ENVIRONMENT: ${inputs.environment}
    - BIOME & FLORA: ${inputs.biome}
    - ATMOSPHERE & WEATHER: ${inputs.atmosphere}
    - EMOTIONAL TONE: ${inputs.tone}
    - LANDSCAPE MODIFIERS: ${inputs.modifiers.join(', ')}
    - QUALITY ENHANCERS: ${inputs.enhancers.join(', ')}
    
    Style: Epic Landscape, Cinematic, High Fantasy, Ethereal Realism.
    Requirements: Massive scale, intricate natural details, breath-taking lighting, professional composition.
    RETURN ONLY THE PROMPT. NO INTRO OR OUTRO.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: promptText,
      config: { temperature: 0.9 }
    });
    if (response.usageMetadata) await incrementTokenUsage(response.usageMetadata.promptTokenCount, response.usageMetadata.candidatesTokenCount);
    return response.text?.trim() || "";
  } catch (error: any) {
    handleApiError(error);
    throw error;
  }
};

export const generateNaturePrompt = async (
  inputs: {
    species: string;
    behavior: string;
    habitat: string;
    lighting: string;
    modifiers: string[];
    enhancers: string[];
  },
  model: ModelType = ModelType.FLASH
): Promise<string> => {
  try {
    const ai = getAI();
    const promptText = `Generate a superb nature and wildlife art prompt based on this logic structure:
    - SPECIES: ${inputs.species}
    - BEHAVIOR / ACTION: ${inputs.behavior}
    - HABITAT / ENVIRONMENT: ${inputs.habitat}
    - LIGHTING & WEATHER: ${inputs.lighting}
    - WILDLIFE MODIFIERS: ${inputs.modifiers.join(', ')}
    - QUALITY ENHANCERS: ${inputs.enhancers.join(', ')}
    
    Style: Professional Wildlife Photography, National Geographic style, High-speed action, BBC Earth aesthetic.
    Requirements: Intricate textures (fur, feathers, scales), dynamic composition, sharp focus on the eye, naturalistic colors, high impact.
    RETURN ONLY THE PROMPT. NO INTRO OR OUTRO.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: promptText,
      config: { temperature: 0.9 }
    });
    if (response.usageMetadata) await incrementTokenUsage(response.usageMetadata.promptTokenCount, response.usageMetadata.candidatesTokenCount);
    return response.text?.trim() || "";
  } catch (error: any) {
    handleApiError(error);
    throw error;
  }
};

export const generateSciFiPrompt = async (
  inputs: {
    subject: string;
    action: string;
    environment: string;
    vibe: string;
    modifiers: string[];
    enhancers: string[];
  },
  model: ModelType = ModelType.FLASH
): Promise<string> => {
  try {
    const ai = getAI();
    const promptText = `Generate a superb epic sci-fi art prompt based on this logic structure:
    - CORE SUBJECT: ${inputs.subject}
    - ACTION / SCENE: ${inputs.action}
    - ENVIRONMENT / PLANET: ${inputs.environment}
    - VIBE / STYLE: ${inputs.vibe}
    - SCI-FI MODIFIERS: ${inputs.modifiers.join(', ')}
    - QUALITY ENHANCERS: ${inputs.enhancers.join(', ')}
    
    Style: Epic Sci-Fi Cinema, high-budget space opera aesthetic, Star Wars grit meets Star Trek sleekness.
    Requirements: Massive scale, intricate mechanical greebles, advanced technology, cinematic lighting (JJ Abrams style flares), professional VFX quality.
    RETURN ONLY THE PROMPT. NO INTRO OR OUTRO.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: promptText,
      config: { temperature: 0.9 }
    });
    if (response.usageMetadata) await incrementTokenUsage(response.usageMetadata.promptTokenCount, response.usageMetadata.candidatesTokenCount);
    return response.text?.trim() || "";
  } catch (error: any) {
    handleApiError(error);
    throw error;
  }
};

export const generateMusicVideoPlan = async (
  protagonistDescription: string, 
  keywords: string,
  cameraStyles: string[],
  model: ModelType = ModelType.PRO
): Promise<MusicVideoPlan> => {
  try {
    const ai = getAI();
    const promptText = `Act as a master Music Video Director and Lead Prompt Engineer for AI Video models.
      
      CORE ASSETS:
      - Protagonist Description: "${protagonistDescription}"
      - Video Keywords/Vibe: "${keywords}"
      
      AVAILABLE CAMERA MOVEMENTS (Use these technical styles):
      ${cameraStyles.join('\n')}
      
      TASK: 
      Generate a complete series of music video shots for a 3-minute production (180s total).
      
      DIRECTIONAL REQUIREMENTS:
      - VISUAL PROGRESSION: Every 30 seconds of the timeline (0:00, 0:30, 1:00, 1:30, 2:00, 2:30), you MUST change the "Set and Scene" completely to a new location or a radically different visual style.
      - SHOT DEPTH: For each shot, describe the SET DRESSING (furniture, textures, props) and LIGHTING (e.g., "volumetric God rays", "neon magenta rim light", "high contrast film noir shadows").
      - CAMERA ANGLES: Combine technical movements from the list with framing like "Low Angle Hero Shot", "Intimate Extreme Close-up", or "Cinematic Wide Bird's Eye".
      
      SHOT CONSTRAINTS:
      - Duration: Each shot MUST be between 5 and 10 seconds.
      - Timing: Provide accurate cumulative 'timing'.
      - Continuity: The "aiPrompt" MUST be self-contained and include the full protagonist description + the specific scene/lighting context.
      - Formula: "A cinematic video of [PROTAGONIST] at [DETAILED SET], [ACTION], [LIGHTING STYLE], shot with [TECHNICAL CAMERA STYLE + ANGLE]."
      
      Return as a JSON object. No segments, just a flat array of shots.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: promptText,
      config: { 
        temperature: 0.8,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            shots: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timing: { type: Type.STRING, description: "Start time (e.g., 0:45)" },
                  duration: { type: Type.STRING, description: "Duration (5s-10s)" },
                  visualDescription: { type: Type.STRING, description: "Detailed set, lighting, and camera angle description." },
                  aiPrompt: { 
                    type: Type.STRING,
                    description: "FULL self-contained AI video prompt (Character + Set + Lighting + Camera)."
                  }
                },
                required: ["timing", "duration", "visualDescription", "aiPrompt"]
              }
            }
          },
          required: ["title", "shots"]
        },
        ...(model === ModelType.PRO ? { thinkingConfig: { thinkingBudget: 24000 } } : { thinkingConfig: { thinkingBudget: 12000 } })
      }
    });

    if (response.usageMetadata) await incrementTokenUsage(response.usageMetadata.promptTokenCount, response.usageMetadata.candidatesTokenCount);
    return JSON.parse(response.text || '{}');
  } catch (error: any) {
    handleApiError(error);
    throw error;
  }
};

export const generateActionScript = async (
  currentPrompt: string,
  model: ModelType = ModelType.FLASH
): Promise<string> => {
  if (!currentPrompt.trim()) return "";
  try {
    const ai = getAI();
    const instructions = `Transform into a detailed 15s cinematic script. RETURN ONLY SCRIPT. Input: "${currentPrompt}"`;
    const response = await ai.models.generateContent({
      model: model,
      contents: instructions,
      config: { temperature: 0.8 }
    });
    if (response.usageMetadata) await incrementTokenUsage(response.usageMetadata.promptTokenCount, response.usageMetadata.candidatesTokenCount);
    return response.text?.trim() || currentPrompt;
  } catch (error: any) {
    handleApiError(error);
    throw error;
  }
};

export const analyzePromptForBlocks = async (
  prompt: string,
  model: ModelType = ModelType.FLASH
): Promise<any[]> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: model,
      contents: `Extract reusable modular blocks (title, content, tag, subTag). JSON format. Prompt: "${prompt}"`,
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
    if (response.usageMetadata) await incrementTokenUsage(response.usageMetadata.promptTokenCount, response.usageMetadata.candidatesTokenCount);
    return JSON.parse(response.text || '[]');
  } catch (error: any) {
    handleApiError(error);
    throw error;
  }
};

export const generateCharacterDescription = async (
  inputs: { genre: string, role: string, traits: string, props: string, environment: string, style: string },
  model: ModelType = ModelType.FLASH
): Promise<string> => {
  try {
    const ai = getAI();
    const promptText = `Generate high-end character visual description. Genre: ${inputs.genre}, Role: ${inputs.role}, Traits: ${inputs.traits}, Props: ${inputs.props}, Style: ${inputs.style}. ONLY DESCRIPTION.`;
    const response = await ai.models.generateContent({
      model: model,
      contents: promptText,
      config: { temperature: 0.7 }
    });
    if (response.usageMetadata) await incrementTokenUsage(response.usageMetadata.promptTokenCount, response.usageMetadata.candidatesTokenCount);
    return response.text?.trim() || "";
  } catch (error: any) {
    handleApiError(error);
    throw error;
  }
};

const handleApiError = (error: any) => {
  const msg = error.message || "";
  if (msg.includes("Requested entity was not found") || msg.includes("API_KEY_INVALID")) {
    window.aistudio?.openSelectKey();
  }
  console.error("Gemini API Error:", error);
};
