export const QUESTIONS = [
  { id: 'strips', text: 'Can they manage small adhesive strips?',
    help: 'Peeling a backing off and pressing a pad into place.' },
  { id: 'texture', text: 'Are they sensitive to certain textures?',
    help: 'For example, they dislike scratchy, plastic-feeling or bulky materials.' },
  { id: 'underwear', text: 'Do they need something worn like underwear?',
    help: 'Something that pulls up and down in one piece.' },
  { id: 'help', text: 'Do they need help changing?',
    help: 'A caregiver usually has to help with changing.' },
];

export const PRODUCTS = {
  periodUnderwear: {
    name: 'Period underwear',
    pros: ['No stickers or wrappers', 'Pulls on like normal underwear', 'Soft fabric, so often well tolerated'],
    cons: ['Costs more up front', 'Must be rinsed and washed, which is extra work', 'Less absorbent on heavy days, so you may need several pairs'],
    ease: { rating: 5, label: 'Very easy to wear', note: 'Washing and drying is the hard part.' },
  },
  easyOpenPads: {
    name: 'Pads with easy-open wrappers',
    pros: ['Cheap and easy to find', 'Disposable, so no washing', 'A caregiver can change one quickly'],
    cons: ['The sticky backing still needs peeling', 'Can bunch or shift', 'Some people dislike the plastic feel'],
    ease: { rating: 3, label: 'Moderate', note: 'Easier than standard wrappers, but placement takes fine motor skill.' },
  },
  clothPads: {
    name: 'Reusable cloth pads',
    pros: ['Soft cotton, often good for texture sensitivity', 'No adhesive, they fasten with snaps', 'Cheaper over time'],
    cons: ['Snaps can be fiddly', 'Need rinsing, washing and drying', 'Used pads must be carried until you can wash them'],
    ease: { rating: 2, label: 'Harder', note: 'Needs fine motor skill and a laundry routine.' },
  },
  cup: {
    name: 'Menstrual cup',
    pros: ['Holds a lot, so changes are less frequent', 'No stickers or fabric against the skin', 'Cheap over time'],
    cons: ['Needs insertion and removal, which is a big learning curve', 'Needs comfort with body awareness and privacy', 'Hard to do safely without clear communication'],
    ease: { rating: 1, label: 'Hardest', note: 'Usually not a first choice. Talk to a doctor or nurse first.' },
  },
};

const WEIGHTS = {
  strips: {
    yes: { easyOpenPads: 3, clothPads: 0, cup: 1, periodUnderwear: 0 },
    no:  { easyOpenPads: -1, clothPads: 1, cup: 0, periodUnderwear: 3 },
  },
  texture: {
    yes: { periodUnderwear: 1, clothPads: 2, easyOpenPads: -1, cup: -2 },
    no:  { periodUnderwear: 0, clothPads: 0, easyOpenPads: 1, cup: 0 },
  },
  underwear: {
    yes: { periodUnderwear: 3, easyOpenPads: -1, clothPads: -1, cup: 0 },
    no:  { periodUnderwear: 0, easyOpenPads: 1, clothPads: 0, cup: 0 },
  },
  help: {
    yes: { periodUnderwear: 1, easyOpenPads: 1, clothPads: -1, cup: -3 },
    no:  { periodUnderwear: 0, easyOpenPads: 1, clothPads: 1, cup: 1 },
  },
};

const ORDER = ['periodUnderwear', 'easyOpenPads', 'clothPads', 'cup'];

export function scoreAnswers(answers) {
  const scores = Object.fromEntries(ORDER.map((k) => [k, 0]));
  for (const [qid, answer] of Object.entries(answers)) {
    const w = WEIGHTS[qid]?.[answer];
    if (!w) continue;
    for (const [product, pts] of Object.entries(w)) scores[product] += pts;
  }
  return scores;
}

export function getRecommendations(answers) {
  const scores = scoreAnswers(answers);
  const ranked = ORDER
    .map((key) => ({ key, score: scores[key], ...PRODUCTS[key] }))
    .sort((a, b) => b.score - a.score || ORDER.indexOf(a.key) - ORDER.indexOf(b.key));
  return { top: ranked.slice(0, 2), others: ranked.slice(2) };
}