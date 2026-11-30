import { useMemo } from 'react';
import { CheckCircle2, Sparkles, Eye } from 'lucide-react';
import {
  OPTICS_PRESETS,
  TrialLensType,
  calculateOptics,
} from '../../data/opticsPresets';
import { useAppStore } from '../../store/useAppStore';

export function OpticsPanel() {
  const refractiveCondition = useAppStore((s) => s.refractiveCondition);
  const setRefractiveCondition = useAppStore((s) => s.setRefractiveCondition);
  const lensType = useAppStore((s) => s.lensType);
  const setLensType = useAppStore((s) => s.setLensType);
  const diopter = useAppStore((s) => s.diopter);
  const setDiopter = useAppStore((s) => s.setDiopter);
  const autoCorrectOptics = useAppStore((s) => s.autoCorrectOptics);
  const bilingual = useAppStore((s) => s.bilingual);

  const preset =
    OPTICS_PRESETS.find((p) => p.id === refractiveCondition) ?? OPTICS_PRESETS[0];

  const optics = useMemo(
    () => calculateOptics(refractiveCondition, lensType, diopter),
    [refractiveCondition, lensType, diopter]
  );

  const isSharp =
    Math.abs(optics.residualErrorD) <= 0.25 &&
    optics.focusStatus === 'Exact Retinal Focus';

  const lensOptions: { id: TrialLensType; label: string }[] = [
    { id: 'none', label: 'No Lens' },
    { id: 'concave', label: 'Concave (−)' },
    { id: 'convex', label: 'Convex (+)' },
    { id: 'cylindrical', label: 'Cylindrical' },
  ];

  return (
    <>
      {/* Left Panel: Refractive State & Trial Lens Rack */}
      <aside className="fixed left-4 top-22 bottom-20 w-80 z-20 glass-panel rounded-2xl p-4 overflow-y-auto space-y-4">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
            1. Patient Refractive Error
          </h2>
          <div className="space-y-1.5">
            {OPTICS_PRESETS.map((item) => {
              const active = item.id === refractiveCondition;
              return (
                <button
                  key={item.id}
                  onClick={() => setRefractiveCondition(item.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-cyan-500/15 border-cyan-400/50 text-white'
                      : 'bg-slate-900/45 border-transparent hover:bg-slate-800/70 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold">{item.name}</span>
                    <span className="text-[11px] font-mono text-cyan-300">
                      {item.inherentErrorD === 0
                        ? '0.00 D'
                        : item.inherentErrorD > 0
                          ? `+${item.inherentErrorD.toFixed(2)} D`
                          : `${item.inherentErrorD.toFixed(2)} D`}
                    </span>
                  </div>
                  {bilingual && (
                    <div className="text-[11px] text-slate-400 text-right" dir="rtl">
                      {item.arabicName}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Trial Lens Selector */}
        <div className="border-t border-slate-800 pt-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
            2. Trial Lens Rack
          </h2>
          <div className="grid grid-cols-2 gap-1.5">
            {lensOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setLensType(opt.id)}
                className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  lensType === opt.id
                    ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                    : 'bg-slate-900/50 border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {refractiveCondition === 'myopia' && lensType === 'convex' && (
            <div className="mt-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/35 text-[11px] text-amber-200 space-y-1.5">
              <div>
                <strong>Myopia</strong> already has excess converging power (needs{' '}
                <span className="text-cyan-300 font-semibold">Concave −</span>). Adding{' '}
                <strong>Convex (+)</strong> worsens myopic blur.
              </div>
              <button
                onClick={() => {
                  setRefractiveCondition('hyperopia');
                  setLensType('convex');
                }}
                className="px-2.5 py-1 rounded-lg bg-amber-500/25 hover:bg-amber-500/40 text-amber-100 font-semibold transition-all cursor-pointer"
              >
                Switch Patient to Hyperopia (+3.00 D)
              </button>
            </div>
          )}

          {refractiveCondition === 'hyperopia' && lensType === 'concave' && (
            <div className="mt-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/35 text-[11px] text-amber-200 space-y-1.5">
              <div>
                <strong>Hyperopia</strong> needs converging power (
                <span className="text-emerald-300 font-semibold">Convex +</span>). Using{' '}
                <strong>Concave (−)</strong> pushes focus further behind the retina.
              </div>
              <button
                onClick={() => {
                  setRefractiveCondition('myopia');
                  setLensType('concave');
                }}
                className="px-2.5 py-1 rounded-lg bg-amber-500/25 hover:bg-amber-500/40 text-amber-100 font-semibold transition-all cursor-pointer"
              >
                Switch Patient to Myopia (−3.50 D)
              </button>
            </div>
          )}
        </div>

        {/* Diopter Power Slider */}
        {lensType !== 'none' && (
          <div className="space-y-2 bg-slate-900/70 rounded-xl p-3 border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-300">Lens Power (Diopters)</span>
              <span className="text-sm font-mono font-bold text-cyan-300">
                {diopter > 0 ? `+${diopter.toFixed(2)}` : diopter.toFixed(2)} D
              </span>
            </div>
            <input
              type="range"
              min={lensType === 'convex' ? 0 : -10}
              max={lensType === 'concave' ? 0 : 10}
              step={0.25}
              value={diopter}
              onChange={(e) => setDiopter(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>{lensType === 'convex' ? '0.00 D' : '-10.00 D'}</span>
              <span>{lensType === 'concave' ? '0.00 D' : '+10.00 D'}</span>
            </div>
          </div>
        )}

        <button
          onClick={autoCorrectOptics}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 hover:brightness-110 transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          Auto-Correct to Emmetropia (6/6)
        </button>

        <p className="text-[11px] text-slate-400 leading-relaxed">{preset.focalExplanation}</p>
      </aside>

      {/* Right Panel: Live Patient Vision (Snellen Chart) */}
      <aside className="fixed right-4 top-22 w-80 z-20 glass-panel rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-200">
            <Eye className="w-4 h-4 text-cyan-400" />
            Patient’s Retinal View
          </div>
          <span
            className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${
              isSharp
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
            }`}
          >
            VA: {optics.estimatedAcuity}
          </span>
        </div>

        {/* Simulated Snellen Chart */}
        <div className="rounded-xl bg-white text-slate-950 p-4 flex flex-col items-center justify-center space-y-1.5 select-none shadow-inner overflow-hidden">
          <div
            className="flex flex-col items-center space-y-1 transition-all duration-150"
            style={{ filter: `blur(${optics.snellenBlurPx}px)` }}
          >
            <div className="text-3xl font-black tracking-widest leading-none">E</div>
            <div className="text-xl font-extrabold tracking-[0.35em] leading-none">F P</div>
            <div className="text-base font-bold tracking-[0.3em] leading-none">T O Z</div>
            <div className="text-xs font-bold tracking-[0.28em] leading-none">L P E D</div>
            <div className="text-[10px] font-bold tracking-[0.25em] leading-none">P E C F D</div>
            <div className="text-[8px] font-bold tracking-[0.22em] leading-none">E D F C Z P</div>
          </div>
        </div>

        {/* Focal Telemetry */}
        <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3 space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Focus Status:</span>
            <span className={`font-semibold flex items-center gap-1 ${isSharp ? 'text-emerald-400' : 'text-amber-300'}`}>
              {isSharp && <CheckCircle2 className="w-3.5 h-3.5" />}
              {optics.focusStatus}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Residual Error:</span>
            <span className="font-mono text-slate-200">
              {optics.residualErrorD > 0 ? `+${optics.residualErrorD.toFixed(2)}` : optics.residualErrorD.toFixed(2)} D
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
