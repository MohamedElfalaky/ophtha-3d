export interface PathologyItem {
  id: string;
  name: string;
  arabicName: string;
  category: string;
  affectedParts: string[];
  highlightColor: string;
  severityLabel: string;
  pathophysiology: string;
  clinicalSigns: string[];
  symptoms: string[];
  target: [number, number, number];
  cameraPos: [number, number, number];
}

export const PATHOLOGIES: PathologyItem[] = [
  {
    id: 'cataract',
    name: 'Cataract',
    arabicName: 'المياه البيضاء (الساد)',
    category: 'Lens',
    affectedParts: ['lens'],
    highlightColor: '#f59e0b',
    severityLabel: 'Progressive Opacification',
    pathophysiology:
      'Aggregation and cross-linking of crystallin proteins within the lens fibers scatter incoming light, reducing retinal image contrast and acuity.',
    clinicalSigns: [
      'Nuclear sclerosis (yellow-brown brunescent tint) or cortical spokes',
      'Diminished red reflex on direct ophthalmoscopy',
      'Myopic shift ("second sight" in nuclear cataract)',
    ],
    symptoms: [
      'Painless, progressive blurred vision',
      'Glare and halos around headlights at night',
      'Faded color perception',
    ],
    target: [0, 0, 1.05],
    cameraPos: [2.6, 0.8, 2.7],
  },
  {
    id: 'glaucoma',
    name: 'Open-Angle Glaucoma',
    arabicName: 'المياه الزرقاء (الجلوكوما)',
    category: 'Optic Nerve & Aqueous',
    affectedParts: ['anterior-chamber', 'optic-nerve'],
    highlightColor: '#06b6d4',
    severityLabel: 'Optic Neuropathy',
    pathophysiology:
      'Impaired aqueous outflow through the trabecular meshwork elevates IOP, causing mechanical compression and ischemic damage to retinal ganglion cell axons at the lamina cribrosa.',
    clinicalSigns: [
      'Increased cup-to-disc ratio (> 0.6) & vertical cupping',
      'Nasalization of retinal vessels & nerve fiber layer thinning',
      'Elevated IOP (> 21 mmHg) in most cases',
    ],
    symptoms: [
      'Asymptomatic early ("thief of sight")',
      'Progressive peripheral visual field loss (arcuate scotoma)',
      'Late tunnel vision',
    ],
    target: [-0.3, 0, -1.2],
    cameraPos: [3.6, 1.3, 0.5],
  },
  {
    id: 'keratoconus',
    name: 'Keratoconus',
    arabicName: 'القرنية المخروطية',
    category: 'Cornea',
    affectedParts: ['cornea'],
    highlightColor: '#38bdf8',
    severityLabel: 'Corneal Ectasia',
    pathophysiology:
      'Progressive non-inflammatory stromal thinning and biomechanical weakening cause the central/paracentral cornea to bulge into an irregular cone.',
    clinicalSigns: [
      'Munson’s sign (V-shaped lower lid indentation on downgaze)',
      'Fleischer ring (iron deposition at cone base)',
      'Vogt’s striae & scissoring reflex on retinoscopy',
    ],
    symptoms: [
      'Rapidly progressive myopia and irregular astigmatism',
      'Frequent glasses prescription changes',
      'Monocular diplopia / ghosting',
    ],
    target: [0, 0, 2.15],
    cameraPos: [2.5, 0.6, 3.6],
  },
  {
    id: 'diabetic-retinopathy',
    name: 'Diabetic Retinopathy',
    arabicName: 'اعتلال الشبكية السكري',
    category: 'Retina',
    affectedParts: ['retina'],
    highlightColor: '#ef4444',
    severityLabel: 'Microvascular',
    pathophysiology:
      'Chronic hyperglycemia damages retinal capillary pericytes, leading to microaneurysms, vascular leakage, capillary non-perfusion, and VEGF-driven neovascularization.',
    clinicalSigns: [
      'Microaneurysms, dot-blot hemorrhages, hard exudates',
      'Cotton-wool spots (nerve fiber layer infarcts)',
      'Neovascularization of the disc (NVD) or elsewhere (NVE)',
    ],
    symptoms: [
      'Often asymptomatic until macular edema or vitreous hemorrhage',
      'Sudden floaters or dark curtains',
      'Central vision distortion',
    ],
    target: [0.3, 0.1, -1.65],
    cameraPos: [3.2, 1.0, 1.5],
  },
  {
    id: 'amd',
    name: 'Age-Related Macular Degeneration',
    arabicName: 'الضمور البقعي المرتبط بالعمر',
    category: 'Macula',
    affectedParts: ['macula', 'choroid'],
    highlightColor: '#eab308',
    severityLabel: 'Central Degeneration',
    pathophysiology:
      'Accumulation of sub-RPE drusen and Bruch’s membrane degeneration impair photoreceptor nourishment (Dry AMD), or trigger choroidal neovascularization and subretinal fluid (Wet AMD).',
    clinicalSigns: [
      'Macular drusen (yellow sub-RPE deposits)',
      'Geographic atrophy or subretinal hemorrhage (Wet)',
      'Amsler grid metamorphopsia',
    ],
    symptoms: [
      'Straight lines appear wavy (metamorphopsia)',
      'Central scotoma affecting reading and face recognition',
      'Preserved peripheral navigation vision',
    ],
    target: [0.22, 0, -1.78],
    cameraPos: [2.9, 0.9, 1.4],
  },
  {
    id: 'retinal-detachment',
    name: 'Retinal Detachment',
    arabicName: 'انفصال الشبكية',
    category: 'Retina',
    affectedParts: ['retina', 'vitreous'],
    highlightColor: '#fb7185',
    severityLabel: 'Ocular Emergency',
    pathophysiology:
      'Liquefied vitreous enters a retinal tear (rhegmatogenous), dissecting the neurosensory retina away from the underlying RPE and cutting off outer retinal nutrition.',
    clinicalSigns: [
      'Elevated, corrugated gray retinal fold undulating on eye movement',
      'Tobacco dust (Shafer’s sign) in anterior vitreous',
      'Relative afferent pupillary defect (RAPD) if extensive',
    ],
    symptoms: [
      'Sudden shower of floaters and flashes of light (photopsia)',
      'Progressive dark curtain/shadow across visual field',
      'Painless loss of vision if macula detaches',
    ],
    target: [0.8, 0.3, -1.35],
    cameraPos: [3.5, 1.3, 1.4],
  },
  {
    id: 'uveitis',
    name: 'Anterior Uveitis (Iritis)',
    arabicName: 'التهاب القزحية والجسم الهدبي',
    category: 'Uveal Tract',
    affectedParts: ['iris', 'ciliary-body'],
    highlightColor: '#f43f5e',
    severityLabel: 'Inflammatory',
    pathophysiology:
      'Breakdown of the blood-aqueous barrier releases leukocytes and protein into the anterior chamber, irritating the iris sphincter and ciliary muscle.',
    clinicalSigns: [
      'Circumcorneal ciliary flush (violaceous perilimbal injection)',
      'Anterior chamber cells & flare, keratic precipitates (KPs)',
      'Miotic pupil and posterior synechiae',
    ],
    symptoms: [
      'Deep aching ocular pain and photophobia',
      'Redness and tearing without purulent discharge',
      'Blurred vision',
    ],
    target: [0, 0.3, 1.45],
    cameraPos: [2.4, 0.9, 3.3],
  },
  {
    id: 'optic-neuritis',
    name: 'Optic Neuritis',
    arabicName: 'التهاب العصب البصري',
    category: 'Optic Nerve',
    affectedParts: ['optic-nerve'],
    highlightColor: '#facc15',
    severityLabel: 'Demyelinating / Inflammatory',
    pathophysiology:
      'Immune-mediated demyelination of the optic nerve (commonly associated with Multiple Sclerosis) slows or blocks axonal conduction to the visual cortex.',
    clinicalSigns: [
      'Relative afferent pupillary defect (RAPD)',
      'Dyschromatopsia (red desaturation out of proportion to acuity)',
      'Normal disc (retrobulbar) or swollen disc (papillitis)',
    ],
    symptoms: [
      'Subacute unilateral vision loss over hours to days',
      'Pain with extraocular eye movements (retro-orbital)',
      'Uhthoff’s phenomenon (worsening with heat)',
    ],
    target: [-0.45, -0.05, -2.2],
    cameraPos: [-3.2, 1.2, -3.5],
  },
];
