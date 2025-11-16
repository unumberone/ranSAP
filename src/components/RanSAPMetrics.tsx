import { Card } from './ui/card';
import { TrendingUp, Activity, Database, Target, Cpu } from 'lucide-react';
import { Progress } from './ui/progress';

export function RanSAPMetrics() {
  const metrics = [
    {
      label: 'Avg. Peak Entropy Score',
      value: '7.42',
      change: '+0.18',
      icon: TrendingUp,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      progress: 85.5,
      status: 'warning',
    },
    {
      label: 'Ransomware F1-Score',
      value: '98.5%',
      change: '+2.1%',
      icon: Activity,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      progress: 98.5,
      status: 'success',
    },
    {
      label: 'Total RanSAP Samples',
      value: '1,044',
      change: '+127',
      icon: Database,
      color: 'text-slate-600',
      bg: 'bg-slate-50',
      border: 'border-slate-200',
      progress: null,
      status: 'neutral',
    },
    {
      label: 'Overall Detection Rate',
      value: '94.2%',
      change: '+1.8%',
      icon: Target,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      progress: 94.2,
      status: 'info',
    },
    {
      label: 'Active DL Model',
      value: 'LSTM v1.2',
      change: 'Updated',
      icon: Cpu,
      color: 'text-slate-600',
      bg: 'bg-slate-50',
      border: 'border-slate-200',
      progress: null,
      status: 'neutral',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
      {metrics.map((metric, idx) => (
        <Card key={idx} className={`p-5 bg-white border ${metric.border} shadow-sm hover:shadow-md transition-shadow`}>
          <div className="flex items-start justify-between mb-3">
            <div className={`p-2.5 rounded-lg ${metric.bg} border ${metric.border}`}>
              <metric.icon className={`w-5 h-5 ${metric.color}`} />
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-slate-500 text-xs uppercase tracking-wide">{metric.label}</p>
            <div className="flex items-baseline gap-2">
              <p className={`text-2xl ${metric.color}`}>{metric.value}</p>
              <span className="text-xs text-slate-400">{metric.change}</span>
            </div>
            {metric.progress !== null && (
              <Progress 
                value={metric.progress} 
                className="h-1.5" 
              />
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}
