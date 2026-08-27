import React from 'react';
import {
  Layers,
  ShieldCheck,
  Cpu,
  Terminal,
  Compass,
  FileCode2,
  Sparkles,
  Download,
  GitBranch,
  ShieldAlert
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'strategy' | 'modules' | 'roles' | 'roadmap' | 'simulator' | 'stubs' | 'ai-advisor';
  setActiveTab: (tab: 'strategy' | 'modules' | 'roles' | 'roadmap' | 'simulator' | 'stubs' | 'ai-advisor') => void;
  onOpenExport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenExport }) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Header Bar */}
        <div className="flex items-center justify-between py-3.5">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold text-base shadow-xs">
              G
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-semibold text-slate-900 leading-none">
                  Guidewire AI Bridge
                </h1>
                <span className="hidden sm:inline-block text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 uppercase font-mono">
                  v1.2
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 uppercase tracking-wider font-medium">
                Strategy & Integration Architect • 8 Document Modules
              </p>
            </div>
          </div>

          {/* Access Status & Project Info */}
          <div className="flex items-center gap-4">
            {/* Restricted Environment Access Warning Pill */}
            <div className="px-3 py-1 bg-red-50 border border-red-100 rounded-md flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-bold text-red-700 uppercase tracking-tight">
                Access: Restricted Env (88% Offline Ready)
              </span>
            </div>

            <div className="hidden lg:block text-right border-l border-slate-200 pl-4">
              <p className="text-xs font-medium text-slate-700">Project: Doc-Automation-Beta</p>
              <p className="text-[10px] text-slate-400">Target: PolicyCenter 10.x</p>
            </div>

            {/* Export Blueprint Button */}
            <button
              onClick={onOpenExport}
              id="export-blueprint-btn"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition shadow-xs"
              title="Export Full Implementation Blueprint"
            >
              <Download className="w-3.5 h-3.5 text-indigo-300" />
              <span className="hidden sm:inline">Export Blueprint</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto no-scrollbar space-x-1 py-1.5 border-t border-slate-100 text-xs sm:text-sm font-medium">
          <button
            onClick={() => setActiveTab('strategy')}
            id="tab-nav-strategy"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'strategy'
                ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>1. Implementation Strategy</span>
          </button>

          <button
            onClick={() => setActiveTab('modules')}
            id="tab-nav-modules"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'modules'
                ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>2. The 8 AI Modules</span>
          </button>

          <button
            onClick={() => setActiveTab('roles')}
            id="tab-nav-roles"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'roles'
                ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>3. Role Perspectives</span>
          </button>

          <button
            onClick={() => setActiveTab('roadmap')}
            id="tab-nav-roadmap"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'roadmap'
                ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>4. Phased Roadmap</span>
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            id="tab-nav-simulator"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'simulator'
                ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>5. Confidence Router Simulator</span>
          </button>

          <button
            onClick={() => setActiveTab('stubs')}
            id="tab-nav-stubs"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'stubs'
                ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span>6. Gosu & Contract Stubs</span>
          </button>

          <button
            onClick={() => setActiveTab('ai-advisor')}
            id="tab-nav-ai-advisor"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'ai-advisor'
                ? 'bg-slate-900 text-white font-semibold shadow-xs'
                : 'text-indigo-600 hover:bg-indigo-50 font-medium'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>AI Architecture Advisor</span>
          </button>
        </div>
      </div>
    </header>
  );
};
