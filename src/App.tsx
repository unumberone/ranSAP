import { useState } from 'react';
import { RanSAPMetrics } from './components/RanSAPMetrics';
import { StorageIOTimeline } from './components/StorageIOTimeline';
import { ModelConfidence } from './components/ModelConfidence';
import { FeatureImportance } from './components/FeatureImportance';
import { LBAAccessPattern } from './components/LBAAccessPattern';
import { AnalysisLogs } from './components/AnalysisLogs';
import { Shield, FlaskConical, Gauge, Settings, Clock, LayoutDashboard, Activity } from 'lucide-react';

export default function App() {
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'RanSAP Dashboard', icon: LayoutDashboard },
    { id: 'behavioral', label: 'Sample Behavioral Analysis', icon: FlaskConical },
    { id: 'model', label: 'Deep Learning Model', icon: Gauge },
    { id: 'management', label: 'Model Management', icon: Settings },
    { id: 'history', label: 'History & Reports', icon: Clock },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-50 border border-red-200 rounded-lg">
              <Shield className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h1 className="text-lg text-slate-900">RanSAP</h1>
              <p className="text-xs text-slate-500">Ransomware Analysis</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <div className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeMenu === item.id
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>

        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 rounded-lg border border-emerald-200">
            <Activity className="w-4 h-4 text-emerald-600" />
            <span className="text-xs text-emerald-700">Analysis Complete</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 shadow-sm">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl text-slate-900">Ransomware Storage Access Pattern Analysis</h2>
                <p className="text-slate-500 text-sm mt-1">Behavioral Detection & Deep Learning Classification</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
                  <span className="text-sm text-red-700">Threat Detected</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-8 overflow-auto bg-slate-50">
          <div className="space-y-6 max-w-[1600px]">
            {/* KPI Metrics */}
            <RanSAPMetrics />

            {/* Main Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <StorageIOTimeline />
              </div>
              <div>
                <ModelConfidence />
              </div>
            </div>

            {/* Auxiliary Widgets */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <FeatureImportance />
              <LBAAccessPattern />
              <AnalysisLogs />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
