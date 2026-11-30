export type RefractiveCondition = 'emmetropia' | 'myopia' | 'hyperopia' | 'astigmatism';
export type TrialLensType = 'none' | 'concave' | 'convex' | 'cylindrical';

export interface OpticsPreset {
  id: RefractiveCondition;
  name: string;
  arabicName: string;
  inherentErrorD: number; // Negative = myopic excess power, Positive = hyperopic deficit
  recommendedLens: TrialLensType;
  description: string;
  focalExplanation: string;
}

export const OPTICS_PRESETS: OpticsPreset[] = [
  {
    id: 'emmetropia',
    name: 'Emmetropia (Normal)',
    arabicName: 'عين طبيعية (سليمة)',
    inherentErrorD: 0,
    recommendedLens: 'none',
    description:
      'Parallel light rays from infinity focus precisely on the fovea with accommodation relaxed.',
    focalExplanation: 'Focal point = 0.00 mm offset (Exact Retinal Focus)',
  },
  {
    id: 'myopia',
    name: 'Myopia (Nearsightedness)',
    arabicName: 'قصر النظر',
    inherentErrorD: -3.5,
    recommendedLens: 'concave',
    description:
      'Axial length is too long or corneal/lenticular power is too strong; rays converge in front of the retina.',
    focalExplanation:
      'Corrected with a Concave (Diverging, −) lens to push the focal point posteriorly onto the retina.',
  },
  {
    id: 'hyperopia',
    name: 'Hyperopia (Farsightedness)',
    arabicName: 'طول النظر',
    inherentErrorD: +3.0,
    recommendedLens: 'convex',
    description:
      'Axial length is too short or refractive power is insufficient; unaccommodated rays converge behind the retina.',
    focalExplanation:
      'Corrected with a Convex (Converging, +) lens to pull the focal point anteriorly onto the retina.',
  },
  {
    id: 'astigmatism',
    name: 'Astigmatism',
    arabicName: 'الاستجماتيزم (اللابؤرية)',
    inherentErrorD: -2.25,
    recommendedLens: 'cylindrical',
    description:
      'Corneal toricity causes unequal refraction across meridians (vertical vs horizontal), creating two focal lines.',
    focalExplanation:
      'Corrected with a Cylindrical lens oriented along the required meridian to collapse the Sturm’s conoid onto the retina.',
  },
];

export interface RayCalculation {
  /** Net residual refractive error in Diopters (0 = sharp focus on retina) */
  residualErrorD: number;
  /** World Z coordinate of the focal point (Retina fovea is at z = -1.78, Cornea at z = +2.05) */
  focalZ: number;
  /** Secondary meridian focal Z for astigmatism Sturm's conoid */
  secondaryFocalZ: number;
  /** CSS blur in pixels for the Snellen chart patient simulation */
  snellenBlurPx: number;
  /** Visual acuity estimate string e.g. 6/6, 6/18, 6/60 */
  estimatedAcuity: string;
  /** Status label */
  focusStatus: 'Exact Retinal Focus' | 'In Front of Retina (Myopic)' | 'Behind Retina (Hyperopic)' | 'Astigmatic Split Focus';
}

export function calculateOptics(
  condition: RefractiveCondition,
  lensType: TrialLensType,
  diopter: number
): RayCalculation {
  const preset = OPTICS_PRESETS.find((p) => p.id === condition) ?? OPTICS_PRESETS[0];

  // Effective lens power based on selected trial lens type
  let effectiveLensD = 0;
  if (lensType === 'concave') {
    effectiveLensD = -Math.abs(diopter);
  } else if (lensType === 'convex') {
    effectiveLensD = Math.abs(diopter);
  } else if (lensType === 'cylindrical') {
    effectiveLensD = diopter;
  }

  // Residual error: if eye needs -3.5D (inherentErrorD = -3.5) and we put -3.5D lens -> residual = 0!
  // Wait: Myopia has excess + power (+3.5D over) so it needs -3.5D lens.
  // Let's make sign convention crystal clear:
  // preset.inherentErrorD is the *corrective* diopter needed (e.g. -3.5D for Myopia, +3.0D for Hyperopia).
  // So residualErrorD = effectiveLensD - preset.inherentErrorD.
  // If residualErrorD > 0 -> too much + power -> focuses IN FRONT of retina (positive Z shift).
  // If residualErrorD < 0 -> too little + power -> focuses BEHIND retina (negative Z shift).
  const residualErrorD = Number((effectiveLensD - preset.inherentErrorD).toFixed(2));

  const RETINA_Z = -1.78;
  // Map each Diopter of residual error to ~0.16 world units of focal shift
  const zShift = residualErrorD * 0.16;
  const focalZ = Math.max(-3.6, Math.min(0.6, RETINA_Z + zShift));

  const isAstigmaticSplit = condition === 'astigmatism' && lensType !== 'cylindrical';
  const secondaryFocalZ = isAstigmaticSplit
    ? Math.max(-3.6, Math.min(0.6, focalZ + 0.42))
    : focalZ;

  const absError = Math.abs(residualErrorD) + (isAstigmaticSplit ? 1.25 : 0);
  const snellenBlurPx = Math.min(14, Number((absError * 1.45).toFixed(2)));

  let estimatedAcuity = '6/6 (20/20)';
  if (absError >= 0.25 && absError < 0.75) estimatedAcuity = '6/9 (20/30)';
  else if (absError >= 0.75 && absError < 1.5) estimatedAcuity = '6/18 (20/60)';
  else if (absError >= 1.5 && absError < 2.75) estimatedAcuity = '6/36 (20/120)';
  else if (absError >= 2.75) estimatedAcuity = '6/60 (20/200)';

  let focusStatus: RayCalculation['focusStatus'] = 'Exact Retinal Focus';
  if (isAstigmaticSplit) {
    focusStatus = 'Astigmatic Split Focus';
  } else if (residualErrorD > 0.2) {
    focusStatus = 'In Front of Retina (Myopic)';
  } else if (residualErrorD < -0.2) {
    focusStatus = 'Behind Retina (Hyperopic)';
  }

  return {
    residualErrorD,
    focalZ,
    secondaryFocalZ,
    snellenBlurPx,
    estimatedAcuity,
    focusStatus,
  };
}
