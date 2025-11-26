import React from 'react';
import { FinancialData, EntityType } from '../types';
import { Building2, ShoppingBag } from 'lucide-react';

interface Props {
  data: FinancialData;
  entityType: EntityType;
  onChange: (data: FinancialData) => void;
  onEntityTypeChange: (type: EntityType) => void;
}

export const FinancialForm: React.FC<Props> = ({ data, entityType, onChange, onEntityTypeChange }) => {
  const handleChange = (field: keyof FinancialData, value: string) => {
    const numValue = parseFloat(value) || 0;
    onChange({ ...data, [field]: numValue });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
        1. Datos de la Entidad
      </h2>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Actividad Económica</label>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => onEntityTypeChange(EntityType.COMMERCIAL)}
            className={`p-4 border rounded-lg flex flex-col items-center gap-2 transition-all ${
              entityType === EntityType.COMMERCIAL
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:bg-gray-50'
            }`}
          >
            <ShoppingBag size={24} />
            <span className="font-medium">Comercial (Reventa)</span>
          </button>
          <button
            onClick={() => onEntityTypeChange(EntityType.INDUSTRIAL)}
            className={`p-4 border rounded-lg flex flex-col items-center gap-2 transition-all ${
              entityType === EntityType.INDUSTRIAL
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                : 'border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Building2 size={24} />
            <span className="font-medium">Industrial (Manufactura)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { key: 'revenue', label: 'Ingresos Totales (Ventas)' },
          { key: 'grossProfit', label: 'Utilidad Bruta' },
          { key: 'preTaxIncome', label: 'Utilidad Antes de Impuestos' },
          { key: 'totalAssets', label: 'Total Activos' },
          { key: 'equity', label: 'Patrimonio Neto' },
        ].map((field) => (
          <div key={field.key}>
            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
              {field.label}
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400">$</span>
              <input
                type="number"
                value={data[field.key as keyof FinancialData] || ''}
                onChange={(e) => handleChange(field.key as keyof FinancialData, e.target.value)}
                className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="0.00"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
