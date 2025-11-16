import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Brain } from 'lucide-react';

export function FeatureImportance() {
  const data = [
    { feature: 'Entropy Max', importance: 0.342, color: '#f97316' },
    { feature: 'Write Size Variance', importance: 0.287, color: '#3b82f6' },
    { feature: 'LBA Randomness', importance: 0.213, color: '#8b5cf6' },
    { feature: 'I/O Burst Rate', importance: 0.158, color: '#06b6d4' },
    { feature: 'File Extension Pattern', importance: 0.121, color: '#10b981' },
    { feature: 'Sequential Access %', importance: 0.095, color: '#84cc16' },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-lg">
          <p className="text-sm text-slate-900">{payload[0].payload.feature}</p>
          <p className="text-sm text-blue-600 mt-1">
            Weight: <span className="font-semibold">{(payload[0].value * 100).toFixed(1)}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="p-6 bg-white border-slate-200 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Brain className="w-5 h-5 text-purple-600" />
        <div>
          <h3 className="text-lg text-slate-900">LSTM Feature Importance</h3>
          <p className="text-sm text-slate-500">Model Decision Factors</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={true} vertical={false} />
          <XAxis 
            type="number" 
            domain={[0, 0.4]}
            tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
            stroke="#64748b"
            style={{ fontSize: '11px' }}
          />
          <YAxis 
            type="category" 
            dataKey="feature" 
            stroke="#64748b"
            width={140}
            style={{ fontSize: '11px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="importance" 
            radius={[0, 4, 4, 0]}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 pt-4 border-t border-slate-200">
        <p className="text-xs text-slate-500">
          Features are ranked by their contribution to the LSTM model's classification decision.
        </p>
      </div>
    </Card>
  );
}
