import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ExecutiveSummaryView } from './components/ExecutiveSummaryView';
import { ModuleMatrixView } from './components/ModuleMatrixView';
import { RolePerspectivesView } from './components/RolePerspectivesView';
import { PhasingRoadmapView } from './components/PhasingRoadmapView';
import { ConfidenceRouterSimulator } from './components/ConfidenceRouterSimulator';
import { ContractStubGenerator } from './components/ContractStubGenerator';
import { AIAdvisorChat } from './components/AIAdvisorChat';
import { ExportModal } from './components/ExportModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'strategy' | 'modules' | 'roles' | 'roadmap' | 'simulator' | 'stubs' | 'ai-advisor'
  >('strategy');
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenExport={() => setIsExportOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'strategy' && (
          <ExecutiveSummaryView onNavigateToTab={(tab) => setActiveTab(tab)} />
        )}

        {activeTab === 'modules' && <ModuleMatrixView />}

        {activeTab === 'roles' && <RolePerspectivesView />}

        {activeTab === 'roadmap' && <PhasingRoadmapView />}

        {activeTab === 'simulator' && <ConfidenceRouterSimulator />}

        {activeTab === 'stubs' && <ContractStubGenerator />}

        {activeTab === 'ai-advisor' && <AIAdvisorChat />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 py-4 px-4 sm:px-6 lg:px-8 shrink-0 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-600"></div>
              <span className="text-xs font-bold text-slate-800">PHASE 1: DESK-DESIGN (OFFLINE)</span>
            </div>
            <div className="flex items-center gap-2 opacity-50">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-400"></div>
              <span className="text-xs font-bold text-slate-600">PHASE 2: SANDBOX SPIKE</span>
            </div>
            <div className="flex items-center gap-2 opacity-50 hidden md:flex">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-400"></div>
              <span className="text-xs font-bold text-slate-600">PHASE 3: FULL STACK PILOT</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-slate-500 font-medium text-[11px]">
            <span>Milestone: API Freeze & DTO Lock</span>
            <span className="text-slate-300">•</span>
            <span>8 AI Modules • Dual-Harness Gosu Plugin</span>
          </div>
        </div>
      </footer>

      {/* Export Modal */}
      <ExportModal isOpen={isExportOpen} onClose={() => setIsExportOpen(false)} />
    </div>
  );
}
