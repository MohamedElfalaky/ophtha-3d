import { Scissors, Layers, Tag, RotateCcw } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function ControlsHUD() {
  const cutaway = useAppStore((s) => s.cutaway);
  const setCutaway = useAppStore((s) => s.setCutaway);
  const exploded = useAppStore((s) => s.exploded);
  const setExploded = useAppStore((s) => s.setExploded);
  const showLabels = useAppStore((s) => s.showLabels);
  const setShowLabels = useAppStore((s) => s.setShowLabels);
  const resetView = useAppStore((s) => s.resetView);

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 glass-panel rounded-2xl p-1.5 flex items-center gap-1.5">
      <button
        onClick={() => setCutaway(!cutaway)}
        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
          cutaway
            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50'
            : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
        }`}
      >
        <Scissors className="w-4 h-4" />
        <span>Cross-Section</span>
      </button>

      <button
        onClick={() => setExploded(!exploded)}
        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
          exploded
            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50'
            : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
        }`}
      >
        <Layers className="w-4 h-4" />
        <span>Exploded View</span>
      </button>

      <button
        onClick={() => setShowLabels(!showLabels)}
        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
          showLabels
            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50'
            : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
        }`}
      >
        <Tag className="w-4 h-4" />
        <span>3D Labels</span>
      </button>

      <div className="w-px h-5 bg-slate-700/80 mx-1" />

      <button
        onClick={resetView}
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/70 transition-all cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
        <span>Reset Zoom</span>
      </button>
    </div>
  );
}
