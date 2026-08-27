import React, { useState } from 'react';
import {
  FileCode2,
  Copy,
  Check,
  Terminal,
  Sparkles
} from 'lucide-react';
import { AI_MODULES } from '../data/modulesData';

export const ContractStubGenerator: React.FC = () => {
  const [selectedModuleId, setSelectedModuleId] = useState<string>(AI_MODULES[0].id);
  const [artifactType, setArtifactType] = useState<'gosu-plugin' | 'openapi-yaml' | 'mock-wiremock' | 'plugins-xml'>('gosu-plugin');
  const [copied, setCopied] = useState<boolean>(false);
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);
  const [customArtifact, setCustomArtifact] = useState<string | null>(null);

  const currentModule = AI_MODULES.find((m) => m.id === selectedModuleId) || AI_MODULES[0];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getPluginsXmlSnippet = () => {
    return `<!-- Guidewire PolicyCenter configuration/plugins/plugins.xml -->
<plugin
    name="${currentModule.guidewireIntegrationPoint.targetClass.split('.').pop()}"
    interface="${currentModule.guidewireIntegrationPoint.targetClass}">
  <!-- TOGGLE: Switch class between Mock for offline development and Live for dev/staging -->
  <!-- OFFLINE DEVELOPMENT MOCK (Zero environment access needed): -->
  <plugin-gosu
      gosuclass="custom.plugin.document.ai.Mock${currentModule.guidewireIntegrationPoint.targetClass.split('.').pop()}">
    <param name="mockDelayMs" value="150"/>
    <param name="enableRandomFaults" value="false"/>
  </plugin-gosu>

  <!-- LIVE HTTP REST CLOUD ENDPOINT (Used once dev sandbox is provisioned):
  <plugin-gosu
      gosuclass="custom.plugin.document.ai.Rest${currentModule.guidewireIntegrationPoint.targetClass.split('.').pop()}">
    <param name="endpointUrl" value="https://ai-doc-service.dev.internal/api/v1/${currentModule.id}"/>
    <param name="timeoutMs" value="3000"/>
    <param name="apiKeySecretKey" value="GW_AI_GATEWAY_TOKEN"/>
  </plugin-gosu>
  -->
</plugin>`;
  };

  const getWireMockSnippet = () => {
    return `// WireMock / Prism Mock Definition for ${currentModule.name}
// mappings/${currentModule.id}-mock.json
{
  "request": {
    "method": "POST",
    "urlPattern": "/api/v1/${currentModule.id}.*",
    "headers": {
      "Content-Type": { "matches": "application/json.*" }
    }
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "application/json",
      "X-AI-Model-Version": "doc-intelligence-v2.4"
    },
    "jsonBody": ${JSON.stringify(currentModule.samplePayload.response, null, 2)},
    "fixedDelayMilliseconds": 220
  }
}`;
  };

  const getOpenApiYamlSnippet = () => {
    return `# OpenAPI 3.0.3 Contract for ${currentModule.name}
openapi: 3.0.3
info:
  title: Guidewire PolicyCenter AI Integration - ${currentModule.name}
  version: 1.0.0
  description: Contract specification enabling 100% decoupled offline Gosu & AI development.
paths:
  /api/v1/${currentModule.id}:
    post:
      summary: Execute ${currentModule.name}
      operationId: execute_${currentModule.id.replace('-', '_')}
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [documentPublicId]
              properties:
                documentPublicId:
                  type: string
                  example: "doc:90214"
                context:
                  type: object
      responses:
        '200':
          description: Successful AI evaluation with probabilistic confidence score
          content:
            application/json:
              schema:
                type: object
                required: [confidence]
                properties:
                  confidence:
                    type: number
                    minimum: 0.0
                    maximum: 1.0
                    example: 0.96
        '400':
          description: Invalid payload or corrupt document
        '503':
          description: AI Service temporarily unavailable (Triggers Gosu fallback)`;
  };

  const getDisplayedArtifact = () => {
    if (customArtifact) return customArtifact;
    switch (artifactType) {
      case 'gosu-plugin':
        return currentModule.gosuStubSnippet;
      case 'openapi-yaml':
        return getOpenApiYamlSnippet();
      case 'mock-wiremock':
        return getWireMockSnippet();
      case 'plugins-xml':
        return getPluginsXmlSnippet();
    }
  };

  const handleGenerateCustomArtifact = async () => {
    setIsGeneratingAi(true);
    try {
      const response = await fetch('/api/gemini/generate-artifact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          artifactType,
          moduleName: currentModule.name,
          details: `Generate production-ready code with complete error handling, confidence threshold logic, and mock fallback for zero-access development.`
        })
      });
      const data = await response.json();
      if (data.artifact) {
        setCustomArtifact(data.artifact);
      }
    } catch (err) {
      console.error('Error generating artifact:', err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
          <FileCode2 className="w-5 h-5 text-indigo-600" />
          Gosu & Contract Artifact Workbench
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-4xl">
          Instantly copy production-ready Gosu Plugin stubs, OpenAPI 3.0 YAML schemas, WireMock configurations, and <code className="text-slate-800 bg-slate-100 px-1 py-0.5 rounded font-mono text-xs">plugins.xml</code> definitions to kickstart zero-access development.
        </p>
      </div>

      {/* Selector Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
        {/* Module Picker */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-900 uppercase tracking-widest block">
            Target AI Module
          </label>
          <select
            value={selectedModuleId}
            onChange={(e) => {
              setSelectedModuleId(e.target.value);
              setCustomArtifact(null);
            }}
            className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            {AI_MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.category})
              </option>
            ))}
          </select>
        </div>

        {/* Artifact Type Picker */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-900 uppercase tracking-widest block">
            Artifact Type
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            <button
              onClick={() => { setArtifactType('gosu-plugin'); setCustomArtifact(null); }}
              className={`p-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                artifactType === 'gosu-plugin' && !customArtifact
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Gosu Plugin
            </button>
            <button
              onClick={() => { setArtifactType('openapi-yaml'); setCustomArtifact(null); }}
              className={`p-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                artifactType === 'openapi-yaml' && !customArtifact
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              OpenAPI YAML
            </button>
            <button
              onClick={() => { setArtifactType('mock-wiremock'); setCustomArtifact(null); }}
              className={`p-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                artifactType === 'mock-wiremock' && !customArtifact
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              WireMock JSON
            </button>
            <button
              onClick={() => { setArtifactType('plugins-xml'); setCustomArtifact(null); }}
              className={`p-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                artifactType === 'plugins-xml' && !customArtifact
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              plugins.xml
            </button>
          </div>
        </div>
      </div>

      {/* Code Viewer Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-xs overflow-hidden space-y-0">
        {/* Code Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 bg-slate-950/70 border-b border-slate-800 text-xs">
          <div className="flex items-center gap-2 text-slate-300 font-mono">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span>
              {artifactType === 'gosu-plugin' && `Mock${currentModule.guidewireIntegrationPoint.targetClass.split('.').pop()}.gs`}
              {artifactType === 'openapi-yaml' && `${currentModule.id}-contract.yaml`}
              {artifactType === 'mock-wiremock' && `${currentModule.id}-wiremock.json`}
              {artifactType === 'plugins-xml' && 'plugins.xml (Guidewire Config Fragment)'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleGenerateCustomArtifact}
              disabled={isGeneratingAi}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition disabled:opacity-50 cursor-pointer shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
              <span>{isGeneratingAi ? 'Synthesizing with Gemini...' : 'Deepen Artifact with AI'}</span>
            </button>

            <button
              onClick={() => handleCopy(getDisplayedArtifact())}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition border border-slate-700 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>
        </div>

        {/* Code Content */}
        <div className="p-4 overflow-x-auto max-h-[500px] overflow-y-auto">
          <pre className="text-xs font-mono text-emerald-400 leading-relaxed">
            {getDisplayedArtifact()}
          </pre>
        </div>
      </div>
    </div>
  );
};
