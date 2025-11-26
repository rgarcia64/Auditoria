export enum EntityType {
  COMMERCIAL = 'Comercial (Reventa)',
  INDUSTRIAL = 'Industrial (Manufactura)'
}

export enum RiskLevel {
  LOW = 'Bajo',
  MEDIUM = 'Medio',
  HIGH = 'Alto'
}

export interface FinancialData {
  revenue: number;
  grossProfit: number;
  preTaxIncome: number;
  totalAssets: number;
  equity: number;
}

export interface Benchmark {
  id: string;
  name: string;
  value: number;
  suggestedPercentage: {
    low: number;
    high: number;
  };
}

export interface CalculationResult {
  benchmarkId: string;
  overallMateriality: number; // OM
  performanceMateriality: number; // PM
  trivialThreshold: number; // CTT
  appliedBenchmarkPercentage: number;
  appliedHaircut: number; // Percentage of OM kept for PM
}
