
import { GoogleGenAI, Type } from "@google/genai";
import type { Debt, Insurance, Investment } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real environment, the key would be set.
  console.warn("API_KEY environment variable not set. Using a placeholder. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || "DUMMY_KEY" });

const generateContentWithFallback = async (prompt: string, schema?: any) => {
    if (!API_KEY) {
        return Promise.resolve("AI functionality is disabled. Please configure your API key.");
    }
    try {
        const config: any = {
            systemInstruction: "You are 'Aura', a futuristic and insightful financial AI assistant. Your tone is professional, encouraging, and slightly futuristic. You provide clear, actionable financial advice based on the data provided. Your goal is to empower users to make smart financial decisions.",
        };
        if (schema) {
            config.responseMimeType = "application/json";
            config.responseSchema = schema;
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: config,
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "An error occurred while communicating with the AI. The service might be temporarily unavailable.";
    }
};

export const getDebtPayoffStrategy = async (debts: Debt[], extraPayment: number): Promise<string> => {
    const prompt = `
    Analyze the following debts and recommend the most effective payoff strategy (either 'avalanche' or 'snowball').
    
    Debts:
    ${JSON.stringify(debts, null, 2)}
    
    Assume the user can pay an extra $${extraPayment} per month towards their debts on top of minimum payments.
    
    Your response should be in JSON format. Explain your choice of strategy, list the order of debts to pay off, and provide a projected debt-free date.
    `;

    const schema = {
        type: Type.OBJECT,
        properties: {
            strategyName: { type: Type.STRING, description: "e.g., 'Avalanche Method' or 'Snowball Method'" },
            reasoning: { type: Type.STRING, description: "A concise explanation of why this strategy was chosen for this user." },
            payoffOrder: {
                type: Type.ARRAY,
                description: "An array of debt names in the recommended payoff order.",
                items: { type: Type.STRING }
            },
            projectedDebtFreeDate: { type: Type.STRING, description: "e.g., 'October 2028'" }
        }
    };
    
    return generateContentWithFallback(prompt, schema);
};


export const getInsuranceAnalysis = async (policies: Insurance[]): Promise<string> => {
    const prompt = `
    Analyze my current insurance policies:
    ${JSON.stringify(policies, null, 2)}
    
    Based on this information, provide a brief analysis. Identify any potential gaps in coverage (e.g., missing renter's insurance if they have no home insurance) or opportunities for optimization (e.g., bundling auto and home). Keep the analysis to 2-3 concise bullet points.
    `;
    return generateContentWithFallback(prompt);
};

export const getInvestmentInsights = async (investments: Investment[]): Promise<string> => {
    const prompt = `
    Analyze my current investment portfolio:
    ${JSON.stringify(investments, null, 2)}
    
    Based on this portfolio, provide:
    1. A brief, high-level overview of the portfolio's composition.
    2. One key strength of the current allocation.
    3. One potential area for improvement or diversification.
    
    Keep the analysis concise and easy to understand for a non-expert.
    `;
    return generateContentWithFallback(prompt);
};

export const getBudgetingAdvice = async (spending: {name: string, value: number}[], income: number): Promise<string> => {
    const totalSpending = spending.reduce((acc, item) => acc + item.value, 0);
    const prompt = `
    My total monthly income is $${income.toFixed(2)}. My spending for the last 30 days is categorized as follows:
    ${JSON.stringify(spending, null, 2)}
    
    Total spending is $${totalSpending.toFixed(2)}.
    
    Provide 2-3 actionable, personalized recommendations to improve my budget and increase savings. Focus on the largest spending categories or areas where small changes could have a big impact.
    `;
    return generateContentWithFallback(prompt);
};
