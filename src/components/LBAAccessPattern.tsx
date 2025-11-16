import { Card } from './ui/card';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { HardDrive } from 'lucide-react';
import { Badge } from './ui/badge';

export function LBAAccessPattern() {
  // Generate scatter data representing LBA access patterns
  const generateData = () => {
    const data = [];
    // Normal sequential access (early time)
    for (let i = 0; i < 30; i++) {
      data.push({
        time: i,
        lba: 1000 + i * 50,
        type: 'normal',
      });
    }
    // Ransomware scattered access (later time)
    for (let i = 30; i < 80; i++) {
      data.push({
        time: i,
        lba: Math.random() * 10000 + 500,
        type: 'malicious',
      });
    }
    return data;
  };

  const data = generateData();

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-lg">
          <p className="text-xs text-slate-500">Time: {payload[0].payload.time}s</p>
          <p className="text-sm text-slate-900 mt-1">
            LBA: <span className="font-semibold">{Math.round(payload[0].payload.lba)}</span>
          </p>
          <p className="text-xs text-slate-600 mt-1 capitalize">
            Pattern: {payload[0].payload.type}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="p-6 bg-white border-slate-200 shadow-sm">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-2">
          <HardDrive className="w-5 h-5 text-cyan-600" />
          <div>
            <h3 className="text-lg text-slate-900">LBA Access Pattern Map</h3>
            <p className="text-sm text-slate-500">Logical Block Address Activity</p>
          </div>
        </div>
        <Badge className="bg-orange-50 text-orange-700 border-orange-200 text-xs">
          Scattered
        </Badge>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis 
            type="number" 
            dataKey="time" 
            name="Time"
            stroke="#64748b"
            style={{ fontSize: '11px' }}
            label={{ value: 'Time (seconds)', position: 'bottom', fill: '#64748b', fontSize: 11 }}
          />
          <YAxis 
            type="number" 
            dataKey="lba" 
            name="LBA"
            stroke="#64748b"
            style={{ fontSize: '11px' }}
            label={{ value: 'LBA Address', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 11 }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
          <Scatter data={data} fill="#8884d8">
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.type === 'normal' ? '#10b981' : '#dc2626'}
                opacity={0.6}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>

      <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full opacity-60"></div>
            <span className="text-slate-600">Sequential</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-600 rounded-full opacity-60"></div>
            <span className="text-slate-600">Random/Malicious</span>
          </div>
        </div>
        <p className="text-xs text-slate-500">Randomness: 78%</p>
      </div>
    </Card>
  );
}
