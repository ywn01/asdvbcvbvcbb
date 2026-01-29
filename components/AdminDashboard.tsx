import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid 
} from 'recharts';
import { 
  Users, UploadCloud, Download, AlertTriangle, LogOut, 
  Search, Trash2, Edit, FileText, Activity, Check 
} from 'lucide-react';
import { Button, Card, Input, Badge } from './UI';
import { CHART_DATA } from '../constants';
import { Combo, ActivityLog } from '../types';

interface AdminDashboardProps {
  combos: Combo[];
  logs: ActivityLog[];
  onLogout: () => void;
  onAddCombo: (combo: Combo) => void;
  onDeleteCombo: (id: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  combos, 
  logs, 
  onLogout, 
  onAddCombo, 
  onDeleteCombo 
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'combos' | 'users'>('overview');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  // Dynamic Calculations
  const totalUploads = combos.length;
  const totalDownloads = combos.reduce((acc, curr) => acc + curr.downloads, 0);
  const totalLines = combos.reduce((acc, curr) => acc + curr.count, 0);
  
  // Mock calculation for system health based on logs (just for show)
  const errorLogs = logs.filter(l => l.status === 'ERROR').length;
  const systemHealth = Math.max(0, 100 - (errorLogs * 5));

  // Stats Component
  const StatCard = ({ label, value, icon: Icon, trend }: any) => (
    <Card className="flex flex-col justify-between h-40 border-neutral-800 bg-neutral-900/20">
      <div className="flex justify-between items-start">
        <span className="text-neutral-500 font-mono text-[10px] uppercase tracking-widest">{label}</span>
        <Icon className="text-neutral-600" size={16} />
      </div>
      <div>
        <h3 className="text-4xl font-bold text-white mb-2">{value}</h3>
        {trend && <span className="text-neutral-600 text-[10px] font-mono tracking-wider">{trend}</span>}
      </div>
    </Card>
  );

  const renderOverview = () => (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
      className="space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard label="Total Uploads" value={totalUploads} icon={UploadCloud} trend="Live Count" />
        <StatCard label="Total Lines" value={totalLines.toLocaleString()} icon={FileText} trend="Indexed" />
        <StatCard label="Total Downloads" value={totalDownloads.toLocaleString()} icon={Download} trend="All Time" />
        <StatCard label="System Health" value={`${systemHealth}%`} icon={Activity} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="h-96">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-8">Activity Overview</h3>
            {CHART_DATA.length > 0 ? (
              <ResponsiveContainer width="100%" height="85%">
                <BarChart data={CHART_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                  <XAxis dataKey="name" stroke="#444" fontSize={10} tickLine={false} axisLine={false} fontFamily="monospace" />
                  <YAxis stroke="#444" fontSize={10} tickLine={false} axisLine={false} fontFamily="monospace" />
                  <Tooltip 
                    cursor={{fill: '#111'}}
                    contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }}
                    itemStyle={{ color: '#fff', fontSize: '10px', fontFamily: 'monospace', textTransform: 'uppercase' }}
                  />
                  <Bar dataKey="downloads" fill="#fff" radius={[0, 0, 0, 0]} barSize={40} />
                  <Bar dataKey="uploads" fill="#333" radius={[0, 0, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
               <div className="h-64 flex items-center justify-center text-neutral-700 font-mono text-[10px] tracking-widest uppercase">
                 No Analytics Data Recorded
               </div>
            )}
          </Card>
        </div>
        
        <div className="lg:col-span-1">
          <Card className="h-96 overflow-hidden flex flex-col">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-6">Recent Logs</h3>
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4">
              {logs.length > 0 ? logs.slice().reverse().map((log) => (
                <div key={log.id} className="flex items-center justify-between text-[10px] p-2 border-b border-neutral-900 hover:bg-neutral-900/50 transition-colors">
                  <div>
                    <p className="text-white font-mono uppercase mb-1">{log.action}</p>
                    <p className="text-neutral-600">{log.timestamp}</p>
                  </div>
                  <Badge color={log.status === 'SUCCESS' ? 'green' : log.status === 'WARNING' ? 'gray' : 'red'}>
                    {log.status}
                  </Badge>
                </div>
              )) : (
                <div className="text-center py-10 text-neutral-700 font-mono text-[10px] tracking-widest uppercase">No Activity Logs</div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );

  const renderCombos = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex justify-between items-center">
        <div className="w-80">
          <Input icon={Search} placeholder="SEARCH DATABASE..." />
        </div>
        <Button onClick={() => setUploadModalOpen(true)} icon={UploadCloud}>Upload New Drop</Button>
      </div>

      <div className="overflow-x-auto border border-neutral-800">
        <table className="w-full text-left">
          <thead className="bg-neutral-900/30 border-b border-neutral-800">
            <tr>
              <th className="p-6 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Title</th>
              <th className="p-6 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Type</th>
              <th className="p-6 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Count</th>
              <th className="p-6 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Status</th>
              <th className="p-6 text-[10px] font-mono text-neutral-500 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-900">
            {combos.length > 0 ? combos.map((combo) => (
              <tr key={combo.id} className="hover:bg-neutral-900/20 transition-colors">
                <td className="p-6 font-medium text-sm">{combo.title}</td>
                <td className="p-6 font-mono text-xs text-neutral-400">{combo.type}</td>
                <td className="p-6 font-mono text-xs">{combo.count.toLocaleString()}</td>
                <td className="p-6">
                  <Badge color={combo.isVerified ? 'green' : 'gray'}>
                    {combo.isVerified ? 'Verified' : 'Pending'}
                  </Badge>
                </td>
                <td className="p-6 text-right space-x-4">
                  <button className="text-neutral-500 hover:text-white transition-colors"><Edit size={14} /></button>
                  <button 
                    onClick={() => onDeleteCombo(combo.id)}
                    className="text-neutral-500 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            )) : (
               <tr>
                 <td colSpan={5} className="p-12 text-center text-neutral-700 font-mono text-[10px] tracking-widest uppercase">
                   No Combos Found in Database
                 </td>
               </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );

  const UploadModal = () => {
    const [file, setFile] = useState<File | null>(null);
    const [title, setTitle] = useState('');
    const [type, setType] = useState('HOTMAIL');
    const [count, setCount] = useState('');
    
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const onDragOver = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(true);
    };

    const onDragLeave = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
    };

    const onDrop = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelection(e.dataTransfer.files[0]);
      }
    };

    const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        handleFileSelection(e.target.files[0]);
      }
    };

    const handleFileSelection = async (f: File) => {
        setFile(f);
        // Auto-fill title if empty
        if (!title) setTitle(f.name.split('.')[0]);
        
        // Auto-fill line count by reading file
        try {
            const text = await f.text();
            const lines = text.split(/\r?\n/).filter(line => line.trim().length > 0).length;
            setCount(lines.toString());
        } catch (error) {
            console.error("Error counting lines:", error);
        }
    }

    const handleSubmit = async () => {
        if (!file || !title || !count) {
            alert("Please fill in all fields and attach a file.");
            return;
        }

        try {
            const content = await file.text();
            
            const newCombo: Combo = {
                id: Date.now().toString(),
                title: title,
                type: (type.toUpperCase() as any) || 'MIXED',
                count: parseInt(count) || 0,
                uploader: 'Admin',
                date: new Date().toISOString().split('T')[0],
                validityRate: Math.floor(Math.random() * 20) + 80, // Random 80-99%
                isVerified: true,
                downloads: 0,
                content: content
            };

            onAddCombo(newCombo);
            setUploadModalOpen(false);
        } catch (error) {
            console.error("Error reading file content:", error);
            alert("Failed to read file content.");
        }
    };

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }}
          className="bg-black border border-neutral-800 w-full max-w-lg p-10 relative"
        >
          <button 
            onClick={() => setUploadModalOpen(false)} 
            className="absolute top-6 right-6 text-neutral-500 hover:text-white transition-colors"
          >
            ✕
          </button>
          <h2 className="text-lg font-mono uppercase tracking-widest mb-8 flex items-center gap-3">
            <UploadCloud size={18} /> New Drop
          </h2>
          
          <div className="space-y-8">
            <div 
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border border-dashed h-40 flex flex-col items-center justify-center transition-all cursor-pointer ${
                isDragging 
                  ? 'border-white bg-neutral-900/80 text-white' 
                  : 'border-neutral-800 bg-neutral-900/20 text-neutral-600 hover:border-white hover:text-white'
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={onFileSelect} 
                className="hidden" 
              />
              
              {file ? (
                <div className="text-center animate-pulse">
                  <Check size={32} className="mx-auto mb-4 text-green-500" />
                  <span className="text-xs font-mono tracking-widest uppercase text-white block mb-2">{file.name}</span>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-500">{(file.size / 1024).toFixed(2)} KB</span>
                </div>
              ) : (
                <>
                  <FileText size={24} className="mb-4" />
                  <span className="text-[10px] font-mono tracking-widest uppercase">Drag & Drop Combo File</span>
                </>
              )}
            </div>
            
            <Input 
                label="Title" 
                placeholder="e.g. Mixed Hotmail HQ" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-6">
              <Input 
                label="Type" 
                placeholder="HOTMAIL" 
                value={type}
                onChange={(e) => setType(e.target.value)}
              />
              <Input 
                label="Line Count" 
                type="number" 
                placeholder="0" 
                value={count}
                onChange={(e) => setCount(e.target.value)}
              />
            </div>
            
            <Button className="w-full mt-4" onClick={handleSubmit}>
              Initialize Drop
            </Button>
          </div>
        </motion.div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans">
      {/* Top Bar */}
      <header className="h-20 border-b border-neutral-900 flex items-center justify-between px-10 bg-black/50 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="font-mono text-sm font-bold tracking-widest uppercase">Admin Dashboard</span>
        </div>
        <div className="flex items-center gap-8">
          <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest">Session: Active</span>
          <button className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 hover:text-white transition-colors flex items-center gap-2" onClick={onLogout}>
            <LogOut size={12} /> Logout
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <nav className="w-72 border-r border-neutral-900 bg-black/50 hidden md:block pt-8">
          <div className="px-6 space-y-2">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`w-full text-left px-6 py-4 text-[10px] font-mono uppercase tracking-widest transition-all flex items-center gap-4 ${activeTab === 'overview' ? 'bg-white text-black' : 'text-neutral-500 hover:text-white hover:bg-neutral-900'}`}
            >
              <Activity size={14} /> Overview
            </button>
            <button 
              onClick={() => setActiveTab('combos')}
              className={`w-full text-left px-6 py-4 text-[10px] font-mono uppercase tracking-widest transition-all flex items-center gap-4 ${activeTab === 'combos' ? 'bg-white text-black' : 'text-neutral-500 hover:text-white hover:bg-neutral-900'}`}
            >
              <FileText size={14} /> Combos
            </button>
            <button 
              onClick={() => setActiveTab('users')}
              className={`w-full text-left px-6 py-4 text-[10px] font-mono uppercase tracking-widest transition-all flex items-center gap-4 ${activeTab === 'users' ? 'bg-white text-black' : 'text-neutral-500 hover:text-white hover:bg-neutral-900'}`}
            >
              <Users size={14} /> Users
            </button>
            
            <div className="pt-12 px-6">
              <span className="text-[10px] font-mono text-neutral-700 uppercase tracking-widest block mb-4">System Resources</span>
              <div className="space-y-4">
                <div className="flex justify-between text-[10px] font-mono text-neutral-500"><span>CPU</span> <span>12%</span></div>
                <div className="w-full bg-neutral-900 h-1"><div className="bg-neutral-700 h-1 w-[12%]" /></div>
                
                <div className="flex justify-between text-[10px] font-mono text-neutral-500"><span>RAM</span> <span>45%</span></div>
                <div className="w-full bg-neutral-900 h-1"><div className="bg-neutral-700 h-1 w-[45%]" /></div>
              </div>
            </div>
          </div>
        </nav>

        {/* Content */}
        <main className="flex-1 p-12 overflow-y-auto">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'combos' && renderCombos()}
          {activeTab === 'users' && (
            <div className="h-full flex items-center justify-center text-neutral-700 font-mono text-[10px] tracking-widest uppercase">
               User Analytics Module Offline
            </div>
          )}
        </main>
      </div>

      {uploadModalOpen && <UploadModal />}
    </div>
  );
};