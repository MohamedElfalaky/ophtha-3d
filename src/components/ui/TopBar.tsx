import { Eye, Activity, Glasses, Maximize2, Minimize2, Languages } from 'lucide-react';
import { AppMode, useAppStore } from '../../store/useAppStore';

export function TopBar() {
  const mode = useAppStore((s) => s.mode);
  const setMode = useAppStore((s) => s.setMode);
  const presentationMode = useAppStore((s) => s.presentationMode);
  const setPresentationMode = useAppStore((s) => s.setPresentationMode);
  const bilingual = useAppStore((s) => s.bilingual);
  const setBilingual = useAppStore((s) => s.setBilingual);

  const tabs: { id: AppMode; label: string; icon: typeof Eye }[] = [
    { id: 'anatomy', label: '3D Anatomy', icon: Eye },
    { id: 'pathology', label: 'Pathology Atlas', icon: Activity },
    { id: 'optics', label: 'Optics & Refraction Lab', icon: Glasses },
  ];

  return (
    <header className="fixed top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
      {/* Brand */}
      <div className="glass-panel rounded-2xl px-4 py-2.5 flex items-center gap-3 pointer-events-auto">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <Eye className="w-5 h-5 text-slate-950" />
        </div>
        <div>
          <div className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
            OphthaVision <span className="text-cyan-400">3D</span>
          </div>
          <div className="text-[11px] text-slate-400">Ophthalmology Lecture Studio</div>
        </div>
      </div>

      {/* Mode Switcher */}
      <nav className="glass-panel rounded-2xl p-1.5 flex items-center gap-1 pointer-events-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setMode(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Lecture Tools */}
      <div className="glass-panel rounded-2xl p-1.5 flex items-center gap-1.5 pointer-events-auto">
        <button
          onClick={() => setBilingual(!bilingual)}
          title="Toggle Arabic Subtitles"
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
            bilingual
              ? 'bg-slate-800 text-cyan-300 border border-cyan-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <Languages className="w-4 h-4" />
          <span>EN / عربي</span>
        </button>

        <button
          onClick={() => setPresentationMode(!presentationMode)}
          title="Toggle Presentation / Projector Mode"
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
            presentationMode
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          {presentationMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          <span>{presentationMode ? 'Exit Lecture' : 'Lecture Mode'}</span>
        </button>
      </div>
    </header>
  );
}
