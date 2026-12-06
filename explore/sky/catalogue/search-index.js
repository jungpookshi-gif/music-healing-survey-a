import {normalizeText} from './catalogue.js';

export class SearchIndex {
  constructor(rows) {
    this.records = rows.map(row => ({
      row, search: normalizeText([row.title, row.artist, row.subgenre, row.genre, row.language].join(' '))
    }));
  }

  search({query = '', artist = '', subgenre = '', vocal = '', language = ''} = {}) {
    const tokens = normalizeText(query).split(/\s+/).filter(Boolean);
    return this.records.filter(({row, search}) => (!artist || row.artist === artist) &&
      (!subgenre || row.subgenre === subgenre) && (!vocal || row.vocal === vocal) &&
      (!language || row.language === language) && tokens.every(token => search.includes(token))).map(item => item.row);
  }

  facets() {
    const distinct = key => [...new Set(this.records.map(({row}) => row[key]).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    return {artist: distinct('artist'), subgenre: distinct('subgenre'), language: distinct('language')};
  }
}
