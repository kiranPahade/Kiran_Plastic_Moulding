import React from 'react';
import { Crosshair, ShieldCheck, CheckCircle2, Activity, Gauge, Thermometer, Layers, AlertTriangle } from 'lucide-react';

interface TechnicalHUDProps {
  sceneIndex: 0 | 1 | 2; // 0: Hopper, 1: Chamber, 2: QC
  scrollProgress: number; // 0.0 to 1.0
  screwPosition: number; // 0 to 1
  mouldClosed: boolean;
  barrelTemp: number; // e.g. 265
  clampTonnage: number; // e.g. 180
  currentMaterialName: string;
}

export const TechnicalHUD: React.FC<TechnicalHUDProps> = ({
  sceneIndex,
  scrollProgress,
  screwPosition,
  mouldClosed,
  barrelTemp,
  clampTonnage,
  currentMaterialName,
}) => {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden font-mono select-none">
      {/* Top telemetry bar */}
      <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Machine ID & Location */}
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-md bg-industrial-charcoal/80 border border-white/10 backdrop-blur-sm text-industrial-steel">
          <span className="w-2 h-2 rounded-full bg-industrial-qcGreen animate-ping" />
          <span className="font-bold text-white tracking-wider">KIRAN-CELL #04</span>
          <span className="text-industrial-steelDark">|</span>
          <span className="text-[11px] text-industrial-steelDark">PUNE FACILITY (HAVELI)</span>
        </div>

        {/* Live Cycle telemetry */}
        <div className="hidden sm:flex items-center gap-4 px-3 py-1.5 rounded-md bg-industrial-charcoal/80 border border-white/10 backdrop-blur-sm text-industrial-steel text-[11px]">
          <div className="flex items-center gap-1.5">
            <Thermometer className="w-3.5 h-3.5 text-industrial-orange" />
            <span className="text-industrial-steelDark">BARREL:</span>
            <span className="font-bold text-white">{barrelTemp}°C</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-industrial-cyan" />
            <span className="text-industrial-steelDark">CLAMP:</span>
            <span className="font-bold text-white">{clampTonnage} TON</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-industrial-qcGreen" />
            <span className="text-industrial-steelDark">MATERIAL:</span>
            <span className="font-bold text-industrial-orange">{currentMaterialName.split(' ')[0]}</span>
          </div>
        </div>
      </div>

      {/* Blueprint Grid Coordinates & Corner Crosshairs */}
      <div className="absolute top-16 left-6 text-[10px] text-industrial-steelDark/60 leading-none">
        <p>GRID: X 44.82 // Y 19.34</p>
        <p className="mt-1">SYS: CLAMP-Z LOCK</p>
      </div>

      <div className="absolute bottom-6 right-6 text-[10px] text-industrial-steelDark/60 text-right leading-none hidden md:block">
        <p>FPS: 60 LOCKED // DPR: 2.0</p>
        <p className="mt-1">STEP: 0{sceneIndex + 1} OF 03</p>
      </div>

      {/* SCENE 1 SPECIFIC HUD (HOPPER & RAW PELLETS) */}
      {sceneIndex === 0 && (
        <div className="absolute left-6 bottom-16 sm:bottom-12 max-w-xs animate-fade-in">
          <div className="p-3.5 rounded-lg bg-industrial-charcoal/85 border border-industrial-orange/30 backdrop-blur-md shadow-xl text-xs space-y-2">
            <div className="flex items-center justify-between text-industrial-orange font-semibold">
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                GRAVIMETRIC HOPPER
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-industrial-orange/20 border border-industrial-orange/40">
                ACTIVE FEED
              </span>
            </div>
            <p className="text-[11px] text-industrial-steel leading-relaxed">
              Continuous pneumatic feeding of virgin polymer resin granules with calibrated moisture removal (&lt;0.02%).
            </p>
            <div className="grid grid-cols-2 gap-1.5 text-[10px] pt-1 border-t border-white/10 text-industrial-steelDark">
              <div>FLOW RATE: <span className="text-white font-bold">14.8 kg/h</span></div>
              <div>DEW POINT: <span className="text-white font-bold">-40°C</span></div>
            </div>
            <div className="flex items-center gap-2 pt-1 text-[10px] text-industrial-steelDark">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-industrial-orange" />
              <span>Drag canvas with mouse/touch to inspect hopper geometry</span>
            </div>
          </div>
        </div>
      )}

      {/* SCENE 2 SPECIFIC HUD (MOULDING CHAMBER & SCREW INJECTION) */}
      {sceneIndex === 1 && (
        <div className="absolute left-6 bottom-16 sm:bottom-12 max-w-sm animate-fade-in">
          <div className="p-3.5 rounded-lg bg-industrial-charcoal/85 border border-white/10 backdrop-blur-md shadow-xl text-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-industrial-orange font-semibold">
                <Gauge className="w-3.5 h-3.5" />
                HIGH-TONNAGE INJECTION
              </span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded font-bold transition-colors ${
                  mouldClosed
                    ? 'bg-industrial-orange text-black'
                    : 'bg-white/10 text-industrial-steel'
                }`}
              >
                {mouldClosed ? 'CLAMP LOCKED: 180T' : 'TRAVERSING CLAMP'}
              </span>
            </div>

            {/* Heating Zone Indicators */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-industrial-steelDark">
                <span>HEATER BAND ZONES</span>
                <span className="text-industrial-orange">{barrelTemp}°C [HOMOGENIZED]</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 h-2">
                {[240, 260, 275, 280].map((temp, i) => (
                  <div
                    key={i}
                    className="h-full rounded-sm bg-gradient-to-r from-industrial-orange to-red-500 shadow-sm shadow-industrial-orange/50 animate-pulse"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>

            {/* Injection screw travel */}
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-[10px] text-industrial-steelDark">
                <span>RECIPROCATING SCREW STROKE</span>
                <span className="text-white font-bold">{Math.round(screwPosition * 100)}% FORWARD</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-industrial-cyan h-full rounded-full transition-all duration-150"
                  style={{ width: `${Math.round(screwPosition * 100)}%` }}
                />
              </div>
            </div>

            <div className="text-[10px] text-industrial-steelDark border-t border-white/10 pt-1.5 flex items-center justify-between">
              <span>PEAK INJECTION PRESSURE:</span>
              <span className="text-white font-bold">840 BAR</span>
            </div>
          </div>
        </div>
      )}

      {/* SCENE 3 SPECIFIC HUD (QUALITY INSPECTION & QC STAMP) */}
      {sceneIndex === 2 && (
        <>
          {/* Laser inspection crosshair bounding box in center */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 border border-industrial-cyan/25 rounded-lg hud-bracket-cyan">
              {/* Dynamic Scanning Line */}
              <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-industrial-cyan to-transparent shadow-[0_0_12px_#00e5ff] animate-scanline" />

              {/* Center Crosshair */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-industrial-cyan/40">
                <Crosshair className="w-10 h-10 animate-spin" style={{ animationDuration: '24s' }} />
              </div>

              {/* Dynamic Dimension Callouts */}
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-industrial-charcoal/90 border border-industrial-cyan/40 text-[10px] text-industrial-cyan font-bold whitespace-nowrap shadow-md">
                OUTER DIAMETER: Ø 48.00 mm ± 0.012
              </div>

              <div className="absolute -left-28 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded bg-industrial-charcoal/90 border border-industrial-cyan/40 text-[10px] text-industrial-cyan font-bold whitespace-nowrap -rotate-90 shadow-md">
                HEIGHT: 28.50 mm ± 0.02
              </div>

              <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-industrial-charcoal/90 border border-industrial-cyan/40 text-[10px] text-industrial-steel font-bold whitespace-nowrap shadow-md">
                WALL THICKNESS: 2.15 mm UNIFORM
              </div>

              <div className="absolute -right-28 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded bg-industrial-charcoal/90 border border-industrial-cyan/40 text-[10px] text-industrial-steel font-bold whitespace-nowrap rotate-90 shadow-md">
                SURFACE: SPI-A2 / VDI 3400
              </div>
            </div>
          </div>

          {/* High-Impact Animated Green "QC PASSED - 100% Quality Checked" Stamp */}
          <div className="absolute right-6 top-24 sm:top-20 max-w-xs animate-scale-in">
            <div className="relative p-4 rounded-xl bg-industrial-charcoal/90 border-2 border-industrial-qcGreen text-white shadow-2xl glow-green backdrop-blur-md">
              {/* Stamp Watermark Header */}
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-full bg-industrial-qcGreen/20 text-industrial-qcGreen border border-industrial-qcGreen/40">
                  <ShieldCheck className="w-5 h-5 text-industrial-qcGreen" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold uppercase tracking-widest text-industrial-qcGreen">
                    QC PASSED
                  </h4>
                  <p className="text-[10px] text-industrial-qcGreenGlow font-bold">
                    100% QUALITY CHECKED
                  </p>
                </div>
              </div>

              {/* Technical Inspection Breakdown */}
              <div className="space-y-1 text-[10px] text-industrial-steel pt-2 border-t border-white/10">
                <div className="flex justify-between">
                  <span>METROLOGY TOLERANCE:</span>
                  <span className="text-white font-bold">± 0.015 mm PASS</span>
                </div>
                <div className="flex justify-between">
                  <span>DEFECT/FLASH CHECK:</span>
                  <span className="text-white font-bold">ZERO SINK / BURR</span>
                </div>
                <div className="flex justify-between">
                  <span>LOT / TRACEABILITY:</span>
                  <span className="text-industrial-orange font-bold">KPM-PUNE-B48</span>
                </div>
                <div className="flex justify-between">
                  <span>CERTIFICATION:</span>
                  <span className="text-industrial-cyan font-bold">ISO 9001:2015</span>
                </div>
              </div>

              {/* Punch Badge */}
              <div className="mt-3 py-1 px-2 rounded bg-industrial-qcGreen/15 border border-industrial-qcGreen/40 text-center text-[10px] font-bold text-industrial-qcGreen">
                READY FOR MASS SHIPMENT & ASSEMBLY
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
