import { AlertCircle, Stethoscope } from 'lucide-react';
import { PATHOLOGIES } from '../../data/pathologyData';
import { ANATOMY_PARTS } from '../../data/anatomyData';
import { useAppStore } from '../../store/useAppStore';

export function PathologyPanel() {
  const activeDiseaseId = useAppStore((s) => s.activeDiseaseId);
  const setActiveDiseaseId = useAppStore((s) => s.setActiveDiseaseId);
  const bilingual = useAppStore((s) => s.bilingual);

  const activeDisease = PATHOLOGIES.find((d) => d.id === activeDiseaseId) ?? PATHOLOGIES[0];

  return (
    <>
      {/* Left Sidebar: Disease List */}
      <aside className="fixed left-4 top-22 bottom-20 w-76 z-20 glass-panel rounded-2xl p-4 flex flex-col gap-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-rose-400">
          Ocular Pathology Atlas
        </h2>

        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
          {PATHOLOGIES.map((disease) => {
            const active = activeDisease.id === disease.id;
            return (
              <button
                key={disease.id}
                onClick={() => setActiveDiseaseId(disease.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-all border cursor-pointer ${
                  active
                    ? 'bg-rose-500/15 border-rose-400/50 text-white'
                    : 'bg-slate-900/40 border-transparent hover:bg-slate-800/70 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: disease.highlightColor }}
                    />
                    {disease.name}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[10px] text-slate-400">{disease.category}</span>
                  {bilingual && (
                    <span className="text-[11px] text-slate-400" dir="rtl">
                      {disease.arabicName}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Clinical Card */}
      <aside className="fixed right-4 top-22 bottom-20 w-88 z-20 glass-panel rounded-2xl p-5 overflow-y-auto space-y-4">
        <div>
          <span
            className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border"
            style={{
              color: activeDisease.highlightColor,
              borderColor: `${activeDisease.highlightColor}55`,
              backgroundColor: `${activeDisease.highlightColor}18`,
            }}
          >
            {activeDisease.severityLabel}
          </span>
          <h3 className="text-lg font-bold text-white mt-2">{activeDisease.name}</h3>
          {bilingual && (
            <p className="text-sm text-rose-300 font-medium" dir="rtl">
              {activeDisease.arabicName}
            </p>
          )}
        </div>

        {/* Affected Structures */}
        <div className="flex flex-wrap gap-1.5">
          {activeDisease.affectedParts.map((partId) => {
            const p = ANATOMY_PARTS.find((a) => a.id === partId);
            return (
              <span
                key={partId}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800/90 text-slate-200 border border-slate-700"
              >
                {p?.name ?? partId}
              </span>
            );
          })}
        </div>

        <div>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Pathophysiology
          </h4>
          <p className="text-xs text-slate-200 leading-relaxed">{activeDisease.pathophysiology}</p>
        </div>

        <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
            <Stethoscope className="w-3.5 h-3.5" />
            Clinical Signs
          </div>
          <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4">
            {activeDisease.clinicalSigns.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
            <AlertCircle className="w-3.5 h-3.5" />
            Symptoms
          </div>
          <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4">
            {activeDisease.symptoms.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}
