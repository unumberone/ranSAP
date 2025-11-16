import { Card } from './ui/card';
import { GitBranch, AlertTriangle, ChevronRight } from 'lucide-react';
import { Badge } from './ui/badge';

export function ProcessTree() {
  const processTree = [
    {
      name: 'explorer.exe',
      pid: 1248,
      user: 'SYSTEM',
      threat: 'clean',
      children: [
        {
          name: 'ransomware.exe',
          pid: 4532,
          user: 'Admin',
          threat: 'critical',
          children: [
            {
              name: 'vssadmin.exe',
              pid: 5124,
              user: 'SYSTEM',
              cmdline: 'delete shadows /all /quiet',
              threat: 'critical',
            },
            {
              name: 'cmd.exe',
              pid: 5216,
              user: 'SYSTEM',
              cmdline: 'bcdedit /set {default} recoveryenabled No',
              threat: 'critical',
            },
            {
              name: 'wmic.exe',
              pid: 5308,
              user: 'SYSTEM',
              cmdline: 'shadowcopy delete',
              threat: 'critical',
            },
            {
              name: 'ransomware.exe',
              pid: 5412,
              user: 'SYSTEM',
              cmdline: 'elevated copy',
              threat: 'critical',
              children: [
                {
                  name: 'conhost.exe',
                  pid: 5528,
                  user: 'SYSTEM',
                  threat: 'medium',
                },
              ],
            },
          ],
        },
      ],
    },
  ];

  const renderProcess = (process: any, depth: number = 0) => {
    return (
      <div key={process.pid} className="space-y-2">
        <div
          className={`p-3 rounded-lg border ${
            process.threat === 'critical'
              ? 'bg-red-500/5 border-red-500/20'
              : process.threat === 'medium'
              ? 'bg-yellow-500/5 border-yellow-500/20'
              : 'bg-neutral-950/50 border-neutral-800'
          }`}
          style={{ marginLeft: `${depth * 24}px` }}
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              {depth > 0 && <ChevronRight className="w-4 h-4 text-neutral-600" />}
              <code className="text-sm font-mono text-neutral-200">{process.name}</code>
              <Badge variant="outline" className="text-xs">
                PID {process.pid}
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {process.user}
              </Badge>
            </div>
            {process.threat !== 'clean' && (
              <Badge
                variant={process.threat === 'critical' ? 'destructive' : 'secondary'}
                className="text-xs"
              >
                {process.threat}
              </Badge>
            )}
          </div>
          {process.cmdline && (
            <code className="text-xs text-neutral-400 block mt-2 pl-6">
              {process.cmdline}
            </code>
          )}
        </div>
        {process.children &&
          process.children.map((child: any) => renderProcess(child, depth + 1))}
      </div>
    );
  };

  return (
    <Card className="p-6 bg-neutral-900/50 border-neutral-800">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-green-500" />
          Process Execution Tree
        </h2>
        <Badge className="bg-red-500/10 text-red-400 border-red-500/20">
          6 Malicious Processes
        </Badge>
      </div>

      <div className="space-y-2">
        {processTree.map((process) => renderProcess(process))}
      </div>

      <div className="mt-4 pt-4 border-t border-neutral-800">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-neutral-400">Total Processes</p>
            <p className="text-lg text-neutral-200 mt-1">8</p>
          </div>
          <div>
            <p className="text-xs text-neutral-400">Injected</p>
            <p className="text-lg text-red-400 mt-1">2</p>
          </div>
          <div>
            <p className="text-xs text-neutral-400">Elevated</p>
            <p className="text-lg text-orange-400 mt-1">5</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
