import { Card } from './ui/card';
import { AlertTriangle, Shield, Activity, Database, TrendingUp, Skull } from 'lucide-react';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

export function ThreatOverview() {
  const metrics = [
    {
      label: 'Ransomware F1-Score',
      value: '98.5%',
      icon: Activity,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      score: 98.5,
    },
    {
      label: 'Total Samples Analyzed',
      value: '1,044',
      subtitle: 'Samples',
      icon: Database,
      color: 'text-neutral-400',
      bg: 'bg-neutral-800/10',
      border: 'border-neutral-700/20',
      score: 100,
    },
    {
      label: 'Avg. Entropy Score',
      value: '6.84',
      icon: TrendingUp,
      color: 'text-orange-500',
      bg: 'bg-orange-500/10',
      border: 'border-orange-500/20',
      score: 85.5,
    },
    {
      label: 'Detection Rate',
      value: '78%',
      icon: Shield,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      score: 78,
    },
    {
      label: 'Active DL Model',
      value: 'LSTM v1.2',
      icon: Skull,
      color: 'text-neutral-400',
      bg: 'bg-neutral-800/10',
      border: 'border-neutral-700/20',
      score: 100,
    },
  ];

  const detectedBehaviors = [
    { name: 'Mass File Encryption', severity: 'critical', detected: true },
    { name: 'Shadow Copy Deletion', severity: 'critical', detected: true },
    { name: 'Privilege Escalation', severity: 'high', detected: true },
    { name: 'C2 Communication', severity: 'critical', detected: true },
    { name: 'Registry Manipulation', severity: 'medium', detected: true },
    { name: 'Persistence Mechanisms', severity: 'high', detected: true },
  ];

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        {metrics.map((metric, idx) => (
          <Card key={idx} className={`p-4 bg-neutral-900/50 border ${metric.border}`}>
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-lg ${metric.bg} border ${metric.border}`}>
                <metric.icon className={`w-5 h-5 ${metric.color}`} />
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-neutral-400 text-sm">{metric.label}</p>
              <div className="flex items-baseline gap-1">
                <p className={`text-2xl ${metric.color}`}>{metric.value}</p>
                {metric.subtitle && (
                  <span className="text-xs text-neutral-500">{metric.subtitle}</span>
                )}
              </div>
              {metric.score < 100 && <Progress value={metric.score} className="h-1" />}
            </div>
          </Card>
        ))}
      </div>

      {/* Detected Behaviors */}
      <Card className="p-6 bg-neutral-900/50 border-neutral-800">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg flex items-center gap-2">
            <Shield className="w-5 h-5 text-red-500" />
            Detected Ransomware Behaviors
          </h2>
          <Badge variant="destructive">6 Critical Indicators</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {detectedBehaviors.map((behavior, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-lg border ${
                behavior.severity === 'critical'
                  ? 'bg-red-500/5 border-red-500/20'
                  : behavior.severity === 'high'
                  ? 'bg-orange-500/5 border-orange-500/20'
                  : 'bg-yellow-500/5 border-yellow-500/20'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm">{behavior.name}</p>
                  <Badge
                    variant={behavior.severity === 'critical' ? 'destructive' : 'secondary'}
                    className="mt-2 text-xs"
                  >
                    {behavior.severity.toUpperCase()}
                  </Badge>
                </div>
                <AlertTriangle
                  className={`w-4 h-4 ${
                    behavior.severity === 'critical'
                      ? 'text-red-500'
                      : behavior.severity === 'high'
                      ? 'text-orange-500'
                      : 'text-yellow-500'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Analysis Timeline */}
      <Card className="p-6 bg-neutral-900/50 border-neutral-800">
        <h2 className="text-lg mb-4">Analysis Timeline</h2>
        <div className="space-y-3">
          {[
            { time: '14:32:18', event: 'Malicious file dropped: ransomware.exe', severity: 'critical' },
            { time: '14:32:19', event: 'Process spawned with elevated privileges', severity: 'critical' },
            { time: '14:32:21', event: 'Shadow copies deletion initiated', severity: 'critical' },
            { time: '14:32:23', event: 'Mass file encryption started', severity: 'critical' },
            { time: '14:32:25', event: 'C2 server connection established', severity: 'critical' },
            { time: '14:32:27', event: 'Ransom note created in multiple directories', severity: 'high' },
          ].map((entry, idx) => (
            <div key={idx} className="flex items-start gap-3 pb-3 border-b border-neutral-800 last:border-0">
              <div className="text-xs text-neutral-500 font-mono min-w-[60px]">{entry.time}</div>
              <div className="flex-1">
                <p className="text-sm">{entry.event}</p>
              </div>
              <Badge
                variant={entry.severity === 'critical' ? 'destructive' : 'secondary'}
                className="text-xs"
              >
                {entry.severity}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
