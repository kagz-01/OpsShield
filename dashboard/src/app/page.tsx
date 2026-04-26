import React from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Fingerprint, 
  Clock, 
  ChevronRight,
  Plus
} from 'lucide-react';

export default async function Home() {
  let artifacts = [];
  let alerts = [];
  try {
    const [artifactsRes, alertsRes] = await Promise.all([
      fetch('http://127.0.0.1:8000/artifacts/', { cache: 'no-store' }),
      fetch('http://127.0.0.1:8000/alerts/', { cache: 'no-store' })
    ]);
    
    if (artifactsRes.ok) artifacts = await artifactsRes.json();
    if (alertsRes.ok) alerts = await alertsRes.json();
  } catch (error) {
    console.error("Failed to fetch dashboard data:", error);
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Security Overview</h1>
          <p className="text-slate-400">Monitoring autonomous DevSecOps and Blockchain integrity.</p>
        </div>
        <button className="flex items-center space-x-2 bg-primary hover:bg-primary/80 text-background font-bold px-4 py-2 rounded-lg transition-all glow-primary">
          <Plus className="w-4 h-4" />
          <span>New Manual Scan</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Security Score', value: (100 - alerts.length * 2).toString() + '/100', icon: ShieldCheck, color: 'text-green-500' },
          { label: 'Active Artifacts', value: artifacts.length.toString(), icon: Fingerprint, color: 'text-primary' },
          { label: 'Critical Vulns', value: alerts.filter((a: any) => a.priority === 'Critical' || a.priority === 'Emergency').length.toString(), icon: AlertTriangle, color: 'text-slate-500' },
          { label: 'Recent Proofs', value: artifacts.filter((a: any) => a.blockchain_tx_hash).length.toString(), icon: Clock, color: 'text-amber-500' },
        ].map((stat) => (
          <div key={stat.label} className="glass p-6 rounded-2xl border border-white/5 space-y-4">
            <div className="flex justify-between items-start">
              <div className={stat.color}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Live</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Scans */}
        <div className="lg:col-span-2 glass rounded-2xl border border-white/5 overflow-hidden">
          <div className="p-6 border-b border-white/5 flex justify-between items-center">
            <h2 className="text-lg font-bold text-white">Recent Security Scans</h2>
            <button className="text-sm text-primary hover:underline flex items-center">
              View all <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-slate-400 text-xs uppercase font-bold">
                <tr>
                  <th className="px-6 py-4">Artifact ID</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">SBOM</th>
                  <th className="px-6 py-4">Blockchain</th>
                  <th className="px-6 py-4">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {artifacts.length === 0 ? (
                   <tr>
                     <td colSpan={5} className="px-6 py-8 text-center text-slate-500">No artifacts found. Start a scan to see results.</td>
                   </tr>
                ) : (
                  artifacts.map((artifact: any) => (
                    <tr key={artifact.id} className="hover:bg-white/5 transition-colors group cursor-pointer">
                      <td className="px-6 py-4 font-medium text-white font-mono text-xs">
                        {artifact.image_hash.substring(0, 16)}...
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                          artifact.is_valid ? 'bg-green-500/20 text-green-500' : 'bg-amber-500/20 text-amber-500'
                        }`}>
                          {artifact.is_valid ? 'Clean' : 'Warning'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-400">{artifact.sbom_hash ? 'Verified' : 'Missing'}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-1 text-primary">
                          <ShieldCheck className="w-3 h-3" />
                          <span className="text-[10px] font-bold">{artifact.blockchain_tx_hash ? 'Anchored' : 'Pending'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500">Live</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Threat Intelligence / Alerts */}
        <div className="glass rounded-2xl border border-white/5 p-6 space-y-6">
          <h2 className="text-lg font-bold text-white">Runtime Alerts (Falco)</h2>
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {alerts.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-4">No active threats detected.</p>
            ) : (
              alerts.map((alert: any) => (
                <div key={alert.id} className="flex items-start space-x-4 p-3 rounded-xl hover:bg-white/5 transition-colors border border-white/5">
                  <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                    ['Emergency', 'Alert', 'Critical'].includes(alert.priority) ? 'bg-danger animate-pulse' : 
                    ['Error', 'Warning'].includes(alert.priority) ? 'bg-amber-500' : 'bg-slate-500'
                  }`} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-200 truncate">{alert.rule}</p>
                    <p className="text-[10px] text-slate-500 leading-tight mt-1">{alert.output}</p>
                    <p className="text-[10px] text-primary mt-2 font-bold uppercase tracking-tighter">{alert.priority} • {alert.hostname}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          <button className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-slate-400 transition-colors">
            Configure Threat Feed
          </button>
        </div>
      </div>
    </div>
  );
}
