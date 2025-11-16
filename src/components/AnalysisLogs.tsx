import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { FileText, AlertCircle, CheckCircle } from 'lucide-react';

export function AnalysisLogs() {
  const logs = [
    {
      id: 'RAN-2025-1847',
      peakEntropy: 7.82,
      prediction: 'Malicious',
      confidence: 96.4,
      timestamp: '14:32:18',
      status: 'critical',
    },
    {
      id: 'RAN-2025-1846',
      peakEntropy: 7.65,
      prediction: 'Malicious',
      confidence: 94.7,
      timestamp: '14:31:45',
      status: 'critical',
    },
    {
      id: 'RAN-2025-1845',
      peakEntropy: 3.24,
      prediction: 'Benign',
      confidence: 92.1,
      timestamp: '14:30:12',
      status: 'clean',
    },
    {
      id: 'RAN-2025-1844',
      peakEntropy: 7.41,
      prediction: 'Malicious',
      confidence: 88.3,
      timestamp: '14:28:56',
      status: 'critical',
    },
    {
      id: 'RAN-2025-1843',
      peakEntropy: 4.12,
      prediction: 'Benign',
      confidence: 89.7,
      timestamp: '14:27:33',
      status: 'clean',
    },
    {
      id: 'RAN-2025-1842',
      peakEntropy: 7.29,
      prediction: 'Malicious',
      confidence: 91.2,
      timestamp: '14:26:08',
      status: 'critical',
    },
    {
      id: 'RAN-2025-1841',
      peakEntropy: 2.98,
      prediction: 'Benign',
      confidence: 94.5,
      timestamp: '14:24:41',
      status: 'clean',
    },
  ];

  return (
    <Card className="p-6 bg-white border-slate-200 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <FileText className="w-5 h-5 text-slate-600" />
        <div>
          <h3 className="text-lg text-slate-900">Recent RanSAP Analysis Logs</h3>
          <p className="text-sm text-slate-500">Latest Sample Results</p>
        </div>
      </div>

      <ScrollArea className="h-[280px]">
        <div className="space-y-2">
          {logs.map((log) => (
            <div
              key={log.id}
              className={`p-3 rounded-lg border transition-colors ${
                log.status === 'critical'
                  ? 'bg-red-50 border-red-200 hover:bg-red-100'
                  : 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {log.status === 'critical' ? (
                    <AlertCircle className="w-4 h-4 text-red-600" />
                  ) : (
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                  )}
                  <span className="text-sm text-slate-900 font-mono">{log.id}</span>
                </div>
                <span className="text-xs text-slate-500">{log.timestamp}</span>
              </div>
              
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <p className="text-slate-500">Peak Entropy</p>
                  <p className={`mt-0.5 ${
                    log.peakEntropy > 7 ? 'text-red-700' : 'text-emerald-700'
                  }`}>
                    {log.peakEntropy.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Prediction</p>
                  <Badge
                    variant={log.status === 'critical' ? 'destructive' : 'outline'}
                    className="mt-0.5 text-xs"
                  >
                    {log.prediction}
                  </Badge>
                </div>
                <div>
                  <p className="text-slate-500">Confidence</p>
                  <p className={`mt-0.5 ${
                    log.status === 'critical' ? 'text-red-700' : 'text-emerald-700'
                  }`}>
                    {log.confidence.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span>Showing 7 most recent samples</span>
        <button className="text-blue-600 hover:text-blue-700 hover:underline">
          View All Logs →
        </button>
      </div>
    </Card>
  );
}
