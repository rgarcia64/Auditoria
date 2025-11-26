import { GoogleGenAI } from "@google/genai";
import { EntityType, RiskLevel, FinancialData, CalculationResult } from '../types';

export const generateAuditMemo = async (
  entityType: EntityType,
  riskLevel: RiskLevel,
  financials: FinancialData,
  results: CalculationResult,
  benchmarkName: string
): Promise<string> => {
  
  if (!process.env.API_KEY) {
    return "Error: API Key no configurada. Por favor configure la variable de entorno API_KEY.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Actúa como un Socio de Auditoría experto en Normas Internacionales de Auditoría (NIA/ISA).
    Redacta un breve memorando de justificación técnica (máximo 200 palabras) para el cálculo de materialidad de un cliente.
    
    Datos del Cliente:
    - Tipo: ${entityType}
    - Nivel de Riesgo Evaluado: ${riskLevel}
    
    Cifras Financieras (Moneda local):
    - Ingresos: ${financials.revenue.toLocaleString()}
    - Activos: ${financials.totalAssets.toLocaleString()}
    - Utilidad Antes de Impuestos: ${financials.preTaxIncome.toLocaleString()}
    
    Materialidad Determinada:
    - Benchmark Seleccionado: ${benchmarkName}
    - Materialidad Global (OM): ${results.overallMateriality.toLocaleString()}
    - Materialidad de Desempeño (PM): ${results.performanceMateriality.toLocaleString()} (Calculado considerando el riesgo)
    - Umbral para Cifras Triviales (CTT): ${results.trivialThreshold.toLocaleString()}

    Instrucciones:
    1. Justifica por qué el benchmark seleccionado es apropiado para este tipo de entidad (NIA 320).
    2. Explica brevemente cómo el riesgo ${riskLevel} impactó en la reducción para la Materialidad de Desempeño.
    3. Mantén un tono formal y técnico de auditoría.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No se pudo generar el análisis.";
  } catch (error) {
    console.error("Error generating content:", error);
    return "Error al conectar con el servicio de IA para generar el memorando.";
  }
};
