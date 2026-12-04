// The production writer is shared by validation and public aggregate reads.
export const writerEndpoint = 'https://script.google.com/macros/s/AKfycbzpEfaKZevo_1otzCwb3xPljmkdn2P97xR_fpjnqmKDFMBsqi7vYa4OEB7TjCfLn45N/exec';
export const publicSummaryEndpoint = writerEndpoint + '?view=public-stats';
export const publicSummarySchema = 'music-healing-dna.public-summary.v1';

// This development branch is a read-only survey preview.
export const surveyWritesEnabled = false;
