import React, { useState, useEffect, useMemo } from 'react';
import { FinancialForm } from './components/FinancialForm';
import { RiskAssessment } from './components/RiskAssessment';
import { ResultsDashboard } from './components/ResultsDashboard';
import { generateAuditMemo } from './services/geminiService';
import { EntityType, RiskLevel, FinancialData, CalculationResult } from './types';
import { getSuggestedBenchmarks, RISK_MULTIPLIERS, TRIVIAL_PERCENTAGE } from './constants';
import { Calculator, FileText, Loader2 } from 'lucide-react';

const initialFinancials: FinancialData = {
  revenue: 0,
  grossProfit: 0,
  preTaxIncome: 0,
  totalAssets: 0,
  equity: 0
};

const App: React.FC = () => {
  const [entityType, setEntityType] = useState<EntityType>(EntityType.COMMERCIAL);
  const [financials, setFinancials] = useState<FinancialData>(initialFinancials);
  const [riskLevel, setRiskLevel] = useState<RiskLevel>(RiskLevel.MEDIUM);
  
  const [selectedBenchmarkId, setSelectedBenchmarkId] = useState<string>('');
  const [benchmarkPercentage, setBenchmarkPercentage] = useState<number>(1);
  
  // AI State
  const [memo, setMemo] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Derived state: Available benchmarks based on entity type and financials
  const benchmarks = useMemo(() => {
    return getSuggestedBenchmarks(entityType, financials);
  }, [entityType, financials]);

  // Effect: Select default benchmark when entity type changes or if none selected
  useEffect(() => {
    if (benchmarks.length > 0) {
      // Logic to preserve selection if valid, else pick first or specific logic
      const currentExists = benchmarks.find(b => b.id === selectedBenchmarkId);
      if (!currentExists) {
        setSelectedBenchmarkId(benchmarks[0].id);
        // Set default percentage to the 'low' end of the suggestion range for safety
        setBenchmarkPercentage(benchmarks[0].suggestedPercentage.low);
      }
    }
  }, [benchmarks, selectedBenchmarkId]);

  // Calculation Logic
  const result: CalculationResult = useMemo(() => {
    const benchmark = benchmarks.find(b => b.id === selectedBenchmarkId);
    const benchmarkValue = benchmark ? benchmark.value : 0;
    
    const overallMateriality = benchmarkValue * (benchmarkPercentage / 100);
    const riskMultiplier = RISK_MULTIPLIERS[riskLevel];
    const performanceMateriality = overallMateriality * riskMultiplier;
    const trivialThreshold = overallMateriality * TRIVIAL_PERCENTAGE;

    return {
      benchmarkId: selectedBenchmarkId,
      overallMateriality,
      performanceMateriality,
      trivialThreshold,
      appliedBenchmarkPercentage: benchmarkPercentage,
      appliedHaircut: riskMultiplier
    };
  }, [selectedBenchmarkId, benchmarkPercentage, riskLevel, benchmarks]);

  const handleGenerateMemo = async () => {
    setIsGenerating(true);
    const benchmarkName = benchmarks.find(b => b.id === selectedBenchmarkId)?.name || '';
    const text = await generateAuditMemo(entityType, riskLevel, financials, result, benchmarkName);
    setMemo(text);
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Calculator size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">AuditMat Pro</h1>
              <p className="text-xs text-gray-500">NIA 320 & 450 Calculator</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
             {/* Optional: Add user profile or settings here */}
             <span className="text-xs font-medium px-3 py-1 bg-gray-100 rounded-full text-gray-600">v1.0.0</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Input Column */}
          <div className="lg:col-span-8">
            <FinancialForm 
              data={financials} 
              entityType={entityType}
              onChange={setFinancials}
              onEntityTypeChange={setEntityType}
            />
            
            <RiskAssessment 
              selectedRisk={riskLevel} 
              onChange={setRiskLevel} 
            />

            <ResultsDashboard 
              financials={financials}
              risk={riskLevel}
              benchmarks={benchmarks}
              selectedBenchmarkId={selectedBenchmarkId}
              onBenchmarkSelect={setSelectedBenchmarkId}
              benchmarkPercentage={benchmarkPercentage}
              onPercentageChange={setBenchmarkPercentage}
              result={result}
            />
          </div>

          {/* AI Assistant Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                    <FileText size={20} />
                </div>
                <h3 className="font-semibold text-gray-800">Asistente de Auditoría IA</h3>
              </div>
              
              <p className="text-sm text-gray-600 mb-6">
                Genere automáticamente un borrador del memorando de estrategia justificando las decisiones de materialidad tomadas.
              </p>

              {result.overallMateriality > 0 ? (
                <>
                  <button
                    onClick={handleGenerateMemo}
                    disabled={isGenerating}
                    className="w-full py-2.5 px-4 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        Analizando...
                      </>
                    ) : (
                      <>
                        Generar Justificación
                      </>
                    )}
                  </button>

                  {memo && (
                    <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Borrador Generado</h4>
                      <div className="prose prose-sm prose-gray max-h-96 overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed">
                        {memo}
                      </div>
                      <button 
                        onClick={() => {navigator.clipboard.writeText(memo)}}
                        className="mt-3 text-xs text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Copiar al portapapeles
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="p-4 bg-yellow-50 text-yellow-800 text-sm rounded-lg border border-yellow-200">
                  Ingrese datos financieros para habilitar el asistente.
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
