import { useState } from 'react';
import { Search, Lock, Unlock, Sparkles } from 'lucide-react';
import { ANATOMY_PARTS } from '../../data/anatomyData';
import { useAppStore } from '../../store/useAppStore';

export function AnatomyPanel() {
  const [query, setQuery] = useState('');
  const selectedPartId = useAppStore((s) => s.selectedPartId);
  const setSelectedPartId = useAppStore((s) => s.setSelectedPartId);
  const setHoveredPartId = useAppStore((s) => s.setHoveredPartId);
  const focusLocked = useAppStore((s) => s.focusLocked);
  const setFocusLocked = useAppStore((s) => s.setFocusLocked);
  const bilingual = useAppStore((s) => s.bilingual);

  const filtered = ANATOMY_PARTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.arabicName.includes(query)
  );

  const selectedPart = ANATOMY_PARTS.find((p) => p.id === selectedPartId);

  return (
    <>
      {/* Left Sidebar: Anatomical Index */}
      <aside className="fixed left-4 top-22 bottom-20 w-76 z-20 glass-panel rounded-2xl p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Ocular Anatomy ({ANATOMY_PARTS.length})
          </h2>
          {selectedPart && (
            <button
              onClick={() => setFocusLocked(!focusLocked)}
              title="Lock camera zoom when moving cursor"
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                focusLocked
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white'
              }`}
            >
              {focusLocked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
              {focusLocked ? 'Locked' : 'Lock'}
            </button>
          )}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search structure..."
            className="w-full bg-slate-900/80 border border-slate-700/70 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60"
          />
        </div>

        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
          {filtered.map((part) => {
            const active = selectedPartId === part.id;
            return (
              <button
                key={part.id}
                onClick={() => setSelectedPartId(active ? null : part.id)}
                onMouseEnter={() => setHoveredPartId(part.id)}
                onMouseLeave={() => setHoveredPartId(null)}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-all border cursor-pointer ${
                  active
                    ? 'bg-cyan-500/15 border-cyan-400/50 text-white shadow-sm'
                    : 'bg-slate-900/40 border-transparent hover:bg-slate-800/70 hover:border-slate-700/60 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: part.colorBadge }}
                    />
                    {part.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-slate-500">
                    {part.segment}
                  </span>
                </div>
                {bilingual && (
                  <div className="text-[11px] text-slate-400 mt-0.5 text-right" dir="rtl">
                    {part.arabicName}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="text-[11px] text-slate-400 border-t border-slate-800 pt-2.5 leading-relaxed">
          Click any structure to <span className="text-cyan-400 font-medium">Focus</span> • Drag
          freely to rotate • Press <kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-200">Esc</kbd> to reset.
        </div>
      </aside>

      {/* Right Floating Card: Selected Structure Details */}
      {selectedPart && (
        <aside className="fixed right-4 top-22 w-84 z-20 glass-panel rounded-2xl p-5 space-y-3.5">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                {selectedPart.segment} segment
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mt-2">{selectedPart.name}</h3>
            {bilingual && (
              <p className="text-sm text-cyan-300/90 font-medium" dir="rtl">
                {selectedPart.arabicName}
              </p>
            )}
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">{selectedPart.summary}</p>

          <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Clinical Pearl
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{selectedPart.clinicalPearl}</p>
          </div>
        </aside>
      )}
    </>
  );
}
