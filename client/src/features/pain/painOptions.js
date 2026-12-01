// Values MUST match docs/data-model.md (PainEntry allowed values). Do not rename or add.
// `label` is display text only — never sent to the backend.

export const LOCATIONS = [
  { value: 'lower_abdomen', label: 'Tummy'   },
  { value: 'lower_back',    label: 'Back'    },
  { value: 'head',          label: 'Head'    },
  { value: 'thighs',        label: 'Legs'    },
  { value: 'chest',         label: 'Chest'   },
  { value: 'whole_body',    label: 'All over' },
]

export const QUALITIES = [
  { value: 'pounding',  label: 'Pounding'  },
  { value: 'sharp',     label: 'Sharp'     },
  { value: 'squeezing', label: 'Squeezing' },
  { value: 'burning',   label: 'Burning'   },
  { value: 'cramping',  label: 'Cramping'  },
]

export const INTENSITIES = [
  { value: 'mild',     label: 'A little' },
  { value: 'moderate', label: 'Medium'   },
  { value: 'severe',   label: 'A lot'    },
]

export const TIMINGS = [
  { value: 'constant',         label: 'All the time'   },
  { value: 'comes_and_goes',   label: 'Comes and goes' },
  { value: 'only_when_moving', label: 'When I move'    },
]

export const labelFor = (list, value) => list.find((o) => o.value === value)?.label ?? ''

// Clinical labels for doctor-facing screens only — do not use on the pain board.
export const CLINICAL_LOCATIONS = [
  { value: 'lower_abdomen', label: 'Lower abdomen' },
  { value: 'lower_back',    label: 'Lower back'    },
  { value: 'head',          label: 'Head'          },
  { value: 'thighs',        label: 'Thighs'        },
  { value: 'chest',         label: 'Chest'         },
  { value: 'whole_body',    label: 'Whole body'    },
]

export const CLINICAL_INTENSITIES = [
  { value: 'mild',     label: 'Mild'     },
  { value: 'moderate', label: 'Moderate' },
  { value: 'severe',   label: 'Severe'   },
]

export const CLINICAL_TIMINGS = [
  { value: 'constant',         label: 'Constant'         },
  { value: 'comes_and_goes',   label: 'Comes and goes'   },
  { value: 'only_when_moving', label: 'Only when moving' },
]
