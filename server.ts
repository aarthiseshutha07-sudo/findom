import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini SDK client safely to prevent crash if key is missing on startup
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY key is unprovided in your environment secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// REST route for AI Advisor dynamic stress-test contagion assessment
app.post("/api/analyze", async (req, res) => {
  try {
    const { 
      patientZero, 
      interestRateHike, 
      liquidityCrunch, 
      equityDrawdown, 
      secondaryContagion, 
      regulatoryResponse 
    } = req.body;

    const sysInstruction = `You are an elite Macroprudential Risk Advisor and Chief Systemic Analyst for the Global Financial Stability Board. 
Generate a fast-paced, highly detailed, technically precise macro-financial advisory report on a simulated cascading failure contagion scenario. 
Use authentic financial and banking terms such as G-SIFI, Basel III, CET1 Tier 1 ratio, repo markets, liquidity freeze, default propagation, and contagion probability.
Deliver a direct, crisp analysis. Keep it visually structured with clean paragraphs, markdown bullet points and exact predictions. Don't use generic disclaimers. Speak with executive authority.`;

    const prompt = `Assess the current macroprudential simulation parameters:
- **Patient Zero**: ${patientZero?.name || "Vanguard Sentinel Group"} (G-SIFI, systemic score ${patientZero?.score || 9.4})
- **Liquidity Crunch**: ${liquidityCrunch}% reduction in overnight lending collateral
- **Interest Rate Shock**: +${interestRateHike} bps hiking cycle
- **Equity Drawdown**: -${equityDrawdown}% index shrinkage
- **Secondary Contagion Routing**: ${secondaryContagion ? "ENABLED" : "DISABLED"}
- **Automated Regulatory SIFI Response**: ${regulatoryResponse ? "ENABLED" : "DISABLED"}

Please provide a structured 3-part micro-report:
1. **Contagion Propagation Velocity**: Analysis of how the leverage ratio and sovereign linkages trigger domino failures.
2. **Immediate SIFI Casualties**: Predictions of which institutions (such as high-leverage or vulnerable commercial channels) drop first.
3. **Macroprudential Stabilization Directive**: Precise actions to initiate deleveraging and secure credit channels.`;

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: sysInstruction,
          temperature: 0.7,
        }
      });
      
      res.json({ success: true, text: response.text });
    } catch (apiKeyError: any) {
      console.warn("Gemini Client init failure:", apiKeyError.message);
      // Beautiful smart-fallback analysis when no API key is set so the experience remains spectacular
      const fallbackAnalysis = `### [ALERT] DEMO SIMULATOR ACTIVE (RESTRICTED MODE)
*Macroprudential Assessment Fallback: Configure your GEMINI_API_KEY inside the secrets panel to enable real-time live AI forecasts.*

1. **Contagion Propagation Velocity**: Rapid. With a ${liquidityCrunch}% liquidity crunch and a substantial +${interestRateHike} bps hike, interbank lending networks connected to **${patientZero?.name || "Vanguard Sentinel"}** will experience immediate repo market freezes. Derivative leverage ratios exceeding 15:1 trigger severe margin-call cascades.
2. **Immediate SIFI casualities**: Credit Agricole Group and Vanguard Horizon (marked with warning states) will likely breach their minimum Basel III liquidity coverage ratios (LCR) within hours.
3. **Stabilization Directive**: De-risk the interbank repo books, initiate emergency liquidity swap lines across Federal reserves, and deploy targeted hedges to neutralize contagion vectors.`;
      
      res.json({ 
        success: true, 
        text: fallbackAnalysis, 
        warning: "Running on simulated telemetry. Provide Google AI Studio secret keys to connect live." 
      });
    }

  } catch (error: any) {
    console.error("Analysis Exception:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Configure Vite or Static Production paths
async function bootServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Vite dev server starting...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Production server booting, mounting static dist...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Financial Domino server live on http://0.0.0.0:${PORT}`);
  });
}

bootServer();
