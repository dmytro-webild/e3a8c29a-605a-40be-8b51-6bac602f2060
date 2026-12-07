import { useState } from 'react';
import { ChromeVisualCanvas } from '@/components/3d/ChromeVisualCanvas';
import { Sparkles, Sliders, RefreshCw } from 'lucide-react';

export default function StudioPage() {
  const [roughness, setRoughness] = useState<number>(0.12);
  const [metalness, setMetalness] = useState<number>(0.95);
  const [meshColor, setMeshColor] = useState<string>('#FFFFFF');

  const colorPresets = [
    { label: 'Chrome Silver', hex: '#FFFFFF' },
    { label: 'Mint Glow', hex: '#ACFFAC' },
    { label: 'Gunmetal', hex: '#94A3B8' },
    { label: 'Champagne Gold', hex: '#FEF08A' },
  ];

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F5F5F7] space-y-12 pb-24">
      {/* Header */}
      <div className="bg-[#111316] border-b border-[#22262B] py-16">
        <div className="w-[var(--container)] mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> 3D Chrome Visualizer Studio
          </div>
          <h1 className="text-3xl sm:text-6xl font-heading font-bold uppercase text-white tracking-wider">
            3D DESIGN <span className="text-[#ACFFAC]">STUDIO.</span>
          </h1>
          <p className="text-sm font-mono text-gray-400 max-w-2xl leading-relaxed">
            Real-time WebGL shader studio. Adjust material roughness, metalness reflection, and lighting color parameters in real-time.
          </p>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* 3D Canvas Box */}
        <div className="lg:col-span-8 space-y-4">
          <ChromeVisualCanvas
            roughness={roughness}
            metalness={metalness}
            color={meshColor}
            heightClass="h-[480px] sm:h-[550px]"
          />
        </div>

        {/* Controls Panel */}
        <div className="lg:col-span-4 bg-[#111316] border border-[#22262B] p-6 space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-[#22262B]">
            <Sliders className="w-5 h-5 text-[#ACFFAC]" />
            <h3 className="font-heading uppercase text-sm font-bold text-white">Shader Control Matrix</h3>
          </div>

          {/* Roughness */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-gray-400 uppercase">Roughness</span>
              <span className="text-[#ACFFAC]">{roughness.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="0.8"
              step="0.01"
              value={roughness}
              onChange={(e) => setRoughness(parseFloat(e.target.value))}
              className="w-full accent-[#ACFFAC] cursor-pointer"
            />
          </div>

          {/* Metalness */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-gray-400 uppercase">Metalness Sheen</span>
              <span className="text-[#ACFFAC]">{metalness.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="1"
              step="0.01"
              value={metalness}
              onChange={(e) => setMetalness(parseFloat(e.target.value))}
              className="w-full accent-[#ACFFAC] cursor-pointer"
            />
          </div>

          {/* Presets */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-mono text-gray-400 uppercase">Specular Material Tints</span>
            <div className="grid grid-cols-2 gap-2">
              {colorPresets.map((preset) => (
                <button
                  key={preset.hex}
                  onClick={() => setMeshColor(preset.hex)}
                  className={`p-2 text-xs font-mono text-left border flex items-center gap-2 transition-all ${
                    meshColor === preset.hex
                      ? 'border-[#ACFFAC] text-[#ACFFAC] bg-[#08090A]'
                      : 'border-[#22262B] text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full border border-gray-600" style={{ backgroundColor: preset.hex }} />
                  <span className="truncate">{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reset button */}
          <button
            onClick={() => {
              setRoughness(0.12);
              setMetalness(0.95);
              setMeshColor('#FFFFFF');
            }}
            className="w-full py-2.5 bg-[#08090A] border border-[#22262B] text-gray-400 text-xs font-mono uppercase tracking-wider hover:text-white hover:border-[#ACFFAC] transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Default Shader
          </button>
        </div>
      </div>
    </div>
  );
}
