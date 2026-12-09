import {publicSummaryEndpoint} from '../assets/scripts/api/config.js';

const endpoint = new URL(publicSummaryEndpoint);
endpoint.searchParams.set('view','public-stats-v2');

export const storyV2Source = {endpoint:endpoint.href, requireBaseline:true};
