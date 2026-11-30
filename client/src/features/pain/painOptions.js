// Values MUST match docs/data-model.md (PainEntry allowed values). Do not rename or add.
// `label` is display text only — it is never sent to the backend.

export const LOCATIONS = [
  { value: 'head', label: 'Head' },
  { value: 'chest', label: 'Chest' },
  { value: 'lower_abdomen', label: 'Tummy' },
  { value: 'lower_back', label: 'Lower back' },
  { value: 'thighs', label: 'Upper legs' },
  { value: 'whole_body', label: 'All over' },
]

export const QUALITIES = [
  { value: 'pounding', label: 'Pounding' },
  { value: 'sharp', label: 'Sharp' },
  { value: 'squeezing', label: 'Squeezing' },
  { value: 'burning', label: 'Burning' },
  { value: 'cramping', label: 'Cramping' },
]

export const INTENSITIES = [
  // `tile` is an extra colour cue only; the face, word and level bars carry the meaning.
  { value: 'mild', label: 'Mild', sublabel: 'A little', tile: 'bg-green-100' },
  { value: 'moderate', label: 'Moderate', sublabel: 'Medium', tile: 'bg-yellow-100' },
  { value: 'severe', label: 'Severe', sublabel: 'A lot', tile: 'bg-red-100' },
]

export const labelFor = (list, value) => list.find((o) => o.value === value)?.label ?? ''
