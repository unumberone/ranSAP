import { Card } from './ui/card';
import { Network, Globe, Server, ArrowUpDown } from 'lucide-react';
import { Badge } from './ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface NetworkActivityProps {
  compact?: boolean;
}

export function NetworkActivity({ compact = false }: NetworkActivityProps) {
  const trafficData = [
    { time: '0s', upload: 0, download: 0 },
    { time: '5s', upload: 12, download: 8 },
    { time: '10s', upload: 45, download: 23 },
    { time: '15s', upload: 128, download: 67 },
    { time: '20s', upload: 256, download: 142 },
    { time: '25s', upload: 384, download: 289 },
    { time: '30s', upload: 512, download: 456 },
  ];

  const connections = [
    {
      ip: '185.220.101.47',
      port: 9001,
      country: 'Netherlands',
      type: 'TOR Exit Node',
      protocol: 'HTTPS',
      bytes: '2.4 MB',
      status: 'active',
      threat: 'Critical',
    },
    {
      ip: '192.42.116.198',
      port: 443,
      country: 'Germany',
      type: 'C2 Server',
      protocol: 'HTTPS',
      bytes: '1.8 MB',
      status: 'active',
      threat: 'Critical',
    },
    {
      ip: '23.254.167.203',
      port: 80,
      country: 'United States',
      type: 'Bitcoin API',
      protocol: 'HTTP',
      bytes: '124 KB',
      status: 'closed',
      threat: 'Medium',
    },
  ];

  const dnsQueries = [
    { domain: 'a7f4k2m9p1.onion', type: 'TOR', status: 'Suspicious' },
    { domain: 'blockchain.info', type: 'API', status: 'Suspicious' },
    { domain: 'ipinfo.io', type: 'GeoIP', status: 'Suspicious' },
  ];

  return (
    <Card className="p-6 bg-neutral-900/50 border-neutral-800">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg flex items-center gap-2">
          <Network className="w-5 h-5 text-cyan-500" />
          Network Activity
        </h2>
        <Badge className="bg-red-500/10 text-red-400 border-red-500/20">
          3 Connections Detected
        </Badge>
      </div>

      {/* Traffic Chart */}
      {!compact && (
        <div className="mb-6">
          <p className="text-sm text-neutral-400 mb-3">Network Traffic (KB/s)</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={trafficData}>
              <defs>
                <linearGradient id="colorUpload" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorDownload" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="time" stroke="#737373" style={{ fontSize: '12px' }} />
              <YAxis stroke="#737373" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0a0a',
                  border: '1px solid #262626',
                  borderRadius: '8px',
                }}
              />
              <Area
                type="monotone"
                dataKey="upload"
                stroke="#06b6d4"
                fillOpacity={1}
                fill="url(#colorUpload)"
              />
              <Area
                type="monotone"
                dataKey="download"
                stroke="#8b5cf6"
                fillOpacity={1}
                fill="url(#colorDownload)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Active Connections */}
      <div className={compact ? '' : 'mb-6'}>
        <p className="text-sm text-neutral-400 mb-3">Detected Connections</p>
        <div className="space-y-2">
          {connections.slice(0, compact ? 3 : 3).map((conn, idx) => (
            <div
              key={idx}
              className="p-3 rounded-lg bg-neutral-950/50 border border-neutral-800"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2 flex-1">
                  <Server className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                  <code className="text-sm text-cyan-400 font-mono">
                    {conn.ip}:{conn.port}
                  </code>
                  <Badge variant="outline" className="text-xs">
                    {conn.protocol}
                  </Badge>
                </div>
                <Badge
                  variant={conn.threat === 'Critical' ? 'destructive' : 'secondary'}
                  className="text-xs"
                >
                  {conn.threat}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-xs text-neutral-400">
                <span>{conn.country}</span>
                <span>•</span>
                <span>{conn.type}</span>
                <span>•</span>
                <span>{conn.bytes} transferred</span>
                <span>•</span>
                <Badge
                  variant={conn.status === 'active' ? 'outline' : 'secondary'}
                  className="text-xs"
                >
                  {conn.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DNS Queries */}
      {!compact && (
        <div>
          <p className="text-sm text-neutral-400 mb-3">Suspicious DNS Queries</p>
          <div className="space-y-2">
            {dnsQueries.map((query, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-lg bg-neutral-950/50 border border-neutral-800"
              >
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-yellow-500" />
                  <code className="text-sm text-neutral-300 font-mono">{query.domain}</code>
                  <Badge variant="outline" className="text-xs">
                    {query.type}
                  </Badge>
                </div>
                <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20 text-xs">
                  {query.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
