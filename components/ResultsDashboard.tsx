import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { CalculationResult, Benchmark, RiskLevel } from '../types';
import { RISK_MULTIPLIERS } from '../constants';

interface Props {
  financials: any;
  risk: RiskLevel;
  benchmarks: Benchmark[];
  selectedBenchmarkId: string;
  onBenchmarkSelect: (id: string) => void;
  benchmarkPercentage: number;
  onPercentageChange: (val: number) => void;
  result: CalculationResult;
}

export const ResultsDashboard: React.FC<Props> = ({
  risk,
  benchmarks,
  selectedBenchmarkId,
  onBenchmarkSelect,
  benchmarkPercentage,
  onPercentageChange,
  result
}) => {
  
  const selectedBenchmark = benchmarks.find(b => b.id === selectedBenchmarkId);
  const haircut = (RISK_MULTIPLIERS[risk] * 100).toFixed(0);

  const chartData = useMemo(() => [
    { name: 'Global (OM)', value: result.overallMateriality, color: '#3b82f6' },
    { name: 'Desempeño (PM)', value: result.performanceMateriality, color: '#8b5cf6' },
    { name: 'Trivial (CTT)', value: result.trivialThreshold, color: '#9ca3af' },
  ], [result]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mt-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">3. Cálculo y Determinación</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Controls */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Seleccionar Benchmark</label>
            <select
              value={selectedBenchmarkId}
              onChange={(e) => onBenchmarkSelect(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-blue-500"
            >
              {benchmarks.map(b => (
                <option key={b.id} value={b.id}>
                  {b.name} (${b.value.toLocaleString()})
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Porcentaje Aplicado a Benchmark</label>
              <span className="text-sm font-bold text-blue-600">{benchmarkPercentage}%</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="10"
              step="0.1"
              value={benchmarkPercentage}
              onChange={(e) => onPercentageChange(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Sugerido: {selectedBenchmark?.suggestedPercentage.low}%</span>
              <span>{selectedBenchmark?.suggestedPercentage.high}%</span>
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Factor de Reducción (Haircut)</h4>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Basado en riesgo {risk}:</span>
              <span className="text-lg font-bold text-indigo-600">{haircut}%</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">La PM será el {haircut}% de la OM.</p>
          </div>
        </div>

        {/* Results Cards */}
        <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <div className="text-sm text-blue-600 font-medium mb-1">Materialidad Global (OM)</div>
                <div className="text-2xl font-bold text-gray-800">${result.overallMateriality.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                <div className="text-xs text-gray-500 mt-1">
                    {benchmarkPercentage}% de {selectedBenchmark?.name}
                </div>
            </div>

            <div className="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
                <div className="text-sm text-indigo-600 font-medium mb-1">Materialidad de Desempeño (PM)</div>
                <div className="text-2xl font-bold text-gray-800">${result.performanceMateriality.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                <div className="text-xs text-gray-500 mt-1">
                    Base para pruebas sustantivas
                </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-400">
                <div className="text-sm text-gray-600 font-medium mb-1">Umbral Trivial (CTT)</div>
                <div className="text-2xl font-bold text-gray-800">${result.trivialThreshold.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                <div className="text-xs text-gray-500 mt-1">
                    No requiere acumulación
                </div>
            </div>
        </div>

        {/* Chart */}
        <div className="h-64">
           <p className="text-sm font-medium text-center text-gray-500 mb-2">Visualización de Umbrales</p>
           <ResponsiveContainer width="100%" height="100%">
             <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={100} tick={{fontSize: 12}} />
                <Tooltip 
                    formatter={(value: number) => [`$${value.toLocaleString()}`, 'Monto']}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Bar>
             </BarChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
