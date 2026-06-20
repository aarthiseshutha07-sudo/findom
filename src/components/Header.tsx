import React, { useState } from 'react';
import { Hub, Settings, Bell, Terminal, User, Search, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export default function Header({ activeTab, setActiveTab, searchTerm, setSearchTerm }: HeaderProps) {
  const [showNotification, setShowNotification] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0A0A0B]/85 backdrop-blur-xl border-b border-[#232326] h-16">
      <div className="flex items-center justify-between px-6 h-full max-w-[1440px] mx-auto">
        
        {/* Brand Group (Bento Logo Style) */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 absolute top-1 right-1 animate-pulse" />
            <Terminal className="text-blue-500 w-5 h-5" />
          </div>
          <div className="flex items-center gap-3 font-sans font-black text-white text-[18px] uppercase tracking-tight sm:flex">
            <span>FINANCIAL DOMINO</span>
            <span className="bg-white/5 border border-white/10 px-2 py-0.5 rounded-lg text-[10px] text-gray-400 font-bold tracking-widest uppercase">
              V 4.2
            </span>
          </div>
        </div>

        {/* Desktop View Navigation Headers */}
        <nav className="hidden md:flex items-center gap-8 pl-8 mr-auto border-l border-[#232326]">
          <button 
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className={`font-sans text-[11px] font-bold tracking-widest uppercase transition-all relative py-1 hover:text-blue-500 ${activeTab === 'dashboard' ? 'text-blue-500 font-extrabold' : 'text-gray-400'}`}
          >
            Dashboard
            {activeTab === 'dashboard' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500" />}
          </button>
          <button 
            type="button"
            onClick={() => setActiveTab('path')}
            className={`font-sans text-[11px] font-bold tracking-widest uppercase transition-all relative py-1 hover:text-blue-500 ${activeTab === 'path' ? 'text-blue-500 font-extrabold' : 'text-gray-400'}`}
          >
            Domino Path
            {activeTab === 'path' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500" />}
          </button>
          <button 
            type="button"
            onClick={() => setActiveTab('directory')}
            className={`font-sans text-[11px] font-bold tracking-widest uppercase transition-all relative py-1 hover:text-blue-500 ${activeTab === 'directory' ? 'text-blue-500 font-extrabold' : 'text-gray-400'}`}
          >
            Institutions
            {activeTab === 'directory' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500" />}
          </button>
          <button 
            type="button"
            onClick={() => setActiveTab('stress-test')}
            className={`font-sans text-[11px] font-bold tracking-widest uppercase transition-all relative py-1 hover:text-blue-500 ${activeTab === 'stress-test' ? 'text-blue-500 font-extrabold' : 'text-gray-400'}`}
          >
            Stress Test
            {activeTab === 'stress-test' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500" />}
          </button>
        </nav>

        {/* Interactive Accessories Section */}
        <div className="flex items-center gap-4">
          
          {/* Searching Field */}
          <div className="relative items-center bg-[#060e20]/60 border border-[#3c4a42]/30 rounded-lg px-3 py-1.5 focus-within:border-[#4edea3]/80 transition-all sm:flex hidden text-[#dae2fd]">
            <Search className="w-3.5 h-3.5 text-[#bbcabf] mr-2" />
            <input 
              type="text" 
              placeholder="Trace Entity..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent border-none text-xs font-mono focus:outline-none w-36 text-[#dae2fd]"
            />
          </div>

          <div className="flex items-center gap-2">
            <button 
              type="button"
              onClick={() => setShowNotification(!showNotification)}
              className="relative p-2 rounded text-[#bbcabf] hover:text-[#4edea3] transition-colors"
            >
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#ffb3ad] animate-ping" />
            </button>

            <button 
              type="button"
              className="p-2 rounded text-[#bbcabf] hover:text-[#4edea3] transition-colors"
            >
              <Settings className="w-4.5 h-4.5" />
            </button>

            <div className="w-8 h-8 rounded border border-[#4edea3]/30 bg-[#4edea3]/10 sm:flex hidden items-center justify-center">
              <User className="text-[#4edea3] w-4 h-4" />
            </div>
          </div>
        </div>

      </div>

      {/* Embedded Banner Notifications */}
      {showNotification && (
        <div className="absolute top-16 right-6 w-80 bg-[#131b2e]/95 border border-[#3c4a42] p-4 rounded-xl shadow-2xl glass z-50">
          <div className="flex justify-between items-start">
            <h4 className="text-xs font-bold font-sans text-[#ffb3ad] tracking-wider uppercase mb-2">SYSTEM WARNINGS (2)</h4>
            <button 
              onClick={() => setShowNotification(false)}
              className="text-xs text-[#bbcabf] hover:text-white"
            >
              Close
            </button>
          </div>
          <p className="text-[11px] font-mono text-white leading-relaxed mb-2">
            • GZT.NYSE is signaling alert level 4 under secondary leverage shock vectors.
          </p>
          <p className="text-[11px] font-mono text-[#bbcabf] leading-relaxed">
            • Euro-Clearing is undergoing high collateral revaluation.
          </p>
        </div>
      )}
    </header>
  );
}
