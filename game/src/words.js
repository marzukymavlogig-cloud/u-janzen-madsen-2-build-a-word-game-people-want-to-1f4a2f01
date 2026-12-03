// Word bank for The Word Alchemist. Every entry is an original definition
// written for this game, answered by 2-3 morphemes. Each morpheme carries
// its gloss, so any brew (right or wrong) can be explained in plain words:
// the brewed word's meaning is just its morphemes' glosses joined together.
// `def` is the clue shown to the player; `parts` brew the answer word.
export const WORDS = [
  { def: 'fear of heights', parts: [{ t: 'acro', g: 'high' }, { t: 'phobia', g: 'fear' }] },
  { def: 'one who loves books', parts: [{ t: 'biblio', g: 'book' }, { t: 'phile', g: 'lover' }] },
  { def: 'love of wisdom', parts: [{ t: 'philo', g: 'love' }, { t: 'sophy', g: 'wisdom' }] },
  { def: 'the study of life', parts: [{ t: 'bio', g: 'life' }, { t: 'logy', g: 'study' }] },
  { def: 'a device that carries sound over distance', parts: [{ t: 'tele', g: 'far' }, { t: 'phone', g: 'sound' }] },
  { def: 'a device for seeing far away', parts: [{ t: 'tele', g: 'far' }, { t: 'scope', g: 'view' }] },
  { def: 'a life story written by the person who lived it', parts: [{ t: 'auto', g: 'self' }, { t: 'bio', g: 'life' }, { t: 'graphy', g: 'writing' }] },
  { def: 'fear of spiders', parts: [{ t: 'arachno', g: 'spider' }, { t: 'phobia', g: 'fear' }] },
  { def: 'one who hates people', parts: [{ t: 'miso', g: 'hate' }, { t: 'anthrope', g: 'person' }] },
  { def: 'one who loves plants', parts: [{ t: 'botano', g: 'plant' }, { t: 'phile', g: 'lover' }] },
  { def: 'the study of the stars and their order', parts: [{ t: 'astro', g: 'star' }, { t: 'nomy', g: 'law' }] },
  { def: 'fear of the dark', parts: [{ t: 'nycto', g: 'night' }, { t: 'phobia', g: 'fear' }] },
  { def: 'a device that measures heat', parts: [{ t: 'thermo', g: 'heat' }, { t: 'meter', g: 'measure' }] },
  { def: 'one who studies the mind', parts: [{ t: 'psycho', g: 'mind' }, { t: 'logist', g: 'one who studies' }] },
  { def: 'a life story written by someone else', parts: [{ t: 'bio', g: 'life' }, { t: 'graphy', g: 'writing' }] },
  { def: 'rule by the people', parts: [{ t: 'demo', g: 'people' }, { t: 'cracy', g: 'rule' }] },
  { def: 'rule by a single ruler', parts: [{ t: 'mono', g: 'one' }, { t: 'archy', g: 'rule' }] },
  { def: 'rule by the rich', parts: [{ t: 'pluto', g: 'wealth' }, { t: 'cracy', g: 'rule' }] },
  { def: 'fear of enclosed spaces', parts: [{ t: 'claustro', g: 'closed' }, { t: 'phobia', g: 'fear' }] },
  { def: 'a wild passion for music', parts: [{ t: 'melo', g: 'song' }, { t: 'mania', g: 'passion' }] },
  { def: 'one who fears strangers', parts: [{ t: 'xeno', g: 'stranger' }, { t: 'phobe', g: 'one who fears' }] },
  { def: 'the study of the earth', parts: [{ t: 'geo', g: 'earth' }, { t: 'logy', g: 'study' }] },
  { def: 'the study of words', parts: [{ t: 'lexico', g: 'word' }, { t: 'logy', g: 'study' }] },
  { def: 'writing with light', parts: [{ t: 'photo', g: 'light' }, { t: 'graphy', g: 'writing' }] },
  { def: 'one who draws maps', parts: [{ t: 'carto', g: 'map' }, { t: 'grapher', g: 'one who draws' }] },
  { def: 'the study of ancient life', parts: [{ t: 'paleo', g: 'old' }, { t: 'onto', g: 'being' }, { t: 'logy', g: 'study' }] },
  { def: 'a device that measures time', parts: [{ t: 'chrono', g: 'time' }, { t: 'meter', g: 'measure' }] },
  { def: 'fear of open public places', parts: [{ t: 'agora', g: 'open place' }, { t: 'phobia', g: 'fear' }] },
  { def: 'one who loves the stars', parts: [{ t: 'astro', g: 'star' }, { t: 'phile', g: 'lover' }] },
  { def: 'a shape with many angles', parts: [{ t: 'poly', g: 'many' }, { t: 'gon', g: 'angle' }] },
  { def: 'one who speaks many languages', parts: [{ t: 'poly', g: 'many' }, { t: 'glot', g: 'tongue' }] },
  { def: 'healing of the mind through talking', parts: [{ t: 'psycho', g: 'mind' }, { t: 'therapy', g: 'healing' }] },
  { def: 'one who loves water', parts: [{ t: 'hydro', g: 'water' }, { t: 'phile', g: 'lover' }] },
  { def: 'one who loves the night', parts: [{ t: 'nycto', g: 'night' }, { t: 'phile', g: 'lover' }] },
  { def: 'an organism that loves heat', parts: [{ t: 'thermo', g: 'heat' }, { t: 'phile', g: 'lover' }] },
  { def: 'fear of fire', parts: [{ t: 'pyro', g: 'fire' }, { t: 'phobia', g: 'fear' }] },
  { def: 'a wild passion for fire', parts: [{ t: 'pyro', g: 'fire' }, { t: 'mania', g: 'passion' }] },
  { def: 'the study of birds', parts: [{ t: 'ornitho', g: 'bird' }, { t: 'logy', g: 'study' }] },
  { def: 'one who studies insects', parts: [{ t: 'entomo', g: 'insect' }, { t: 'logist', g: 'one who studies' }] },
  { def: 'secret writing in code', parts: [{ t: 'crypto', g: 'hidden' }, { t: 'graphy', g: 'writing' }] },
  { def: 'the measure of the earth', parts: [{ t: 'geo', g: 'earth' }, { t: 'metry', g: 'measure' }] },
  { def: 'one who loves words', parts: [{ t: 'logo', g: 'word' }, { t: 'phile', g: 'lover' }] },
  { def: 'fear of death', parts: [{ t: 'necro', g: 'dead' }, { t: 'phobia', g: 'fear' }] },
  { def: 'one who loves the sea', parts: [{ t: 'thalasso', g: 'sea' }, { t: 'phile', g: 'lover' }] },
  { def: 'writing about the sea', parts: [{ t: 'oceano', g: 'sea' }, { t: 'graphy', g: 'writing' }] },
  { def: 'many voices sounding together', parts: [{ t: 'poly', g: 'many' }, { t: 'phony', g: 'sound' }] },
  { def: 'rule by oneself alone', parts: [{ t: 'auto', g: 'self' }, { t: 'cracy', g: 'rule' }] },
  { def: 'rule by a small few', parts: [{ t: 'oligo', g: 'few' }, { t: 'archy', g: 'rule' }] },
  { def: 'writing sent over a distance', parts: [{ t: 'tele', g: 'far' }, { t: 'graphy', g: 'writing' }] },
  { def: 'one who loves the moon', parts: [{ t: 'seleno', g: 'moon' }, { t: 'phile', g: 'lover' }] },
  { def: 'fear of the moon', parts: [{ t: 'seleno', g: 'moon' }, { t: 'phobia', g: 'fear' }] },
  { def: 'one who fears the night', parts: [{ t: 'nycto', g: 'night' }, { t: 'phobe', g: 'one who fears' }] },
  { def: 'taking many forms', parts: [{ t: 'poly', g: 'many' }, { t: 'morph', g: 'form' }] },
  { def: 'a change of form into something new', parts: [{ t: 'meta', g: 'change' }, { t: 'morph', g: 'form' }, { t: 'osis', g: 'process' }] },
  { def: 'one who loves the sun', parts: [{ t: 'helio', g: 'sun' }, { t: 'phile', g: 'lover' }] },
  { def: 'fear of the sun', parts: [{ t: 'helio', g: 'sun' }, { t: 'phobia', g: 'fear' }] },
  { def: 'writing with the sun', parts: [{ t: 'helio', g: 'sun' }, { t: 'graphy', g: 'writing' }] },
  { def: 'fear of animals', parts: [{ t: 'zoo', g: 'animal' }, { t: 'phobia', g: 'fear' }] },
  { def: 'one who loves animals', parts: [{ t: 'zoo', g: 'animal' }, { t: 'phile', g: 'lover' }] },
  { def: 'the study of animals', parts: [{ t: 'zoo', g: 'animal' }, { t: 'logy', g: 'study' }] },
];

