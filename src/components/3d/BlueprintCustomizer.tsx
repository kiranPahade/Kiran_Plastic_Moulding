import React from 'react';
import { Settings2, Layers, Cpu, CheckCircle2, ChevronRight, Sliders, Maximize2, ShieldCheck, Sparkles } from 'lucide-react';
import { MaterialOption, MATERIAL_PRESETS } from './mouldingScene';

interface BlueprintCustomizerProps {
  currentMaterial: MaterialOption;
  onSelectMaterial: (mat: MaterialOption) => void;
  wireframeMode: boolean;
  onToggleWireframe: () => void;
  explodedView: boolean;
  onToggleExplodedView: () => void;
  lightingPreset: string;
  onSelectLighting: (preset: string) => void;
  onRequestQuote: (matName: string, specs: string) => void;
  className?: string;
}

export const BlueprintCustomizer: React.FC<BlueprintCustomizerProps> = ({
  currentMaterial,
  onSelectMaterial,
  wireframeMode,
  onToggleWireframe,
  explodedView,
  onToggleExplodedView,
  lightingPreset,
  onSelectLighting,
  onRequestQuote,
  className = '',
}) => {
  const [minimized, setMinimized] = React.useState(false);

  return (
    <div
      className={`relative rounded-xl border border-industrial-greyLight/50 bg-industrial-charcoal/90 backdrop-blur-md shadow-2xl transition-all duration-300 text-white font-mono text-xs select-none ${
        minimized ? 'w-auto' : 'w-full max-w-sm sm:max-w-md'
      } ${className}`}
    >
      {/* Blueprint Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5 rounded-t-xl">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-industrial-orange animate-pulse" />
          <span className="font-display font-semibold tracking-wider text-xs uppercase text-industrial-steel">
            The Blueprint Customizer
          </span>
          <span className="text-[10px] text-industrial-orange/90 px-1.5 py-0.5 rounded bg-industrial-orange/10 border border-industrial-orange/30">
            CAD v4.2
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setMinimized(!minimized)}
            className="p-1 rounded text-industrial-steel hover:text-white hover:bg-white/10 transition-colors"
            title={minimized ? 'Expand Customizer' : 'Minimize Customizer'}
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {!minimized && (
        <div className="p-4 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Material Selection */}
          <div>
            <div className="flex items-center justify-between text-[11px] text-industrial-steelDark mb-2 uppercase tracking-wider font-semibold">
              <span className="flex items-center gap-1.5 text-industrial-steel">
                <Layers className="w-3.5 h-3.5 text-industrial-orange" />
                Select Polymer Spec
              </span>
              <span className="text-industrial-orange font-mono">{currentMaterial.code}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {MATERIAL_PRESETS.map((mat) => {
                const isSelected = currentMaterial.id === mat.id;
                return (
                  <button
                    key={mat.id}
                    onClick={() => onSelectMaterial(mat)}
                    className={`flex flex-col items-start p-2 rounded-lg border text-left transition-all ${
                      isSelected
                        ? 'border-industrial-orange bg-industrial-orange/15 shadow-sm shadow-industrial-orange/30 text-white'
                        : 'border-white/10 bg-white/5 text-industrial-steel hover:border-white/25 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 w-full mb-1">
                      <span
                        className="w-3 h-3 rounded-full border border-white/20 shrink-0"
                        style={{
                          backgroundColor:
                            mat.id === 'pc-clear'
                              ? 'rgba(238, 245, 252, 0.75)'
                              : mat.id === 'cad-wire'
                              ? '#00e5ff'
                              : `#${mat.color.toString(16).padStart(6, '0')}`,
                        }}
                      />
                      <span className="font-semibold truncate text-[11px] leading-tight">
                        {mat.name.split(' ')[0]}
                      </span>
                    </div>
                    <span className="text-[9px] text-industrial-steelDark truncate w-full">
                      {mat.code.split('/')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Current Spec Description */}
            <div className="mt-2.5 p-2 rounded bg-black/30 border border-white/5 text-[10px] leading-relaxed text-industrial-steel">
              <p className="font-medium text-white mb-0.5">{currentMaterial.name}</p>
              <p className="text-industrial-steelDark">{currentMaterial.description}</p>
            </div>
          </div>

          {/* Real-time Engineering Telemetry */}
          <div className="border-t border-white/10 pt-3">
            <div className="text-[10px] text-industrial-steelDark uppercase tracking-wider mb-2 font-semibold flex items-center gap-1.5">
              <Cpu className="w-3 h-3 text-industrial-cyan" />
              Machine & Tooling Calculations
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <span className="text-industrial-steelDark block text-[9px]">Material Density</span>
                <span className="font-bold text-white">{currentMaterial.density}</span>
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <span className="text-industrial-steelDark block text-[9px]">Volumetric Shrinkage</span>
                <span className="font-bold text-industrial-orange">{currentMaterial.shrinkage}</span>
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <span className="text-industrial-steelDark block text-[9px]">Barrel Melt Temp</span>
                <span className="font-bold text-white">{currentMaterial.meltTemp}</span>
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <span className="text-industrial-steelDark block text-[9px]">Recommended Clamp</span>
                <span className="font-bold text-industrial-qcGreen">180 - 250 Tonnes</span>
              </div>
            </div>
          </div>

          {/* Interactive Inspection Toggles */}
          <div className="border-t border-white/10 pt-3">
            <div className="text-[10px] text-industrial-steelDark uppercase tracking-wider mb-2 font-semibold flex items-center gap-1.5">
              <Sliders className="w-3 h-3 text-industrial-orange" />
              Diagnostic Viewports
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={onToggleWireframe}
                className={`py-1.5 px-2.5 rounded text-[10px] border flex items-center justify-between transition-colors ${
                  wireframeMode
                    ? 'border-industrial-cyan bg-industrial-cyan/20 text-industrial-cyan'
                    : 'border-white/10 bg-white/5 text-industrial-steel hover:bg-white/10'
                }`}
              >
                <span>CAD Wireframe</span>
                <span className={`w-2 h-2 rounded-full ${wireframeMode ? 'bg-industrial-cyan' : 'bg-white/20'}`} />
              </button>

              <button
                onClick={onToggleExplodedView}
                className={`py-1.5 px-2.5 rounded text-[10px] border flex items-center justify-between transition-colors ${
                  explodedView
                    ? 'border-industrial-orange bg-industrial-orange/20 text-industrial-orange'
                    : 'border-white/10 bg-white/5 text-industrial-steel hover:bg-white/10'
                }`}
              >
                <span>Parting Line Core</span>
                <span className={`w-2 h-2 rounded-full ${explodedView ? 'bg-industrial-orange' : 'bg-white/20'}`} />
              </button>
            </div>
          </div>

          {/* Lighting Mode Selector */}
          <div className="flex items-center justify-between text-[10px] text-industrial-steel pt-1">
            <span className="text-industrial-steelDark">Studio Light:</span>
            <div className="flex gap-1.5">
              {[
                { id: 'industrial', label: 'Factory High-Bay' },
                { id: 'laser', label: 'QC Laser' },
                { id: 'daylight', label: 'Cleanroom' },
              ].map((light) => (
                <button
                  key={light.id}
                  onClick={() => onSelectLighting(light.id)}
                  className={`px-2 py-0.5 rounded text-[9px] border transition-colors ${
                    lightingPreset === light.id
                      ? 'border-industrial-orange text-white bg-industrial-orange/20 font-bold'
                      : 'border-white/10 text-industrial-steelDark hover:text-white'
                  }`}
                >
                  {light.label}
                </button>
              ))}
            </div>
          </div>

          {/* B2B RFQ Button */}
          <div className="pt-2">
            <button
              onClick={() =>
                onRequestQuote(
                  currentMaterial.name,
                  `Spec: ${currentMaterial.code} | Shrinkage: ${currentMaterial.shrinkage} | Pune Tooling`
                )
              }
              className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-industrial-orange to-industrial-orangeHover text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-industrial-orange/25 hover:shadow-xl hover:shadow-industrial-orange/40 hover:-translate-y-0.5 active:translate-y-0 transition-all uppercase tracking-wider"
            >
              <ShieldCheck className="w-4 h-4 text-white" />
              Request Quote With This Spec
              <ChevronRight className="w-4 h-4 ml-auto" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
