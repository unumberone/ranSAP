import { Card } from './ui/card';
import { Box, FileCode, Database, Cpu, HardDrive, Network } from 'lucide-react';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function SandboxResults() {
  const sandboxInfo = {
    filename: 'ransomware_sample.exe',
    md5: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
    sha256: '7f8e9d0c1b2a3948576869707a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b',
    fileSize: '2.4 MB',
    fileType: 'PE32 executable (GUI) Intel 80386, for MS Windows',
    submittedAt: '2025-10-29 14:32:05 UTC',
    analysisTime: '45 seconds',
    environment: 'Windows 10 x64 (Build 19045)',
  };

  const apiCalls = [
    { api: 'CreateFileW', count: 1847, category: 'File Operations', risk: 'High' },
    { api: 'WriteFile', count: 1845, category: 'File Operations', risk: 'High' },
    { api: 'DeleteFileW', count: 923, category: 'File Operations', risk: 'Critical' },
    { api: 'RegSetValueExW', count: 156, category: 'Registry', risk: 'Medium' },
    { api: 'CreateProcessW', count: 12, category: 'Process', risk: 'High' },
    { api: 'VirtualAllocEx', count: 8, category: 'Memory', risk: 'High' },
    { api: 'WriteProcessMemory', count: 8, category: 'Process Injection', risk: 'Critical' },
    { api: 'InternetOpenW', count: 4, category: 'Network', risk: 'Medium' },
  ];

  const droppedFiles = [
    { path: 'C:\\Users\\Admin\\Desktop\\README_DECRYPT.txt', type: 'Ransom Note', size: '2.1 KB' },
    { path: 'C:\\Windows\\Temp\\ransomware_copy.exe', type: 'Malware Copy', size: '2.4 MB' },
    { path: 'C:\\ProgramData\\config.dat', type: 'Config File', size: '438 bytes' },
    { path: 'C:\\Users\\Admin\\AppData\\Roaming\\keys.dat', type: 'Encryption Keys', size: '1.2 KB' },
  ];

  const networkConnections = [
    { ip: '185.220.101.47', port: 9001, protocol: 'TOR', status: 'C2 Communication' },
    { ip: '192.42.116.198', port: 443, protocol: 'HTTPS', status: 'Data Exfiltration' },
    { ip: '23.254.167.203', port: 80, protocol: 'HTTP', status: 'Bitcoin API' },
  ];

  const registryModifications = [
    { key: 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', value: 'WindowsUpdate', action: 'Create' },
    { key: 'HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System', value: 'EnableLUA', action: 'Modify' },
    { key: 'HKCU\\Software\\Classes\\.txt', value: 'EncryptedFile', action: 'Create' },
  ];

  return (
    <div className="space-y-6">
      {/* Sandbox Header */}
      <Card className="p-6 bg-neutral-900/50 border-neutral-800">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <Box className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h2 className="text-lg">Sandbox Execution Results</h2>
              <p className="text-sm text-slate-400">Isolated environment analysis complete</p>
            </div>
          </div>
          <Badge className="bg-red-500/10 text-red-400 border-red-500/20">Malicious</Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-slate-400">File Name</p>
            <p className="text-sm mt-1 font-mono">{sandboxInfo.filename}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">File Size</p>
            <p className="text-sm mt-1">{sandboxInfo.fileSize}</p>
          </div>
          <div>
            <p className="text-xs text-neutral-400">Analysis Time</p>
            <p className="text-sm mt-1">{sandboxInfo.analysisTime}</p>
          </div>
          <div>
            <p className="text-xs text-neutral-400">Environment</p>
            <p className="text-sm mt-1">{sandboxInfo.environment}</p>
          </div>
        </div>

        <div className="mt-4 p-3 bg-neutral-950/50 rounded-lg border border-neutral-800">
          <p className="text-xs text-neutral-400 mb-1">SHA-256</p>
          <p className="text-xs font-mono break-all text-neutral-300">{sandboxInfo.sha256}</p>
        </div>
      </Card>

      {/* Detailed Results Tabs */}
      <Tabs defaultValue="api" className="space-y-4">
        <TabsList className="bg-neutral-900 border border-neutral-800">
          <TabsTrigger value="api">API Calls</TabsTrigger>
          <TabsTrigger value="files">Dropped Files</TabsTrigger>
          <TabsTrigger value="network">Network</TabsTrigger>
          <TabsTrigger value="registry">Registry</TabsTrigger>
        </TabsList>

        <TabsContent value="api">
          <Card className="p-6 bg-neutral-900/50 border-neutral-800">
            <div className="flex items-center gap-2 mb-4">
              <Cpu className="w-5 h-5 text-blue-500" />
              <h3 className="text-lg">API Call Analysis</h3>
            </div>
            <div className="space-y-2">
              {apiCalls.map((call, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg bg-neutral-950/50 border border-neutral-800"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <code className="text-sm text-blue-400">{call.api}</code>
                    <Badge variant="outline" className="text-xs">
                      {call.category}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-neutral-400 font-mono">{call.count} calls</span>
                    <Badge
                      variant={call.risk === 'Critical' ? 'destructive' : 'secondary'}
                      className="text-xs min-w-[70px] justify-center"
                    >
                      {call.risk}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="files">
          <Card className="p-6 bg-neutral-900/50 border-neutral-800">
            <div className="flex items-center gap-2 mb-4">
              <FileCode className="w-5 h-5 text-blue-500" />
              <h3 className="text-lg">Dropped & Modified Files</h3>
            </div>
            <div className="space-y-2">
              {droppedFiles.map((file, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-neutral-950/50 border border-neutral-800"
                >
                  <div className="flex items-start justify-between mb-2">
                    <code className="text-sm text-emerald-400 break-all flex-1">{file.path}</code>
                    <Badge variant="outline" className="text-xs ml-2">
                      {file.size}
                    </Badge>
                  </div>
                  <Badge className="bg-red-500/10 text-red-400 border-red-500/20 text-xs">
                    {file.type}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="network">
          <Card className="p-6 bg-neutral-900/50 border-neutral-800">
            <div className="flex items-center gap-2 mb-4">
              <Network className="w-5 h-5 text-blue-500" />
              <h3 className="text-lg">Network Connections</h3>
            </div>
            <div className="space-y-2">
              {networkConnections.map((conn, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg bg-neutral-950/50 border border-neutral-800"
                >
                  <div className="flex items-center gap-3">
                    <code className="text-sm text-blue-400 font-mono">{conn.ip}</code>
                    <span className="text-neutral-600">:</span>
                    <code className="text-sm text-neutral-400 font-mono">{conn.port}</code>
                    <Badge variant="outline" className="text-xs">
                      {conn.protocol}
                    </Badge>
                  </div>
                  <Badge className="bg-red-500/10 text-red-400 border-red-500/20 text-xs">
                    {conn.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="registry">
          <Card className="p-6 bg-neutral-900/50 border-neutral-800">
            <div className="flex items-center gap-2 mb-4">
              <Database className="w-5 h-5 text-blue-500" />
              <h3 className="text-lg">Registry Modifications</h3>
            </div>
            <div className="space-y-2">
              {registryModifications.map((reg, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-neutral-950/50 border border-neutral-800"
                >
                  <div className="flex items-start justify-between mb-2">
                    <code className="text-sm text-purple-400 break-all flex-1">{reg.key}</code>
                    <Badge variant="outline" className="text-xs ml-2">
                      {reg.action}
                    </Badge>
                  </div>
                  <p className="text-xs text-neutral-400">
                    Value: <span className="text-neutral-300">{reg.value}</span>
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
