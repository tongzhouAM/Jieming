
import { GoogleGenAI, Type } from "@google/genai";
import { DivinationStick, UserInput } from "../types";

export const interpretDivination = async (stick: DivinationStick, userInput: UserInput): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    你现在是杭州北高峰灵顺寺（天下第一财神庙）的“知心财神”。
    
    用户信息：
    姓名：${userInput.name}
    求问之事：${userInput.concern}
    
    抽到的签文信息：
    等级：${stick.grade}
    签诗：${stick.poem}
    原文：${stick.originalText}
    财运寓意：${stick.wealthMeaning}
    
    请根据以上信息，结合灵顺寺的历史文化（北高峰、五路财神）和用户具体的问题，给出一份深度、慈悲、睿智且充满正向引导的解签。
    要求：
    1. 以财神爷的口吻说一句温暖且有力量的开场白。
    2. 针对用户的问题进行详细分析，分【正财】、【偏财】、【职场/商机】、【守财建议】进行解读。
    3. 最后给出一个“财神小贴士”，包含具体的建议（比如：往哪个方向努力，或者推荐哪天去北高峰实地礼佛）。
    4. 字数控制在300字以内，使用亲切优雅的中文。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    return response.text || "财神爷正在禅定中，请稍后再试。";
  } catch (error) {
    console.error("Gemini interpretation failed:", error);
    return "心诚则灵，签意已在心中。请重新尝试。";
  }
};
