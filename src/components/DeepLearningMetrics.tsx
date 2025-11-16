import { Card } from './ui/card';
import { Brain, TrendingUp } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Badge } from './ui/badge';

export function DeepLearningMetrics() {
  const confidenceData = [
    { time: '0s', confidence: 45, threshold: 75 },
    { time: '2s', confidence: 62, threshold: 75 },
    { time: '4s', confidence: 78, threshold: 75 },
    { time: '6s', confidence: 85, threshold: 75 },
    { time: '8s', confidence: 91, threshold: 75 },
    { time: '10s', confidence: 94, threshold: 75 },
    { time: '12s', confidence: 98.7, threshold: 75 },
  ];

  const featureImportance = [
    { feature: 'File Encryption', score: 95 },
    { feature: 'Process Injection', score: 88 },
    { feature: 'Network Behavior', score: 82 },
    { feature: 'Registry Mods', score: 76 },
    { feature: 'API Calls', score: 71 },
  ];

  const radarData = [
    { subject: 'Encryption', A: 98, fullMark: 100 },
    { subject: 'Persistence', A: 85, fullMark: 100 },
    { subject: 'Evasion', A: 72, fullMark: 100 },
    { subject: 'C2 Comm', A: 91, fullMark: 100 },
    { subject: 'Payload', A: 88, fullMark: 100 },
    { subject: 'Privilege Esc', A: 79, fullMark: 100 },
  ];

  return (
    <Card className="p-6 bg-neutral-900/50 border-neutral-800">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-500" />
          Deep Learning Analysis
        </h2>
        <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20">
          Model: RansomNet-v3.2
        </Badge>
      </div>

      <div className="space-y-6">
        {/* Confidence Score Over Time */}
        <div>
          <p className="text-sm text-neutral-400 mb-3">Detection Confidence Over Time</p>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={confidenceData}>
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
              <Line type="monotone" dataKey="confidence" stroke="#a855f7" strokeWidth={2} dot={{ fill: '#a855f7' }} />
              <Line type="monotone" dataKey="threshold" stroke="#737373" strokeWidth={1} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Feature Importance */}
        <div>
          <p className="text-sm text-neutral-400 mb-3">Feature Importance Scores</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={featureImportance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis type="number" stroke="#737373" style={{ fontSize: '12px' }} />
              <YAxis type="category" dataKey="feature" stroke="#737373" style={{ fontSize: '12px' }} width={100} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0a0a',
                  border: '1px solid #262626',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="score" fill="#a855f7" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Behavioral Pattern Radar */}
        <div>
          <p className="text-sm text-neutral-400 mb-3">Behavioral Pattern Analysis</p>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#262626" />
              <PolarAngleAxis dataKey="subject" stroke="#737373" style={{ fontSize: '11px' }} />
              <PolarRadiusAxis stroke="#737373" style={{ fontSize: '10px' }} />
              <Radar name="Score" dataKey="A" stroke="#a855f7" fill="#a855f7" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Model Stats */}
        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-neutral-800">
          <div className="text-center">
            <p className="text-neutral-400 text-xs">Precision</p>
            <p className="text-emerald-400 mt-1">99.2%</p>
          </div>
          <div className="text-center">
            <p className="text-neutral-400 text-xs">Recall</p>
            <p className="text-emerald-400 mt-1">98.8%</p>
          </div>
          <div className="text-center">
            <p className="text-neutral-400 text-xs">F1-Score</p>
            <p className="text-emerald-400 mt-1">99.0%</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
