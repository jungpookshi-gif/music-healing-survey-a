export const reviewProfile = 'grouped-review-v1';
export const reviewSnapshotPath = '/review/survey-summary.json';

const stress = ['0–6', '7–10'];
const ages = ['18–24', '25–65'];
const genres = ['pianoBallad', 'otherGenres'];
const purposes = ['destressOrSleep', 'otherListeningPurposes'];
const cultures = ['kr', 'vn'];
const genders = ['female', 'male'];
const work = ['noPaidWork', 'paidWork'];
const frequency = ['neverOrRarely', 'sometimes', 'oftenOrAlways'];

export const reviewDistributions = {
  stressBands: ['0–3', '4–6', '7–10'],
  frequency,
  ageOverview: ages,
  genderOverview: genders,
  cultureOverview: cultures,
  statusOverview: work,
};

// Source answer codes. Legacy choices keep their distinct labels.
export const reviewGenreChoices = [
  'pop', 'ballad', 'classical_piano', 'rock_metal', 'hiphop_rap', 'rnb_soul',
  'lofi_chill', 'ambient_meditation', 'jazz_blues', 'edm_electronic', 'acoustic_folk',
  'ost_soundtrack', 'traditional', 'other', 'hiphop_rnb', 'lofi_ambient',
];
export const reviewPurposeChoices = ['destress', 'study_work', 'sleep', 'commute', 'entertain', 'other', 'none'];

export const reviewMatrices = {
  resonance: [genres, purposes],
  culture: [cultures, genres],
  generation: [ages, stress],
  gender: [genders, stress],
  status: [work, stress],
  frequencyStress: [['upToSometimes', 'oftenOrAlways'], stress],
  durationStress: [['0–60', '61–1440'], stress],
};

export const reviewFlowAxes = [stress, genres, purposes];
