import { Card } from './ui/card';
import { HardDrive, FileWarning, Lock, Trash2 } from 'lucide-react';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

interface FileSystemMonitorProps {
  compact?: boolean;
}

export function FileSystemMonitor({ compact = false }: FileSystemMonitorProps) {
  const fileOperations = [
    {
      time: '14:32:27',
      operation: 'ENCRYPT',
      file: 'C:\\Users\\Admin\\Documents\\financial_report.xlsx',
      newName: 'financial_report.xlsx.encrypted',
      icon: Lock,
      severity: 'critical',
    },
    {
      time: '14:32:26',
      operation: 'ENCRYPT',
      file: 'C:\\Users\\Admin\\Documents\\contracts.pdf',
      newName: 'contracts.pdf.encrypted',
      icon: Lock,
      severity: 'critical',
    },
    {
      time: '14:32:26',
      operation: 'DELETE',
      file: 'C:\\Users\\Admin\\Pictures\\vacation_2024.jpg',
      newName: null,
      icon: Trash2,
      severity: 'high',
    },
    {
      time: '14:32:25',
      operation: 'ENCRYPT',
      file: 'C:\\Users\\Admin\\Desktop\\presentation.pptx',
      newName: 'presentation.pptx.encrypted',
      icon: Lock,
      severity: 'critical',
    },
    {
      time: '14:32:25',
      operation: 'WRITE',
      file: 'C:\\Users\\Admin\\Desktop\\README_DECRYPT.txt',
      newName: null,
      icon: FileWarning,
      severity: 'critical',
    },
    {
      time: '14:32:24',
      operation: 'DELETE',
      file: 'C:\\Users\\Admin\\Documents\\backup.zip',
      newName: null,
      icon: Trash2,
      severity: 'high',
    },
    {
      time: '14:32:24',
      operation: 'ENCRYPT',
      file: 'C:\\Users\\Admin\\Documents\\database.mdb',
      newName: 'database.mdb.encrypted',
      icon: Lock,
      severity: 'critical',
    },
    {
      time: '14:32:23',
      operation: 'ENCRYPT',
      file: 'C:\\Users\\Admin\\Documents\\invoices_2025.xlsx',
      newName: 'invoices_2025.xlsx.encrypted',
      icon: Lock,
      severity: 'critical',
    },
  ];

  const stats = [
    { label: 'Files Encrypted', value: '1,847', color: 'text-red-400' },
    { label: 'Files Deleted', value: '923', color: 'text-orange-400' },
    { label: 'Files Modified', value: '2,156', color: 'text-yellow-400' },
  ];

  const displayOperations = compact ? fileOperations.slice(0, 4) : fileOperations;

  return (
    <Card className="p-6 bg-neutral-900/50 border-neutral-800">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg flex items-center gap-2">
          <HardDrive className="w-5 h-5 text-orange-500" />
          File System Activity
        </h2>
        <Badge className="bg-red-500/10 text-red-400 border-red-500/20">
          2,770 Operations
        </Badge>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-neutral-800">
        {stats.map((stat, idx) => (
          <div key={idx} className="text-center">
            <p className="text-xs text-neutral-400">{stat.label}</p>
            <p className={`text-xl mt-1 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* File Operations Log */}
      <div>
        <p className="text-sm text-neutral-400 mb-3">Recent File Operations</p>
        <ScrollArea className={compact ? 'h-[250px]' : 'h-[400px]'}>
          <div className="space-y-2 pr-4">
            {displayOperations.map((op, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border ${
                  op.severity === 'critical'
                    ? 'bg-red-500/5 border-red-500/20'
                    : 'bg-orange-500/5 border-orange-500/20'
                }`}
              >
                <div className="flex items-start gap-3 mb-2">
                  <op.icon
                    className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                      op.severity === 'critical' ? 'text-red-500' : 'text-orange-500'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge
                        variant={op.severity === 'critical' ? 'destructive' : 'secondary'}
                        className="text-xs"
                      >
                        {op.operation}
                      </Badge>
                      <span className="text-xs text-neutral-500 font-mono">{op.time}</span>
                    </div>
                    <code className="text-xs text-neutral-300 break-all block">{op.file}</code>
                    {op.newName && (
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-neutral-500">→</span>
                        <code className="text-xs text-red-400 break-all">{op.newName}</code>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </Card>
  );
}
