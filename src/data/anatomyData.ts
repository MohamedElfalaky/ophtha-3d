export type AnatomySegment = 'anterior' | 'posterior' | 'adnexa';

export interface AnatomyPart {
  id: string;
  name: string;
  arabicName: string;
  segment: AnatomySegment;
  requiresCutaway: boolean;
  summary: string;
  clinicalPearl: string;
  /** 3D target point on the eye model (eye center = 0,0,0; cornea = +Z; optic nerve = -Z) */
  target: [number, number, number];
  /** Distinct, unmistakable camera position when zoomed in on this part */
  cameraPos: [number, number, number];
  colorBadge: string;
}

export const ANATOMY_PARTS: AnatomyPart[] = [
  {
    id: 'cornea',
    name: 'Cornea',
    arabicName: 'القرنية',
    segment: 'anterior',
    requiresCutaway: false,
    summary:
      'Transparent, avascular dome forming the anterior 1/6 of the outer fibrous tunic. Provides ~43 Diopters (~2/3) of the eye’s total refractive power.',
    clinicalPearl:
      'Five histological layers (Epithelium, Bowman’s, Stroma, Descemet’s, Endothelium). Nutrition comes from aqueous humor and tear film.',
    target: [0, 0, 2.08],
    cameraPos: [2.75, 0.25, 3.05],
    colorBadge: '#38bdf8',
  },
  {
    id: 'anterior-chamber',
    name: 'Anterior Chamber & Angle',
    arabicName: 'الغرفة الأمامية وزاوية التصريف',
    segment: 'anterior',
    requiresCutaway: true,
    summary:
      'Fluid-filled space between the posterior cornea and anterior iris/lens. Aqueous humor drains via the trabecular meshwork and Schlemm’s canal at the iridocorneal angle.',
    clinicalPearl:
      'Outflow resistance at the iridocorneal angle elevates intraocular pressure (IOP), the primary modifiable risk factor in Glaucoma.',
    target: [0, 0.45, 1.72],
    cameraPos: [2.6, 0.55, 2.25],
    colorBadge: '#67e8f9',
  },
  {
    id: 'iris',
    name: 'Iris',
    arabicName: 'القزحية',
    segment: 'anterior',
    requiresCutaway: false,
    summary:
      'Pigmented contractile diaphragm controlling pupil diameter via sphincter pupillae (parasympathetic) and dilator pupillae (sympathetic) muscles.',
    clinicalPearl:
      'Forms the anterior-most part of the uveal tract; inflammation presents as anterior uveitis (iritis) with ciliary flush and cells/flare.',
    target: [0, 0, 1.48],
    cameraPos: [0.18, 0.1, 3.65],
    colorBadge: '#2dd4bf',
  },
  {
    id: 'pupil',
    name: 'Pupil',
    arabicName: 'حدقة العين (البؤبؤ)',
    segment: 'anterior',
    requiresCutaway: false,
    summary:
      'Central aperture of the iris regulating retinal illumination (2–8 mm) and depth of focus while reducing spherical aberration.',
    clinicalPearl:
      'Swinging flashlight test evaluates the afferent pupillary pathway (CN II) and efferent limb (CN III) for RAPD (Marcus Gunn pupil).',
    target: [0, 0, 1.48],
    cameraPos: [0.05, 0.05, 2.95],
    colorBadge: '#94a3b8',
  },
  {
    id: 'lens',
    name: 'Crystalline Lens',
    arabicName: 'العدسة البلورية',
    segment: 'anterior',
    requiresCutaway: true,
    summary:
      'Transparent, biconvex, avascular structure suspended by zonular fibers. Contributes ~15–20 D and changes curvature during accommodation.',
    clinicalPearl:
      'Opacification of lens fibers causes Cataract; loss of elasticity with age leads to Presbyopia around age 40–45.',
    target: [0, 0, 1.06],
    cameraPos: [3.2, 0.15, 1.15],
    colorBadge: '#fbbf24',
  },
  {
    id: 'ciliary-body',
    name: 'Ciliary Body & Zonules',
    arabicName: 'الجسم الهدبي والأربطة المعلقة',
    segment: 'anterior',
    requiresCutaway: true,
    summary:
      'Ring of tissue behind the iris containing the ciliary muscle (accommodation) and ciliary processes (aqueous humor production), anchored to the lens by zonules of Zinn.',
    clinicalPearl:
      'Parasympathetic contraction relaxes the zonules of Zinn, allowing the lens to become more spherical for near vision.',
    target: [0, 0.92, 1.12],
    cameraPos: [2.25, 1.65, 1.95],
    colorBadge: '#fb923c',
  },
  {
    id: 'sclera',
    name: 'Sclera',
    arabicName: 'الصلبة (بياض العين)',
    segment: 'posterior',
    requiresCutaway: false,
    summary:
      'Dense, opaque collagenous outer coat forming the posterior 5/6 of the globe, maintaining globe shape and providing insertion for extraocular muscles.',
    clinicalPearl:
      'Thinnest just posterior to the rectus muscle insertions (~0.3 mm) and thickest posteriorly (~1.0 mm) near the optic nerve.',
    target: [0.8, 0.2, -0.5],
    cameraPos: [4.7, 1.4, -1.1],
    colorBadge: '#e2e8f0',
  },
  {
    id: 'choroid',
    name: 'Choroid',
    arabicName: 'المشيمية',
    segment: 'posterior',
    requiresCutaway: true,
    summary:
      'Highly vascularized middle uveal layer between sclera and retina. Supplies oxygen and nutrients to the outer retina (photoreceptors & RPE).',
    clinicalPearl:
      'Contains Bruch’s membrane internally; choroidal neovascularization (CNV) is a hallmark of wet Age-Related Macular Degeneration.',
    target: [-1.1, 0.55, -0.8],
    cameraPos: [3.25, 1.15, 1.55],
    colorBadge: '#f43f5e',
  },
  {
    id: 'vitreous',
    name: 'Vitreous Humor',
    arabicName: 'الجسم الزجاجي',
    segment: 'posterior',
    requiresCutaway: true,
    summary:
      'Clear, avascular hydrogel (99% water, collagen II, hyaluronic acid) filling the posterior segment and supporting the retina against the choroid.',
    clinicalPearl:
      'Age-related liquefaction (synchysis) leads to Posterior Vitreous Detachment (PVD), presenting with floaters and photopsia.',
    target: [0, 0, -0.25],
    cameraPos: [4.1, 0.5, 0.6],
    colorBadge: '#60a5fa',
  },
  {
    id: 'retina',
    name: 'Retina & Ora Serrata',
    arabicName: 'الشبكية والحد الأمامي للشبكية',
    segment: 'posterior',
    requiresCutaway: true,
    summary:
      '10-layered neurosensory tissue converting photons into neural signals via rods and cones, terminating anteriorly at the scalloped Ora Serrata.',
    clinicalPearl:
      'Separation between the neurosensory retina and the Retinal Pigment Epithelium (RPE) constitutes a Retinal Detachment.',
    target: [-0.65, 0.1, -1.25],
    cameraPos: [3.7, 0.45, 2.25],
    colorBadge: '#f97316',
  },
  {
    id: 'macula',
    name: 'Macula Lutea & Fovea',
    arabicName: 'البقعة الصفراء والنقرة المركزية',
    segment: 'posterior',
    requiresCutaway: true,
    summary:
      'Central ~5.5 mm retinal region temporal to the optic disc. The central foveola contains exclusively densely packed cones for highest visual acuity.',
    clinicalPearl:
      'Foveal avascular zone (FAZ) is nourished entirely by the underlying choriocapillaris; appears as a cherry-red spot in CRAO.',
    target: [0.2, 0, -1.79],
    cameraPos: [2.1, 0.18, 1.45],
    colorBadge: '#facc15',
  },
  {
    id: 'optic-nerve',
    name: 'Optic Nerve & Vessels',
    arabicName: 'العصب البصري والأوعية المركزية',
    segment: 'posterior',
    requiresCutaway: false,
    summary:
      'CN II formed by ~1.2 million retinal ganglion cell axons exiting through the lamina cribrosa, carrying the central retinal artery and vein.',
    clinicalPearl:
      'Cup-to-disc ratio (normal ≤ 0.3) increases in Glaucoma; optic disc swelling (papilledema) indicates raised intracranial pressure.',
    target: [-0.45, -0.05, -2.15],
    cameraPos: [-3.05, 0.85, -3.65],
    colorBadge: '#eab308',
  },
  {
    id: 'extraocular-muscles',
    name: 'Extraocular Muscles (EOMs)',
    arabicName: 'العضلات المحيطة بالعين (6 عضلات)',
    segment: 'adnexa',
    requiresCutaway: false,
    summary:
      'Six muscles controlling eye movement: 4 Recti (Superior, Inferior, Medial, Lateral) originating from the annulus of Zinn, and 2 Obliques (Superior via trochlea, Inferior).',
    clinicalPearl:
      'Innervation mnemonic LR6 SO4 R3: Lateral Rectus = CN VI, Superior Oblique = CN IV, all others = CN III (Oculomotor).',
    target: [0, 0.1, -0.4],
    cameraPos: [4.85, 2.15, 1.25],
    colorBadge: '#fb7185',
  },
];
