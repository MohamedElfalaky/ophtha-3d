import { create } from 'zustand';
import { OPTICS_PRESETS, RefractiveCondition, TrialLensType } from '../data/opticsPresets';
import { ANATOMY_PARTS } from '../data/anatomyData';

export type AppMode = 'anatomy' | 'pathology' | 'optics';

interface AppState {
  mode: AppMode;
  setMode: (mode: AppMode) => void;

  // Anatomy & Camera
  selectedPartId: string | null;
  hoveredPartId: string | null;
  focusLocked: boolean;
  setSelectedPartId: (id: string | null) => void;
  setHoveredPartId: (id: string | null) => void;
  setFocusLocked: (locked: boolean) => void;

  // View controls
  cutaway: boolean;
  exploded: boolean;
  showLabels: boolean;
  presentationMode: boolean;
  bilingual: boolean;
  setCutaway: (v: boolean) => void;
  setExploded: (v: boolean) => void;
  setShowLabels: (v: boolean) => void;
  setPresentationMode: (v: boolean) => void;
  setBilingual: (v: boolean) => void;

  // Pathology
  activeDiseaseId: string | null;
  setActiveDiseaseId: (id: string | null) => void;

  // Optics Lab
  refractiveCondition: RefractiveCondition;
  lensType: TrialLensType;
  diopter: number;
  setRefractiveCondition: (c: RefractiveCondition) => void;
  setLensType: (t: TrialLensType) => void;
  setDiopter: (d: number) => void;
  autoCorrectOptics: () => void;

  // Reset
  resetView: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  mode: 'anatomy',
  setMode: (mode) =>
    set(() => ({
      mode,
      selectedPartId: null,
      focusLocked: false,
      // Auto-enable cutaway in optics mode so internal light rays are clearly visible
      cutaway: mode === 'optics' ? true : get().cutaway,
      activeDiseaseId: mode === 'pathology' ? get().activeDiseaseId ?? 'cataract' : null,
    })),

  selectedPartId: null,
  hoveredPartId: null,
  focusLocked: true,
  setSelectedPartId: (id) =>
    set((state) => {
      if (!id) return { selectedPartId: null };
      const part = ANATOMY_PARTS.find((p) => p.id === id);
      return {
        selectedPartId: id,
        cutaway: state.cutaway || Boolean(part?.requiresCutaway),
      };
    }),
  setHoveredPartId: (id) => set({ hoveredPartId: id }),
  setFocusLocked: (locked) => set({ focusLocked: locked }),

  cutaway: false,
  exploded: false,
  showLabels: true,
  presentationMode: false,
  bilingual: true,
  setCutaway: (cutaway) => set({ cutaway }),
  setExploded: (exploded) => set({ exploded }),
  setShowLabels: (showLabels) => set({ showLabels }),
  setPresentationMode: (presentationMode) => set({ presentationMode }),
  setBilingual: (bilingual) => set({ bilingual }),

  activeDiseaseId: null,
  setActiveDiseaseId: (activeDiseaseId) =>
    set({
      activeDiseaseId,
      selectedPartId: null,
      focusLocked: false,
    }),

  refractiveCondition: 'myopia',
  lensType: 'concave',
  diopter: -1.5,
  setRefractiveCondition: (refractiveCondition) => {
    const preset = OPTICS_PRESETS.find((p) => p.id === refractiveCondition);
    set({
      refractiveCondition,
      lensType: preset?.recommendedLens ?? 'none',
      diopter: 0,
    });
  },
  setLensType: (lensType) =>
    set((state) => {
      if (lensType === 'none') return { lensType, diopter: 0 };
      if (lensType === 'concave') return { lensType, diopter: -Math.abs(state.diopter || 2.0) };
      if (lensType === 'convex') return { lensType, diopter: Math.abs(state.diopter || 2.0) };
      return { lensType };
    }),
  setDiopter: (diopter) => set({ diopter }),
  autoCorrectOptics: () => {
    const { refractiveCondition } = get();
    const preset = OPTICS_PRESETS.find((p) => p.id === refractiveCondition);
    if (!preset) return;
    set({
      lensType: preset.recommendedLens,
      diopter: preset.inherentErrorD,
    });
  },

  resetView: () =>
    set({
      selectedPartId: null,
      hoveredPartId: null,
      focusLocked: false,
    }),
}));
