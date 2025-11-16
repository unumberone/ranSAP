import { Card } from './ui/card';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { AlertTriangle } from 'lucide-react';
import { Badge } from './ui/badge';

export function StorageIOTimeline() {
  const data = [
    { time: '00:00', ataWrites: 120, entropy: 3.2 },
    { time: '00:05', ataWrites: 145, entropy: 3.5 },
    { time: '00:10', ataWrites: 156, entropy: 3.8 },
    { time: '00:15', ataWrites: 189, entropy: 4.2 },
    { time: '00:20', ataWrites: 234, entropy: 4.6 },
    { time: '00:25', ataWrites: 312, entropy: 5.1 },
    { time: '00:30', ataWrites: 445, entropy: 5.8 },
    { time: '00:35', ataWrites: 678, entropy: 6.4 },
    { time: '00:40', ataWrites: 892, entropy: 7.1 },
    { time: '00:45', ataWrites: 1124, entropy: 7.5 },
    { time: '00:50', ataWrites: 1256, entropy: 7.8 },
    { time: '00:55', ataWrites: 1189, entropy: 7.6 },
    { time: '01:00', ataWrites: 1045, entropy: 7.4 },
    { time: '01:05', ataWrites: 923, entropy: 7.2 },
    { time: '01:10', ataWrites: 845, entropy: 6.9 },
    { time: '01:15', ataWrites: 756, entropy: 6.5 },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-lg">
          <p className="text-sm text-slate-900 mb-2">{payload[0].payload.time}</p>
          <p className="text-sm text-blue-600">
            ATA Writes: <span className="font-semibold">{payload[0].value} events/s</span>
          </p>
          <p className="text-sm text-orange-600">
            Entropy: <span className="font-semibold">{payload[1].value}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="p-6 bg-white border-slate-200 shadow-sm">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg text-slate-900 mb-1">Storage I/O & Entropy Timeline</h3>
          <p className="text-sm text-slate-500">ATA Write Events and Data Randomness Over Time</p>
        </div>
        <Badge className="bg-red-50 text-red-700 border-red-200">
          <AlertTriangle className="w-3 h-3 mr-1" />
          High Entropy Detected
        </Badge>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis 
            dataKey="time" 
            stroke="#64748b" 
            style={{ fontSize: '12px' }}
            tick={{ fill: '#64748b' }}
          />
          <YAxis 
            yAxisId="left"
            stroke="#3b82f6" 
            style={{ fontSize: '12px' }}
            tick={{ fill: '#3b82f6' }}
            label={{ value: 'ATA Writes (events/s)', angle: -90, position: 'insideLeft', fill: '#3b82f6' }}
          />
          <YAxis 
            yAxisId="right"
            orientation="right"
            stroke="#f97316" 
            style={{ fontSize: '12px' }}
            tick={{ fill: '#f97316' }}
            domain={[0, 8]}
            label={{ value: 'Entropy Score', angle: 90, position: 'insideRight', fill: '#f97316' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="circle"
          />
          
          {/* Critical Threshold Line */}
          <ReferenceLine 
            yAxisId="right"
            y={7.0} 
            stroke="#dc2626" 
            strokeDasharray="5 5" 
            strokeWidth={2}
            label={{ 
              value: 'Encryption Threshold (7.0)', 
              position: 'right',
              fill: '#dc2626',
              fontSize: 12
            }}
          />
          
          <Bar 
            yAxisId="left"
            dataKey="ataWrites" 
            fill="#3b82f6" 
            radius={[4, 4, 0, 0]}
            name="ATA Write Events/s"
            opacity={0.8}
          />
          <Line 
            yAxisId="right"
            type="monotone" 
            dataKey="entropy" 
            stroke="#f97316" 
            strokeWidth={3}
            dot={{ fill: '#f97316', r: 4 }}
            name="Entropy Score"
          />
        </ComposedChart>
      </ResponsiveContainer>

      <div className="mt-4 flex items-center gap-4 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded"></div>
          <span>I/O Activity Rate</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
          <span>Data Randomness</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-0.5 bg-red-600 border-dashed"></div>
          <span>Critical Threshold</span>
        </div>
      </div>
    </Card>
  );
}
