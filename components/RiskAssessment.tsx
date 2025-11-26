import React from 'react';
import { RiskLevel } from '../types';
import { ShieldAlert, ShieldCheck, Shield } from 'lucide-react';

interface Props {
  selectedRisk: RiskLevel;
  onChange: (risk: RiskLevel) => void;
}

export const RiskAssessment: React.FC<Props> = ({ selectedRisk, onChange }) => {
  const risks = [
    {
      level: RiskLevel.LOW,
      label: 'Riesgo Bajo',
      desc: 'Controles fuertes, pocas incorrecciones esperadas.',
      icon: ShieldCheck,
      color: 'text-green-600',
      bg: 'bg-green-50',
      border: 'border-green-200',
      activeBorder: 'border-green-500 ring-1 ring-green-500'
    },
    {
      level: RiskLevel.MEDIUM,
      label: 'Riesgo Medio',
      desc: 'Controles estándar, complejidad normal.',
      icon: Shield,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      activeBorder: 'border-yellow-500 ring-1 ring-yellow-500'
    },
    {
      level: RiskLevel.HIGH,
      label: 'Riesgo Alto',
      desc: 'Controles deficientes o primera auditoría.',
      icon: ShieldAlert,
      color: 'text-red-600',
      bg: 'bg-red-50',
      border: 'border-red-200',
      activeBorder: 'border-red-500 ring-1 ring-red-500'
    }
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mt-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-2 flex items-center gap-2">
        2. Evaluación de Riesgos (NIA 315)
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Determine el riesgo combinado (Inherente + Control) para ajustar la Materialidad de Desempeño.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {risks.map((item) => {
          const Icon = item.icon;
          const isSelected = selectedRisk === item.level;
          return (
            <button
              key={item.level}
              onClick={() => onChange(item.level)}
              className={`relative p-4 rounded-lg border text-left transition-all hover:shadow-md ${
                isSelected ? item.activeBorder + ' ' + item.bg : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <div className={`flex items-center gap-2 mb-2 ${item.color}`}>
                <Icon size={20} />
                <span className="font-bold">{item.label}</span>
              </div>
              <p className="text-xs text-gray-600">{item.desc}</p>
              {isSelected && (
                <div className="absolute top-2 right-2">
                  <span className="flex h-3 w-3">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${item.color.replace('text', 'bg')}`}></span>
                    <span className={`relative inline-flex rounded-full h-3 w-3 ${item.color.replace('text', 'bg')}`}></span>
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
