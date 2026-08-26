import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ShieldCheck, Activity, Cpu, Server, CheckCircle2 } from 'lucide-react';

export function Hero() {
  // Animated Telemetry Dashboard State
  const [throughput, setThroughput] = useState(14820);
  const [latency, setLatency] = useState(14.2);
  const [activeTab, setActiveTab] = useState<'metrics' | 'agents' | 'logs'>('metrics');

  // Real-time telemetry tick simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setThroughput((prev) => prev + Math.floor(Math.random() * 40) - 18);
      setLatency((prev) => Number((prev + (Math.random() * 0.6 - 0.3)).toFixed(1)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="bg-white py-10 sm:py-20 lg:py-24 relative overflow-hidden w-full">
      {/* Background Gradient Glow */}
      <div className="absolute top-0 right-0 w-80 sm:w-96 h-80 sm:h-96 bg-[#0B5D34]/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column - Enterprise Narrative & Value Proposition (7 Cols) */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 w-full min-w-0">
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 bg-[#0B5D34]/10 rounded-full border border-[#0B5D34]/20 max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#0B5D34] animate-pulse shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold text-[#0B5D34] tracking-wide uppercase truncate">
                Applied Mathematics &amp; Software Systems
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#0D1B2A] leading-[1.15] tracking-tight break-words">
              Where Applied Mathematics Meets Enterprise Software
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-[#4A5568] leading-relaxed font-normal max-w-2xl break-words">
              We design, build, and govern resilient digital systems, predictive data engines, and cloud-native architectures for high-consequence industries.
            </p>

            {/* Key Assurance Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-2 w-full">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0D1B2A] bg-[#F8FAFC] p-2.5 rounded-lg border border-gray-200">
                <CheckCircle2 className="w-4 h-4 text-[#0B5D34] shrink-0" />
                <span className="truncate">Stochastic Modeling</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0D1B2A] bg-[#F8FAFC] p-2.5 rounded-lg border border-gray-200">
                <CheckCircle2 className="w-4 h-4 text-[#0B5D34] shrink-0" />
                <span className="truncate">Zero-Trust DevSecOps</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0D1B2A] bg-[#F8FAFC] p-2.5 rounded-lg border border-gray-200">
                <CheckCircle2 className="w-4 h-4 text-[#0B5D34] shrink-0" />
                <span className="truncate">Sub-50ms Microservices</span>
              </div>
            </div>

            {/* Dual Enterprise Action Triggers */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-3 sm:pt-4 w-full">
              <Link
                to="/platforms"
                className="w-full sm:w-auto px-6 py-3.5 bg-[#0B5D34] hover:bg-[#074224] text-white text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Explore Software Platforms</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/architecture/cloud-native"
                className="w-full sm:w-auto px-6 py-3.5 border-2 border-[#0D1B2A] text-[#0D1B2A] hover:bg-[#0D1B2A] hover:text-white text-sm font-bold rounded-xl transition-all text-center cursor-pointer shadow-sm"
              >
                View Architecture &amp; Case Studies
              </Link>
            </div>
          </div>

          {/* Right Column - Interactive Telemetry & Systems Control Dashboard (5 Cols) */}
          <div className="lg:col-span-5 w-full min-w-0">
            <div className="bg-[#0D1B2A] text-white rounded-2xl p-4 sm:p-6 shadow-2xl border border-white/10 relative overflow-hidden w-full">
              
              {/* Dashboard Header Bar */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 sm:pb-4 mb-4">
                <div className="flex items-center gap-1.5 sm:gap-2 truncate">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#C0392B] shrink-0" />
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-400 shrink-0" />
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#0B5D34] shrink-0" />
                  <span className="ml-1 sm:ml-2 text-[10px] sm:text-xs font-mono font-semibold text-gray-400 truncate">
                    telemetry.infortechmatics.internal
                  </span>
                </div>
                <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[#0B5D34]/30 rounded text-[9px] sm:text-[10px] text-green-400 font-mono shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                  <span>LIVE</span>
                </div>
              </div>

              {/* Dashboard Nav Tabs */}
              <div className="flex gap-1 sm:gap-2 mb-4 bg-white/5 p-1 rounded-lg">
                <button
                  onClick={() => setActiveTab('metrics')}
                  className={`flex-1 py-1.5 text-[10px] sm:text-xs font-mono font-semibold rounded transition-colors truncate ${
                    activeTab === 'metrics' ? 'bg-[#0B5D34] text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  System Metrics
                </button>
                <button
                  onClick={() => setActiveTab('agents')}
                  className={`flex-1 py-1.5 text-[10px] sm:text-xs font-mono font-semibold rounded transition-colors truncate ${
                    activeTab === 'agents' ? 'bg-[#0B5D34] text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Agent Mesh
                </button>
                <button
                  onClick={() => setActiveTab('logs')}
                  className={`flex-1 py-1.5 text-[10px] sm:text-xs font-mono font-semibold rounded transition-colors truncate ${
                    activeTab === 'logs' ? 'bg-[#0B5D34] text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Telemetry Log
                </button>
              </div>

              {/* Tab Content Display */}
              {activeTab === 'metrics' && (
                <div className="space-y-3 sm:space-y-4">
                  {/* Real-Time Metric Cards */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <div className="bg-white/5 p-3 sm:p-3.5 rounded-xl border border-white/10">
                      <div className="flex items-center justify-between text-[11px] sm:text-xs text-gray-400 mb-1">
                        <span className="truncate">Throughput</span>
                        <Activity className="w-3.5 h-3.5 text-[#0B5D34] shrink-0" />
                      </div>
                      <div className="text-base sm:text-xl font-bold font-mono text-white truncate">
                        {throughput.toLocaleString()} <span className="text-[10px] sm:text-xs text-gray-400 font-sans">req/s</span>
                      </div>
                    </div>

                    <div className="bg-white/5 p-3 sm:p-3.5 rounded-xl border border-white/10">
                      <div className="flex items-center justify-between text-[11px] sm:text-xs text-gray-400 mb-1">
                        <span className="truncate">Avg Latency</span>
                        <Cpu className="w-3.5 h-3.5 text-green-400 shrink-0" />
                      </div>
                      <div className="text-base sm:text-xl font-bold font-mono text-green-400 truncate">
                        {latency} <span className="text-[10px] sm:text-xs text-gray-400 font-sans">ms</span>
                      </div>
                    </div>
                  </div>

                  {/* Animated Graph Visual */}
                  <div className="bg-white/5 p-3 sm:p-4 rounded-xl border border-white/10 space-y-2">
                    <div className="flex justify-between items-center text-[10px] sm:text-xs font-mono text-gray-300">
                      <span>Stochastic Forecast Model</span>
                      <span className="text-green-400 font-bold">99.98%</span>
                    </div>
                    <div className="h-14 sm:h-16 flex items-end gap-1 sm:gap-1.5 pt-2">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 95, 75, 88, 92, 100, 85].map((val, idx) => (
                        <div
                          key={idx}
                          className="flex-1 bg-gradient-to-t from-[#0B5D34] to-green-400 rounded-t transition-all duration-500"
                          style={{ height: `${val}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* System Status Row */}
                  <div className="bg-[#0B5D34]/20 border border-[#0B5D34]/40 p-2.5 sm:p-3 rounded-xl flex items-center justify-between text-[11px] sm:text-xs">
                    <div className="flex items-center gap-2 truncate">
                      <ShieldCheck className="w-4 h-4 text-green-400 shrink-0" />
                      <span className="font-mono text-gray-200 truncate">Zero-Trust Cluster Status</span>
                    </div>
                    <span className="font-bold text-green-400 shrink-0">OPTIMAL</span>
                  </div>
                </div>
              )}

              {activeTab === 'agents' && (
                <div className="space-y-2.5 sm:space-y-3 font-mono text-[11px] sm:text-xs">
                  <div className="p-2.5 sm:p-3 bg-white/5 rounded-lg border border-white/10 flex justify-between items-center gap-2">
                    <div className="flex items-center gap-2 truncate">
                      <Server className="w-4 h-4 text-green-400 shrink-0" />
                      <span className="truncate">Pipeline Reliability Agent</span>
                    </div>
                    <span className="px-2 py-0.5 bg-green-500/20 text-green-400 rounded text-[9px] shrink-0">ACTIVE</span>
                  </div>
                  <div className="p-2.5 sm:p-3 bg-white/5 rounded-lg border border-white/10 flex justify-between items-center gap-2">
                    <div className="flex items-center gap-2 truncate">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="truncate">Zero-Knowledge Encryption Mesh</span>
                    </div>
                    <span className="px-2 py-0.5 bg-green-500/20 text-green-400 rounded text-[9px] shrink-0">VERIFIED</span>
                  </div>
                  <div className="p-2.5 sm:p-3 bg-white/5 rounded-lg border border-white/10 flex justify-between items-center gap-2">
                    <div className="flex items-center gap-2 truncate">
                      <Activity className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="truncate">Degradation Predictor Engine</span>
                    </div>
                    <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 rounded text-[9px] shrink-0">ACTIVE</span>
                  </div>
                </div>
              )}

              {activeTab === 'logs' && (
                <div className="bg-black/40 p-3 rounded-lg font-mono text-[10px] sm:text-[11px] space-y-1.5 text-gray-300 h-36 sm:h-40 overflow-y-auto border border-white/10 custom-scrollbar">
                  <p className="text-green-400">[INFO] Telemetry mesh initialized across 38 nodes.</p>
                  <p>[INFO] Ingesting time-series data at {throughput} req/sec.</p>
                  <p className="text-blue-400">[MODEL] Recalibrating stochastic failure distribution curves.</p>
                  <p className="text-green-400">[SEC] Zero-trust token rotation executed in 2.1ms.</p>
                  <p>[INFO] Zero anomaly breaches detected in last 24h window.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}