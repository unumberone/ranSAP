import { Card } from './ui/card';
import { Activity, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

export function BehavioralAnalysis() {
  const behaviorsCategories = [
    {
      category: 'File System Operations',
      score: 96,
      severity: 'critical',
      behaviors: [
        { name: 'Mass file encryption detected', status: 'detected', risk: 98 },
        { name: 'File extension modification (.encrypted)', status: 'detected', risk: 95 },
        { name: 'Original files deleted after encryption', status: 'detected', risk: 94 },
        { name: 'Recursive directory traversal', status: 'detected', risk: 92 },
      ],
    },
    {
      category: 'System Tampering',
      score: 94,
      severity: 'critical',
      behaviors: [
        { name: 'Shadow copy deletion (vssadmin.exe)', status: 'detected', risk: 99 },
        { name: 'System restore disabled', status: 'detected', risk: 97 },
        { name: 'Boot configuration modified', status: 'detected', risk: 91 },
        { name: 'Safe mode boot prevention', status: 'detected', risk: 88 },
      ],
    },
    {
      category: 'Process Behavior',
      score: 89,
      severity: 'high',
      behaviors: [
        { name: 'Process injection into explorer.exe', status: 'detected', risk: 93 },
        { name: 'Privilege escalation attempt', status: 'detected', risk: 91 },
        { name: 'Anti-debugging techniques', status: 'detected', risk: 78 },
        { name: 'Process hollowing detected', status: 'suspected', risk: 85 },
      ],
    },
    {
      category: 'Network Activity',
      score: 87,
      severity: 'high',
      behaviors: [
        { name: 'C2 server connection (TOR network)', status: 'detected', risk: 96 },
        { name: 'Encrypted data exfiltration', status: 'detected', risk: 89 },
        { name: 'Bitcoin wallet communication', status: 'detected', risk: 82 },
        { name: 'DNS tunneling', status: 'suspected', risk: 71 },
      ],
    },
    {
      category: 'Persistence Mechanisms',
      score: 83,
      severity: 'medium',
      behaviors: [
        { name: 'Registry run key modification', status: 'detected', risk: 86 },
        { name: 'Scheduled task creation', status: 'detected', risk: 84 },
        { name: 'Startup folder modification', status: 'detected', risk: 79 },
        { name: 'Service installation', status: 'clean', risk: 0 },
      ],
    },
  ];

  return (
    <div className="space-y-4">
      {behaviorsCategories.map((category, idx) => (
        <Card key={idx} className="p-5 bg-neutral-900/50 border-neutral-800">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3>{category.category}</h3>
                <Badge
                  variant={category.severity === 'critical' ? 'destructive' : 'secondary'}
                  className="text-xs"
                >
                  {category.severity}
                </Badge>
              </div>
              <Progress value={category.score} className="h-2 mb-2" />
              <p className="text-sm text-neutral-400">Threat Score: {category.score}/100</p>
            </div>
            <Activity
              className={`w-5 h-5 ml-4 ${
                category.severity === 'critical'
                  ? 'text-red-500'
                  : category.severity === 'high'
                  ? 'text-orange-500'
                  : 'text-yellow-500'
              }`}
            />
          </div>

          <div className="space-y-2">
            {category.behaviors.map((behavior, bidx) => (
              <div
                key={bidx}
                className="flex items-center justify-between p-3 rounded-lg bg-neutral-950/50 border border-neutral-800"
              >
                <div className="flex items-center gap-3 flex-1">
                  {behavior.status === 'detected' ? (
                    <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  ) : behavior.status === 'suspected' ? (
                    <XCircle className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  )}
                  <span className="text-sm">{behavior.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant={behavior.status === 'detected' ? 'destructive' : 'outline'}
                    className="text-xs"
                  >
                    {behavior.status}
                  </Badge>
                  {behavior.risk > 0 && (
                    <span
                      className={`text-xs font-mono min-w-[45px] text-right ${
                        behavior.risk > 90
                          ? 'text-red-400'
                          : behavior.risk > 70
                          ? 'text-orange-400'
                          : 'text-yellow-400'
                      }`}
                    >
                      {behavior.risk}%
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
