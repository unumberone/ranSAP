import { Card } from './ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { Badge } from './ui/badge';
import { AlertCircle } from 'lucide-react';

export function ModelConfidence() {
  const confidenceScore = 94.7;
  
  const data = [
    { name: 'Malicious', value: confidenceScore },
    { name: 'Benign', value: 100 - confidenceScore },
  ];

  const COLORS = {
    malicious: '#dc2626',
    benign: '#e5e7eb',
  };

  const CustomLabel = ({ cx, cy }: any) => {
    return (
      <g>
        <text 
          x={cx} 
          y={cy - 10} 
          textAnchor="middle" 
          dominantBaseline="middle"
          className="text-4xl fill-slate-900"
        >
          {confidenceScore}%
        </text>
        <text 
          x={cx} 
          y={cy + 20} 
          textAnchor="middle" 
          dominantBaseline="middle"
          className="text-sm fill-slate-500"
        >
          Confidence
        </text>
      </g>
    );
  };

  return (
    <Card className="p-6 bg-white border-slate-200 shadow-sm h-full">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg text-slate-900 mb-1">Model Prediction Confidence</h3>
          <p className="text-sm text-slate-500">LSTM Classification Result</p>
        </div>
        <Badge className="bg-red-50 text-red-700 border-red-200">
          <AlertCircle className="w-3 h-3 mr-1" />
          Malicious
        </Badge>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={110}
            startAngle={90}
            endAngle={-270}
            dataKey="value"
            label={<CustomLabel />}
            labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={index === 0 ? COLORS.malicious : COLORS.benign}
                stroke="white"
                strokeWidth={2}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      <div className="space-y-3 mt-4">
        <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-600 rounded-full"></div>
            <span className="text-sm text-slate-700">Ransomware Detected</span>
          </div>
          <span className="text-sm text-red-700">{confidenceScore}%</span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
            <span className="text-sm text-slate-700">Benign Probability</span>
          </div>
          <span className="text-sm text-slate-600">{(100 - confidenceScore).toFixed(1)}%</span>
        </div>

        <div className="pt-3 border-t border-slate-200">
          <p className="text-xs text-slate-500">
            <span className="text-slate-700">Model:</span> LSTM v1.2 • 
            <span className="text-slate-700 ml-1">Accuracy:</span> 98.5%
          </p>
        </div>
      </div>
    </Card>
  );
}
