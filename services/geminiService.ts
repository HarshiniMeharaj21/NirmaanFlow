
import { GoogleGenAI } from "@google/genai";
import { Project, DailyProgressReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateProjectSummary(project: Project, dprs: DailyProgressReport[]) {
  try {
    const prompt = `Analyze this construction project and provide a professional 3-sentence summary of health and focus areas for the manager.
    Project: ${project.name}
    Status: ${project.status}
    Progress: ${project.progress}%
    Recent Activities: ${dprs.map(d => d.activities.join(', ')).join('; ')}
    Recent Issues: ${dprs.map(d => d.issues).join('; ')}
    Format: Return plain text.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Unable to generate summary at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating AI insights.";
  }
}
