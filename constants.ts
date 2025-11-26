import { EntityType, RiskLevel, Benchmark } from './types';

export const RISK_MULTIPLIERS = {
  [RiskLevel.LOW]: 0.75,   // 75% of OM for PM
  [RiskLevel.MEDIUM]: 0.60, // 60% of OM for PM
  [RiskLevel.HIGH]: 0.50,   // 50% of OM for PM
};

export const TRIVIAL_PERCENTAGE = 0.05; // 5% of OM usually

export const getSuggestedBenchmarks = (entityType: EntityType, financials: any): Benchmark[] => {
  const common = [
    {
      id: 'preTaxIncome',
      name: 'Utilidad Antes de Impuestos',
      value: financials.preTaxIncome,
      suggestedPercentage: { low: 5, high: 10 }
    },
    {
      id: 'totalAssets',
      name: 'Total Activos',
      value: financials.totalAssets,
      suggestedPercentage: { low: 0.5, high: 1 }
    },
    {
      id: 'equity',
      name: 'Patrimonio Neto',
      value: financials.equity,
      suggestedPercentage: { low: 1, high: 5 }
    }
  ];

  if (entityType === EntityType.COMMERCIAL) {
    return [
      {
        id: 'revenue',
        name: 'Ingresos Totales (Ventas)',
        value: financials.revenue,
        suggestedPercentage: { low: 0.5, high: 1 }
      },
      ...common
    ];
  } else {
    // Industrial usually focuses heavily on profit or assets
    return [
      ...common,
      {
        id: 'revenue',
        name: 'Ingresos Totales',
        value: financials.revenue,
        suggestedPercentage: { low: 0.5, high: 1 }
      }
    ];
  }
};
