import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Zap, Shield, Cpu, ArrowRight, Info, CheckCircle2, Sparkles, Terminal, Crosshair, Radar, Globe, Lock, Unlock, Archive, Trash2, Save, History } from 'lucide-react';
import { MODELS, AIModel } from './constants/models';
import { huntModels, HuntResult } from './services/geminiService';

interface SavedHunt {
  id: string;
  timestamp: number;
  useCase: string;
  result: HuntResult;
  notes?: string;
}

export default function App() {
  const [step, setStep] = useState<'landing' | 'discovery' | 'scanning' | 'results'>('landing');
  const [useCase, setUseCase] = useState('');
  const [currentNotes, setCurrentNotes] = useState('');
  const [huntResult, setHuntResult] = useState<HuntResult | null>(null);
  const [showReasoning, setShowReasoning] = useState(false);
  const [neuralTrace, setNeuralTrace] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [savedHunts, setSavedHunts] = useState<SavedHunt[]>([]);
  const [vaultSearchQuery, setVaultSearchQuery] = useState('');

  // Load saved hunts on mount
  useEffect(() => {
    const stored = localStorage.getItem('model_hunts');
    if (stored) {
      try {
        setSavedHunts(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to load saved hunts", e);
      }
    }
  }, []);

  // Save hunts to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('model_hunts', JSON.stringify(savedHunts));
  }, [savedHunts]);

  const handleStartHunt = async () => {
    if (!useCase.trim()) return;
    setStep('scanning');
    setError(null);
    setCurrentNotes('');
    setNeuralTrace('');
    
    try {
      const result = await huntModels(useCase, (chunk) => {
        setNeuralTrace(prev => (prev + chunk).slice(-1000)); // Keep last 1000 chars for legibility
      });
      setHuntResult(result);
      setStep('results');
    } catch (err: any) {
      setError(err.message || "The hunt failed. The models are hiding. Try again later.");
      setStep('discovery');
    }
  };

  const saveCurrentHunt = () => {
    if (!huntResult || !useCase) return;
    
    // Check if already saved
    const existingIndex = savedHunts.findIndex(h => h.useCase === useCase);
    
    if (existingIndex !== -1) {
      // Update existing
      const updated = [...savedHunts];
      updated[existingIndex] = {
        ...updated[existingIndex],
        notes: currentNotes
      };
      setSavedHunts(updated);
      return;
    }

    const newHunt: SavedHunt = {
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now(),
      useCase,
      result: huntResult,
      notes: currentNotes
    };
    setSavedHunts([newHunt, ...savedHunts]);
  };

  const deleteHunt = (id: string) => {
    setSavedHunts(savedHunts.filter(h => h.id !== id));
  };

  const loadSavedHunt = (hunt: SavedHunt) => {
    setUseCase(hunt.useCase);
    setHuntResult(hunt.result);
    setCurrentNotes(hunt.notes || '');
    setStep('results');
  };

  const filteredHunts = savedHunts.filter(hunt => {
    const query = vaultSearchQuery.toLowerCase();
    const matchesUseCase = hunt.useCase.toLowerCase().includes(query);
    const matchesNotes = hunt.notes?.toLowerCase().includes(query);
    const matchesModels = hunt.result.recommendedModels.some(model => 
      model.name.toLowerCase().includes(query) || 
      model.provider.toLowerCase().includes(query)
    );
    return matchesUseCase || matchesNotes || matchesModels;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-[#EDEDED] font-sans selection:bg-[#F27D26] selection:text-black overflow-x-hidden">
      {/* Background Grid Effect */}
      <div className="fixed inset-0 z-0 opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#EDEDED 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      
      {/* Scanning Overlay */}
      <AnimatePresence>
        {step === 'scanning' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-6"
          >
            <div className="relative mb-8 text-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="w-48 h-48 border border-[#F27D26]/20 rounded-full flex items-center justify-center mx-auto"
              >
                <div className="w-40 h-40 border border-[#F27D26]/40 rounded-full flex items-center justify-center">
                  <div className="w-32 h-32 border border-[#F27D26]/60 rounded-full flex items-center justify-center">
                    <Radar className="w-12 h-12 text-[#F27D26] animate-pulse" />
                  </div>
                </div>
              </motion.div>
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-[#F27D26]/5 rounded-full blur-3xl"
              />
            </div>

            <div className="w-full max-w-lg space-y-4">
              <div className="flex justify-between items-end mb-2">
                <div className="text-[10px] font-mono text-[#F27D26] uppercase tracking-[0.4em] animate-pulse">Scanning Global Neural Fabric...</div>
                <div className="text-[10px] font-mono text-[#F27D26] opacity-40 uppercase">E-Audit in Progress</div>
              </div>
              
              <div className="w-full h-1 bg-[#F27D26]/10 overflow-hidden">
                <motion.div 
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 60, ease: "linear" }}
                  className="h-full bg-[#F27D26]"
                />
              </div>

              <div className="bg-black border border-[#F27D26]/30 p-4 h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black z-10 pointer-events-none" />
                <div className="font-mono text-[9px] text-[#F27D26] opacity-80 break-all space-y-1">
                  <div className="flex items-center gap-2 opacity-100 mb-2">
                    <Terminal className="w-3 h-3" />
                    <span className="animate-pulse text-[8px]">LIVE_SIGNAL_TRACE_ACTIVE...</span>
                  </div>
                  <div className="leading-tight">
                    {neuralTrace || "Initializing encrypted downlink... Waiting for neural activity..."}
                    <motion.span 
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="inline-block w-1 h-3 bg-[#F27D26] ml-1 align-middle"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-center pt-4">
                <p className="text-[8px] font-mono uppercase text-[#EDEDED]/30 tracking-widest text-center max-w-xs">
                  Surfacing epistemological outliers. Link unstable due to high reasoning density. Hard timeout: 60s.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="relative z-10 flex justify-between items-center p-6 border-b border-[#EDEDED]/5 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#F27D26] rounded-sm flex items-center justify-center">
            <Crosshair className="text-black w-6 h-6" />
          </div>
          <div>
            <span className="font-mono text-xl tracking-tighter font-bold uppercase block leading-none">ModelHunter</span>
            <span className="text-[8px] font-mono uppercase tracking-[0.3em] opacity-40">Niche Intelligence v3.1</span>
          </div>
        </div>
        <div className="hidden md:flex gap-8 text-[8px] font-mono uppercase tracking-[0.2em] opacity-40 items-center">
          {savedHunts.length > 0 && (
            <button 
              onClick={() => {
                setStep('landing');
                setTimeout(() => {
                  document.getElementById('intelligence-vault')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="flex items-center gap-2 hover:text-[#F27D26] transition-colors mr-4 border-r border-[#EDEDED]/10 pr-4"
            >
              <Archive className="w-3 h-3" /> Vault ({savedHunts.length})
            </button>
          )}
          <span className="text-[7px] opacity-50 mr-2">System Status:</span>
          <div className="flex items-center gap-2"><Globe className="w-3 h-3 text-[#F27D26]" /> Index: Live</div>
          <div className="flex items-center gap-2"><Lock className="w-3 h-3 text-[#F27D26]" /> Repos: Scanned</div>
          <div className="flex items-center gap-2"><Unlock className="w-3 h-3 text-[#F27D26]" /> Access: Open</div>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <AnimatePresence mode="wait">
          {step === 'landing' && (
            <motion.div 
              key="landing"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="max-w-5xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-[#F27D26]/30 bg-[#F27D26]/5 text-[#F27D26] text-[10px] uppercase tracking-[0.2em] mb-8 font-mono">
                <Terminal className="w-3 h-3" />
                <span>System Status: Aggressive Discovery Mode</span>
              </div>
              
              <h1 className="text-8xl md:text-9xl font-black tracking-tighter leading-[0.8] mb-8 uppercase italic">
                Hunt the <br />
                <span className="text-[#F27D26]">Unseen.</span>
              </h1>
              
              <p className="text-2xl text-[#EDEDED]/60 max-w-3xl mb-12 leading-tight font-light">
                Forget the "Big Three." We hunt for niche, high-performance models hidden in the global landscape 
                and find the exact hacks to use them for free.
              </p>

              <div className="flex flex-col sm:flex-row gap-6">
                <button 
                  onClick={() => setStep('discovery')}
                  className="px-10 py-5 bg-[#F27D26] text-black font-black uppercase tracking-widest text-sm flex items-center gap-4 hover:bg-white transition-all group"
                >
                  Initiate Hunt
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
                <div className="flex items-center gap-4 px-6 py-5 border border-[#EDEDED]/10 font-mono text-[10px] uppercase tracking-widest opacity-60">
                  <Radar className="w-4 h-4 text-[#F27D26]" />
                  Scanning 142,000+ Models
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-32 border-t border-[#EDEDED]/5 pt-12">
                <Stat label="Niche Models" value="84k+" />
                <Stat label="Free Access Points" value="1.2k" />
                <Stat label="Global Repos" value="12" />
                <Stat label="Latency Avg" value="14ms" />
              </div>

              {/* Saved Intelligence Vault */}
              <div id="intelligence-vault" className="mt-32">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                  <div className="flex items-center gap-4">
                    <Archive className="w-6 h-6 text-[#F27D26]" />
                    <h2 className="text-4xl font-black tracking-tighter uppercase italic">Intelligence Vault</h2>
                  </div>
                  
                  {savedHunts.length > 0 && (
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F27D26] opacity-40" />
                      <input 
                        type="text"
                        value={vaultSearchQuery}
                        onChange={(e) => setVaultSearchQuery(e.target.value)}
                        placeholder="Search by use case, notes, or model..."
                        className="w-full bg-[#0A0A0A] border border-[#EDEDED]/10 py-3 pl-12 pr-4 text-[10px] font-mono uppercase tracking-widest focus:outline-none focus:border-[#F27D26] transition-colors placeholder:opacity-20"
                      />
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px flex-1 bg-[#EDEDED]/10" />
                  <span className="font-mono text-[10px] opacity-30">
                    {savedHunts.length > 0 
                      ? (vaultSearchQuery ? `${filteredHunts.length} Results Found` : `${savedHunts.length} Targets Archived`)
                      : "No Intelligence Archived"
                    }
                  </span>
                </div>

                {savedHunts.length > 0 ? (
                  filteredHunts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredHunts.map((hunt) => (
                        <motion.div 
                          key={hunt.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-[#0A0A0A] border border-[#EDEDED]/5 p-8 relative group hover:border-[#F27D26]/40 transition-all"
                        >
                          <div className="text-[8px] font-mono uppercase text-[#F27D26] mb-4 tracking-widest opacity-60">
                            {new Date(hunt.timestamp).toLocaleDateString()} // {new Date(hunt.timestamp).toLocaleTimeString()}
                          </div>
                          <h3 className="text-xl font-black tracking-tighter uppercase italic mb-4 line-clamp-2 leading-none group-hover:text-[#F27D26] transition-colors">
                            {hunt.useCase}
                          </h3>
                          {hunt.notes && (
                            <p className="text-[10px] font-mono uppercase tracking-wider text-[#EDEDED]/40 mb-6 line-clamp-2 italic">
                              "{hunt.notes}"
                            </p>
                          )}
                          
                          {/* Quick Model Preview */}
                          <div className="flex flex-wrap gap-2 mb-6">
                            {hunt.result.recommendedModels.slice(0, 2).map(m => (
                              <span key={m.id} className="text-[7px] font-mono uppercase bg-[#EDEDED]/5 px-1.5 py-0.5 border border-[#EDEDED]/10 opacity-40">
                                {m.name}
                              </span>
                            ))}
                            {hunt.result.recommendedModels.length > 2 && (
                              <span className="text-[7px] font-mono uppercase opacity-20">+{hunt.result.recommendedModels.length - 2} more</span>
                            )}
                          </div>

                          <div className="flex gap-4">
                            <button 
                              onClick={() => loadSavedHunt(hunt)}
                              className="flex-1 py-3 bg-[#EDEDED]/5 border border-[#EDEDED]/10 text-[9px] font-mono uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                            >
                              Re-Open Intelligence
                            </button>
                            <button 
                              onClick={() => deleteHunt(hunt.id)}
                              className="p-3 bg-red-500/5 border border-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-20 text-center border border-dashed border-[#EDEDED]/10">
                      <div className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-30">No intelligence matches your query</div>
                    </div>
                  )
                ) : (
                  <div className="py-24 text-center border border-dashed border-[#EDEDED]/5 bg-[#0A0A0A]/30">
                    <Archive className="w-8 h-8 text-[#EDEDED]/10 mx-auto mb-4" />
                    <div className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-20 mb-2">Vault Empty</div>
                    <p className="text-[8px] font-mono uppercase tracking-widest opacity-10">Perform a hunt and archive the results to populate this sector</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {step === 'discovery' && (
            <motion.div 
              key="discovery"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="max-w-3xl mx-auto"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-1 bg-[#EDEDED]/10" />
                <h2 className="text-2xl font-bold tracking-tighter uppercase italic">Define Target Parameters</h2>
                <div className="h-px flex-1 bg-[#EDEDED]/10" />
              </div>
              
              <div className="relative group mb-8">
                <textarea 
                  value={useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                  placeholder="Describe your specific use case. The more niche, the better. Mention if you need it to be 100% free..."
                  className="w-full h-80 bg-[#0A0A0A] border border-[#EDEDED]/10 p-10 text-2xl focus:outline-none focus:border-[#F27D26] transition-colors resize-none font-light leading-snug placeholder:opacity-20"
                />
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#F27D26]/40" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#F27D26]/40" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#F27D26]/40" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#F27D26]/40" />
              </div>

              {error && <p className="text-red-500 font-mono text-xs mb-6 uppercase tracking-widest">{error}</p>}

              <div className="flex justify-between items-center">
                <button 
                  onClick={() => setStep('landing')}
                  className="text-[10px] font-mono uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity"
                >
                  Abort Mission
                </button>
                <button 
                  disabled={!useCase.trim()}
                  onClick={handleStartHunt}
                  className="px-12 py-4 bg-[#EDEDED] text-black font-black uppercase tracking-widest text-sm disabled:opacity-10 disabled:cursor-not-allowed hover:bg-[#F27D26] transition-colors"
                >
                  Execute Search
                </button>
              </div>
            </motion.div>
          )}

          {step === 'results' && huntResult && (
            <motion.div 
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col gap-8 h-full"
            >
              {/* Header Actions */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#141414] p-6 border border-[#EDEDED]/5">
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#F27D26] mb-1 tracking-[0.3em]">Hunt Complete</div>
                  <h2 className="text-2xl font-black tracking-tighter uppercase italic leading-none">Intelligence Report: {useCase}</h2>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setShowReasoning(!showReasoning)}
                    className={`px-6 py-2 border font-mono text-[10px] uppercase tracking-widest transition-all ${showReasoning ? 'bg-[#F27D26] text-black border-[#F27D26]' : 'border-[#EDEDED]/20 text-[#EDEDED]/60 hover:border-[#F27D26] hover:text-[#F27D26]'}`}
                  >
                    {showReasoning ? 'Hide Neural Trace' : 'View Neural Trace'}
                  </button>
                  <button 
                    onClick={saveCurrentHunt}
                    className="px-6 py-2 bg-[#EDEDED] text-black font-mono text-[10px] uppercase tracking-widest hover:bg-[#F27D26] transition-colors"
                  >
                    {savedHunts.some(h => h.useCase === useCase) ? 'Update Archive' : 'Archive Intelligence'}
                  </button>
                </div>
              </div>

              {/* Neural Trace Overlay */}
              <AnimatePresence>
                {showReasoning && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-[#0A0A0A] border border-[#F27D26]/30 p-8 font-mono">
                      <div className="flex items-center gap-3 mb-6">
                        <Cpu className="w-5 h-5 text-[#F27D26]" />
                        <h3 className="text-xl font-black tracking-tighter uppercase italic text-[#F27D26]">Reasoning System Trace</h3>
                      </div>
                      <div className="text-[11px] leading-relaxed text-[#EDEDED]/80 space-y-4 max-w-4xl">
                        {huntResult.systemReasoning.split('\n').map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                      <div className="mt-8 pt-6 border-t border-[#EDEDED]/5 flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] opacity-40">
                        <CheckCircle2 className="w-3 h-3 text-[#F27D26]" />
                        Verified: Epistemological & Ontological Diversity Audit Passed
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Sidebar: Analysis & Hacks */}
                <div className="lg:col-span-4 space-y-8">
                  <div className="border-l-2 border-[#F27D26] pl-6 py-2">
                    <div className="text-[10px] font-mono uppercase text-[#F27D26] mb-1 tracking-[0.3em]">Forensic Audit</div>
                    <h2 className="text-3xl font-black tracking-tighter uppercase italic leading-none mb-4">The Verdict</h2>
                    <p className="text-xs text-[#EDEDED]/60 leading-relaxed font-mono uppercase tracking-wider">
                      {huntResult.expertAnalysis}
                    </p>
                  </div>

                  <div className="bg-[#141414] p-6 border border-[#EDEDED]/5">
                    <h3 className="text-sm font-black tracking-tighter uppercase italic mb-4 flex items-center gap-2">
                      <Unlock className="w-4 h-4 text-[#F27D26]" />
                      Access Hacks
                    </h3>
                    <div className="space-y-4">
                      {huntResult.freeHacks.map((hack, idx) => (
                        <div key={idx} className="flex gap-3 items-start group">
                          <div className="font-mono text-xs text-[#F27D26] opacity-40">0{idx + 1}</div>
                          <p className="text-[10px] text-[#EDEDED]/50 leading-tight font-mono uppercase tracking-widest">{hack}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#141414] p-6 border border-[#EDEDED]/5">
                    <h3 className="text-sm font-black tracking-tighter uppercase italic mb-4 flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-[#F27D26]" />
                      Forensic Notes
                    </h3>
                    <textarea 
                      value={currentNotes}
                      onChange={(e) => setCurrentNotes(e.target.value)}
                      placeholder="Add personal annotations to this intelligence report..."
                      className="w-full h-32 bg-black/40 border border-[#EDEDED]/5 p-4 text-[10px] font-mono uppercase tracking-wider focus:outline-none focus:border-[#F27D26]/40 transition-colors resize-none placeholder:opacity-20"
                    />
                  </div>

                  <button 
                    onClick={() => setStep('discovery')}
                    className="w-full py-3 border border-[#F27D26]/30 text-[#F27D26] text-[10px] font-mono uppercase tracking-widest hover:bg-[#F27D26] hover:text-black transition-all"
                  >
                    New Target Search
                  </button>
                </div>

                {/* Main: Model Cards */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {huntResult.recommendedModels.map((model, idx) => (
                    <ModelHunterCard key={model.id} model={model} rank={idx + 1} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-6 border-t border-[#EDEDED]/5 bg-[#050505]/90 backdrop-blur-md z-20">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[8px] font-mono uppercase tracking-[0.4em] opacity-30">
          <div className="flex gap-8">
            <span>Lat: 37.7749° N</span>
            <span>Long: 122.4194° W</span>
          </div>
          <div className="flex gap-8">
            <span className="flex items-center gap-2"><div className="w-1 h-1 bg-[#F27D26] rounded-full animate-ping" /> Connection: Encrypted</span>
            <span>Auth: Principal Architect</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Stat({ label, value }: { label: string, value: string }) {
  return (
    <div className="space-y-1">
      <div className="text-[9px] font-mono uppercase tracking-widest opacity-40">{label}</div>
      <div className="text-3xl font-black tracking-tighter italic">{value}</div>
    </div>
  );
}

function ModelHunterCard({ model, rank }: { model: AIModel, rank: number, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ 
        initial: { delay: rank * 0.05 },
        whileHover: { duration: 0.2, ease: "easeOut" }
      }}
      className="bg-[#0A0A0A] border border-[#EDEDED]/5 p-6 relative overflow-hidden group hover:border-[#F27D26]/40 transition-colors duration-300 flex flex-col h-full"
    >
      {/* Subtle Glow Effect on Hover */}
      <div className="absolute inset-0 bg-[#F27D26]/0 group-hover:bg-[#F27D26]/5 transition-colors duration-500 pointer-events-none" />
      
      {/* Scanning Line Animation on Hover */}
      <motion.div 
        initial={{ top: "-100%" }}
        whileHover={{ top: "100%" }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F27D26]/30 to-transparent z-10 pointer-events-none opacity-0 group-hover:opacity-100"
      />

      <div className="absolute top-0 right-0 p-4 font-mono text-4xl opacity-5 italic font-black group-hover:opacity-10 transition-all">
        {rank}
      </div>
      
      <div className="mb-4 relative z-20">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[8px] font-mono uppercase text-[#F27D26] tracking-[0.2em]">{model.provider}</span>
          {model.isNiche && (
            <span className="px-1.5 py-0.5 bg-[#F27D26]/10 text-[#F27D26] text-[6px] font-mono uppercase tracking-widest border border-[#F27D26]/20">Niche</span>
          )}
        </div>
        <h3 className="text-xl font-black tracking-tighter uppercase italic leading-none">{model.name}</h3>
      </div>

      <p className="text-[10px] text-[#EDEDED]/40 mb-6 leading-relaxed font-mono uppercase tracking-tight line-clamp-2 relative z-20">
        {model.description}
      </p>

      <div className="space-y-6 mt-auto relative z-20">
        {/* Strengths Section */}
        <div>
          <div className="text-[7px] font-mono uppercase opacity-30 mb-2 tracking-widest flex items-center gap-1">
            <Terminal className="w-2 h-2" /> Core Strengths
          </div>
          <div className="flex flex-wrap gap-1.5">
            {model.strengths.map(strength => (
              <span key={strength} className="px-2 py-0.5 bg-[#EDEDED]/5 border border-[#EDEDED]/10 text-[7px] font-mono uppercase tracking-wider text-[#EDEDED]/70">
                {strength}
              </span>
            ))}
          </div>
        </div>

        {/* Technical Specs Grid */}
        <div className="grid grid-cols-2 gap-y-4 gap-x-6 pt-4 border-t border-[#EDEDED]/5">
          <div>
            <div className="text-[7px] font-mono uppercase opacity-30 mb-1 tracking-widest flex items-center gap-1">
              <Cpu className="w-2 h-2" /> Context
            </div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-[#EDEDED]/80">{model.contextWindow}</div>
          </div>
          <div>
            <div className="text-[7px] font-mono uppercase opacity-30 mb-1 tracking-widest flex items-center gap-1">
              <Zap className="w-2 h-2" /> Latency
            </div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-[#F27D26]">{model.latency}</div>
          </div>
          <div>
            <div className="text-[7px] font-mono uppercase opacity-30 mb-1 tracking-widest">Niche Focus</div>
            <div className="text-[8px] font-bold uppercase tracking-wider text-[#EDEDED]/60 truncate">{model.niche}</div>
          </div>
          <div>
            <div className="text-[7px] font-mono uppercase opacity-30 mb-1 tracking-widest">Free Access</div>
            <div className="text-[8px] font-bold uppercase tracking-wider text-[#EDEDED]/60 truncate">{model.freeTier}</div>
          </div>
        </div>

        <a 
          href={model.directLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 bg-transparent border border-[#EDEDED]/10 text-[8px] font-mono uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all mt-2 font-black flex items-center justify-center gap-2"
        >
          Direct Access <Globe className="w-3 h-3" />
        </a>
      </div>
    </motion.div>
  );
}
