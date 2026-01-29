import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, Search, Filter, Terminal, ShieldCheck, 
  MessageSquare, ChevronRight, Lock, AlertCircle, ArrowDown 
} from 'lucide-react';
import { ViewState, Combo, ActivityLog } from './types';
import { Button, Input, Card, Badge, TypingText } from './components/UI';
import { AdminDashboard } from './components/AdminDashboard';

// --- Hero Section ---
const Hero = ({ onExplore }: { onExplore: () => void }) => (
  <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
    {/* Cinematic Background Elements */}
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black pointer-events-none" />
      <div className="w-full h-full grid-bg opacity-20" />
      <motion.div 
        animate={{ opacity: [0.05, 0.08, 0.05] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-[150px] opacity-5 mix-blend-screen"
      />
    </div>
    
    <div className="z-10 w-full max-w-[90vw] relative">
        <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
        >
            <h1 className="text-[12vw] leading-[0.85] font-bold tracking-tighter text-white mix-blend-difference select-none text-center">
                COMBO<br/>DROP
            </h1>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-12 flex justify-between items-end w-full px-4 md:px-12 border-t border-neutral-900 pt-6"
        >
            <div className="hidden md:block">
                <p className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase">
                    System Version 2.0.5
                </p>
                <p className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase mt-1">
                    Secure Connection
                </p>
            </div>

            <div className="text-center md:text-right">
                <TypingText 
                    text="THE ARCHIVE FOR ELITE COMBINATIONS" 
                    delay={1500} 
                    className="text-xs md:text-sm font-mono text-neutral-300 tracking-widest uppercase block mb-4" 
                />
                <button 
                    onClick={onExplore}
                    className="group flex items-center gap-4 text-xs font-mono uppercase tracking-widest text-neutral-500 hover:text-white transition-colors mx-auto md:ml-auto md:mr-0"
                >
                    Initialize 
                    <ArrowDown size={14} className="animate-bounce group-hover:text-white" />
                </button>
            </div>
        </motion.div>
    </div>
  </section>
);

// --- Combos List Page ---
const CombosList = ({ combos, onSelect }: { combos: Combo[], onSelect: (c: Combo) => void }) => {
  const [filter, setFilter] = useState('');
  const filteredCombos = combos.filter(c => c.title.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-[1920px] mx-auto">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-12">
        <div className="max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 text-neutral-100"
          >
            LATEST DROPS
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="text-neutral-500 font-mono text-xs uppercase tracking-widest leading-relaxed max-w-md"
          >
            Access the latest validated data dumps. All archives are pre-scanned and verified for integrity.
          </motion.p>
        </div>
        
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-6 w-full lg:w-auto"
        >
          <div className="w-full lg:w-96">
            <Input icon={Search} placeholder="SEARCH DATABASE..." value={filter} onChange={(e) => setFilter(e.target.value)} />
          </div>
          <div className="flex gap-4">
              <Button variant="outline" className="flex-1 py-3 text-[10px]">Filter: All</Button>
              <Button variant="outline" className="flex-1 py-3 text-[10px]">Sort: Date</Button>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-12">
        {filteredCombos.length > 0 ? (
          filteredCombos.map((combo, i) => (
            <motion.div
              key={combo.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => onSelect(combo)}
              className="cursor-pointer group"
            >
              <div className="border-t border-neutral-900 pt-6 group-hover:border-neutral-700 transition-colors duration-500">
                <div className="flex justify-between items-start mb-6">
                  <Badge color={combo.type === 'HOTMAIL' ? 'gray' : 'green'}>{combo.type}</Badge>
                  <span className="font-mono text-[10px] text-neutral-600 tracking-widest group-hover:text-white transition-colors">{combo.date}</span>
                </div>
                
                <h3 className="text-3xl font-bold mb-4 leading-none group-hover:text-white text-neutral-300 transition-colors duration-300">{combo.title}</h3>
                
                <div className="grid grid-cols-3 gap-4 text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-8 opacity-60 group-hover:opacity-100 transition-opacity">
                    <div>
                        <span className="block text-neutral-700 mb-1">Count</span>
                        {combo.count.toLocaleString()}
                    </div>
                    <div>
                        <span className="block text-neutral-700 mb-1">Valid</span>
                        <span className="text-neutral-300">{combo.validityRate}%</span>
                    </div>
                    <div className="text-right">
                        <span className="block text-neutral-700 mb-1">DLs</span>
                        {combo.downloads}
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-neutral-600 group-hover:text-white transition-colors">By {combo.uploader}</span>
                    <div className="w-8 h-8 rounded-full border border-neutral-800 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                        <ChevronRight size={14} />
                    </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full h-96 flex flex-col items-center justify-center border-t border-b border-neutral-900">
             <Terminal size={32} className="mb-6 opacity-30" />
             <p className="font-mono text-sm tracking-widest text-neutral-600">DATABASE QUERY RETURNED 0 RESULTS</p>
          </div>
        )}
      </div>
    </div>
  );
};

// --- Combo Detail Page ---
const ComboDetail = ({ combo, onBack }: { combo: Combo; onBack: () => void }) => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      const element = document.createElement("a");
      const file = new Blob([combo.content || "No content available."], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `${combo.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
      document.body.appendChild(element); // Required for FireFox
      element.click();
      document.body.removeChild(element);
      
      setDownloading(false);
    }, 1500);
  };

  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-6xl mx-auto">
      <motion.button 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack} 
        className="mb-16 font-mono text-xs uppercase tracking-widest text-neutral-500 hover:text-white transition-colors flex items-center gap-2"
      >
        <span className="text-lg">←</span> Return to Index
      </motion.button>

      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
        <div className="flex flex-col md:flex-row gap-8 md:items-end justify-between border-b border-neutral-800 pb-12 mb-12">
            <div>
                <div className="flex gap-4 mb-6">
                    <Badge>{combo.type}</Badge>
                    {combo.isVerified && <Badge color="green">VERIFIED</Badge>}
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-2">{combo.title}</h1>
                <p className="font-mono text-xs text-neutral-500 tracking-widest">ID: {combo.id} — UPLOADED BY {combo.uploader.toUpperCase()}</p>
            </div>
            <div className="text-right hidden md:block">
                 <p className="text-6xl font-bold text-white tracking-tighter">{combo.count.toLocaleString()}</p>
                 <p className="font-mono text-xs text-neutral-500 tracking-widest uppercase mt-2">Total Lines</p>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
                 <div className="bg-neutral-900/20 border border-neutral-800 p-8">
                    <div className="flex justify-between items-center mb-6">
                        <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">Content Preview</span>
                        <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-red-500/50" />
                            <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                            <div className="w-2 h-2 rounded-full bg-green-500/50" />
                        </div>
                    </div>
                    <div className="font-mono text-sm text-neutral-400 space-y-2 opacity-70 overflow-hidden">
                        {combo.content ? (
                            combo.content.split(/\r?\n/).slice(0, 5).map((line, i) => (
                                <p key={i} className="truncate">{line}</p>
                            ))
                        ) : (
                            <>
                                <p>user1@hotmail.com:*******</p>
                                <p>gamer_pro@outlook.com:*******</p>
                                <p>business.contact@live.com:*******</p>
                                <p>alpha_team@hotmail.com:*******</p>
                            </>
                        )}
                        <p className="animate-pulse">_</p>
                    </div>
                 </div>
                 
                 <div>
                    <h3 className="font-mono text-sm text-neutral-500 uppercase tracking-widest mb-6">File Metadata</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="border-l border-neutral-800 pl-4">
                            <span className="block text-[10px] text-neutral-600 uppercase tracking-widest mb-1">Validity</span>
                            <span className="text-xl font-bold">{combo.validityRate}%</span>
                        </div>
                        <div className="border-l border-neutral-800 pl-4">
                            <span className="block text-[10px] text-neutral-600 uppercase tracking-widest mb-1">Encryption</span>
                            <span className="text-xl font-bold">AES-256</span>
                        </div>
                        <div className="border-l border-neutral-800 pl-4">
                            <span className="block text-[10px] text-neutral-600 uppercase tracking-widest mb-1">Format</span>
                            <span className="text-xl font-bold">TXT</span>
                        </div>
                        <div className="border-l border-neutral-800 pl-4">
                            <span className="block text-[10px] text-neutral-600 uppercase tracking-widest mb-1">Size</span>
                            <span className="text-xl font-bold">2.4 MB</span>
                        </div>
                    </div>
                 </div>
            </div>

            <div className="space-y-6">
                <Button 
                    className="w-full py-6 text-sm" 
                    icon={Download} 
                    onClick={handleDownload}
                    isLoading={downloading}
                >
                    {downloading ? 'DECRYPTING...' : 'DOWNLOAD ARCHIVE'}
                </Button>
                <Button variant="secondary" className="w-full" icon={AlertCircle}>Report Issue</Button>
                
                <div className="mt-12 pt-12 border-t border-neutral-800">
                    <h3 className="font-mono text-sm text-neutral-500 uppercase tracking-widest mb-6">System Logs</h3>
                    <p className="font-mono text-xs text-neutral-700 italic">No user comments recorded for this drop.</p>
                </div>
            </div>
        </div>
      </motion.div>
    </div>
  );
};

// --- App Root ---
const App = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [combos, setCombos] = useState<Combo[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [selectedCombo, setSelectedCombo] = useState<Combo | null>(null);
  
  // Admin Login State
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleAddCombo = (newCombo: Combo) => {
    setCombos(prev => [newCombo, ...prev]);
    const log: ActivityLog = {
      id: Date.now().toString(),
      action: `UPLOAD: ${newCombo.title}`,
      ip: 'ADMIN_CONSOLE',
      timestamp: new Date().toLocaleTimeString(),
      status: 'SUCCESS'
    };
    setLogs(prev => [log, ...prev]);
  };

  const handleDeleteCombo = (id: string) => {
    setCombos(prev => prev.filter(c => c.id !== id));
    const log: ActivityLog = {
      id: Date.now().toString(),
      action: `DELETE: ID ${id}`,
      ip: 'ADMIN_CONSOLE',
      timestamp: new Date().toLocaleTimeString(),
      status: 'WARNING'
    };
    setLogs(prev => [log, ...prev]);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminUser === 'admin' && adminPass === 'admin9001') {
      setView(ViewState.ADMIN_DASHBOARD);
      setLoginError('');
      // Log successful login
      setLogs(prev => [{
        id: Date.now().toString(),
        action: 'ADMIN LOGIN',
        ip: '127.0.0.1',
        timestamp: new Date().toLocaleTimeString(),
        status: 'SUCCESS'
      }, ...prev]);
    } else {
      setLoginError('ACCESS DENIED. IDENTITY VERIFICATION FAILED.');
      // Log failed attempt
       setLogs(prev => [{
        id: Date.now().toString(),
        action: 'FAILED LOGIN',
        ip: '127.0.0.1',
        timestamp: new Date().toLocaleTimeString(),
        status: 'ERROR'
      }, ...prev]);
    }
  };

  const Navbar = () => (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, duration: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-8 mix-blend-difference pointer-events-none"
    >
      <div 
        className="text-lg font-bold tracking-tighter cursor-pointer pointer-events-auto"
        onClick={() => setView(ViewState.HOME)}
      >
        CD
      </div>
      <div className="flex items-center gap-8 font-mono text-xs uppercase tracking-widest pointer-events-auto">
        <button onClick={() => setView(ViewState.COMBOS)} className="hover:text-neutral-400 transition-colors">Archive</button>
        <button 
          onClick={() => setView(ViewState.ADMIN_LOGIN)} 
          className="hover:text-neutral-400 transition-colors"
        >
          {view === ViewState.ADMIN_DASHBOARD ? 'DASHBOARD' : 'LOGIN'}
        </button>
      </div>
    </motion.nav>
  );

  return (
    <div className="bg-background min-h-screen text-white font-sans selection:bg-white selection:text-black">
      {view !== ViewState.ADMIN_LOGIN && view !== ViewState.ADMIN_DASHBOARD && <Navbar />}

      <AnimatePresence mode="wait">
        {view === ViewState.HOME && (
          <motion.div key="home" exit={{ opacity: 0, y: -50 }} transition={{ duration: 0.8 }}>
            <Hero onExplore={() => setView(ViewState.COMBOS)} />
          </motion.div>
        )}

        {view === ViewState.COMBOS && (
          <motion.div key="combos" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            <CombosList combos={combos} onSelect={(c) => { setSelectedCombo(c); setView(ViewState.DETAIL); }} />
          </motion.div>
        )}

        {view === ViewState.DETAIL && selectedCombo && (
          <motion.div key="detail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            <ComboDetail combo={selectedCombo} onBack={() => setView(ViewState.COMBOS)} />
          </motion.div>
        )}

        {view === ViewState.ADMIN_LOGIN && (
          <motion.div 
            key="admin-login" 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="min-h-screen flex items-center justify-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-neutral-900/10 grid-bg" />
            
            <Card className="w-full max-w-md relative z-10 border border-neutral-800 bg-black/80 backdrop-blur-xl p-12">
              <div className="mb-12 text-center">
                <Lock className="mx-auto mb-6 text-white" size={24} />
                <h2 className="text-xl font-mono uppercase tracking-widest">Restricted Access</h2>
              </div>

              <form onSubmit={handleAdminLogin} className="space-y-8">
                <Input 
                  label="Identity" 
                  placeholder="USERNAME" 
                  value={adminUser}
                  onChange={(e) => setAdminUser(e.target.value)}
                />
                <Input 
                  label="Key" 
                  type="password" 
                  placeholder="PASSPHRASE" 
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                />
                
                {loginError && (
                  <div className="text-red-500 text-[10px] font-mono tracking-widest text-center animate-pulse">
                    {loginError}
                  </div>
                )}

                <Button type="submit" className="w-full" icon={ChevronRight}>Authenticate</Button>
              </form>

              <button 
                onClick={() => setView(ViewState.HOME)} 
                className="w-full text-center mt-12 text-[10px] font-mono uppercase tracking-widest text-neutral-600 hover:text-white transition-colors"
              >
                Terminate Session
              </button>
            </Card>
          </motion.div>
        )}

        {view === ViewState.ADMIN_DASHBOARD && (
          <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <AdminDashboard 
                combos={combos} 
                logs={logs}
                onAddCombo={handleAddCombo}
                onDeleteCombo={handleDeleteCombo}
                onLogout={() => {
                  setAdminUser('');
                  setAdminPass('');
                  setView(ViewState.HOME);
                  setLogs(prev => [{
                    id: Date.now().toString(),
                    action: 'ADMIN LOGOUT',
                    ip: '127.0.0.1',
                    timestamp: new Date().toLocaleTimeString(),
                    status: 'SUCCESS'
                  }, ...prev]);
                }} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      {view !== ViewState.ADMIN_LOGIN && view !== ViewState.ADMIN_DASHBOARD && (
        <footer className="py-24 border-t border-neutral-900 text-center text-neutral-700">
          <div className="flex justify-center gap-12 mb-8 font-mono text-[10px] uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">DMCA</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="font-mono text-[10px] tracking-widest opacity-50">&copy; 2024 ComboDrop System. All Rights Reserved.</p>
        </footer>
      )}
    </div>
  );
};

export default App;