// Decoy morphemes for the tile rack: plausible-looking pieces that are never
// part of the current answer, so the rack always has tempting wrong choices.
export const DECOYS = [
  { t: 'cryo', g: 'cold' },
  { t: 'aero', g: 'air' },
  { t: 'mega', g: 'great' },
  { t: 'micro', g: 'small' },
  { t: 'cide', g: 'kill' },
  { t: 'vore', g: 'eat' },
  { t: 'mancy', g: 'divination' },
  { t: 'naut', g: 'sailor' },
  { t: 'drome', g: 'course' },
  { t: 'pedia', g: 'learning' },
  { t: 'tomy', g: 'cutting' },
  { t: 'crat', g: 'ruler' },
  { t: 'gamy', g: 'marriage' },
  { t: 'lith', g: 'stone' },
  { t: 'derm', g: 'skin' },
  { t: 'odont', g: 'tooth' },
  { t: 'pod', g: 'foot' },
  { t: 'cracy', g: 'rule' },
  { t: 'mania', g: 'passion' },
  { t: 'scope', g: 'view' },
  { t: 'meter', g: 'measure' },
  { t: 'graphy', g: 'writing' },
  { t: 'phobia', g: 'fear' },
  { t: 'phile', g: 'lover' },
];

export function answerWord(entry) {
  return entry.parts.map((p) => p.t).join('');
}

export function glossOf(parts) {
  return parts.map((p) => `${p.t} = ${p.g}`).join('  ·  ');
}
