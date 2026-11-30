import { EyeScene } from './components/canvas/EyeScene';
import { TopBar } from './components/ui/TopBar';
import { AnatomyPanel } from './components/ui/AnatomyPanel';
import { PathologyPanel } from './components/ui/PathologyPanel';
import { OpticsPanel } from './components/ui/OpticsPanel';
import { ControlsHUD } from './components/ui/ControlsHUD';
import { useAppStore } from './store/useAppStore';

export function App() {
  const mode = useAppStore((s) => s.mode);
  const presentationMode = useAppStore((s) => s.presentationMode);

  return (
    <main className="w-screen h-screen bg-[#070B12] relative overflow-hidden select-none">
      {/* 3D Interactive Ophthalmology Canvas */}
      <EyeScene />

      {/* Top Navigation & Mode Switcher */}
      <TopBar />

      {/* Mode-Specific Sidebars (hidden in Lecture/Presentation Mode) */}
      {!presentationMode && (
        <>
          {mode === 'anatomy' && <AnatomyPanel />}
          {mode === 'pathology' && <PathologyPanel />}
          {mode === 'optics' && <OpticsPanel />}
        </>
      )}

      {/* Bottom 3D View Controls */}
      <ControlsHUD />
    </main>
  );
}

export default App;
