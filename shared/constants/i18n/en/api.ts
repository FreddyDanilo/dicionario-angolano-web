export const api = {
  title: "API",
  h1: "API for Developers",
  intro:
    "Freely access our data to build your own applications or train AI. We provide the complete database of words and pronunciations.",
  db_title: "Database",
  db_desc: "Complete JSON with all words.",
  db_btn: "Download JSON",
  audio_title: "Audio Files",
  audio_desc: "ZIP file with all pronunciations in MP3 format.",
  audio_btn: "Download ZIP",
  structure_title: "Object Structure",
  required_fields: "Required Fields",
  optional_fields: "Optional Fields",
  fields: {
    word: "The main word, expression, or slang.",
    syllables: 'The syllable separation of the word (e.g., "ku-du-ro").',
    meanings: "List of meanings in Portuguese.",
    englishMeanings: "Translations or approximate meanings in English.",
    partOfSpeech: "Part of speech (Verb, Noun, Adjective, etc.).",
    author: "List of names of the authors who contributed the word.",
    audio:
      "Name of the MP3 file in the audios folder. Empty if missing.",
    description: "Additional context, curiosities, or historical origin of the word.",
    synonyms: "Synonyms for the word.",
    antonyms: "Antonyms for the word.",
    examples:
      'List of objects containing example sentences with the slang and its "translation" to formal Portuguese.',
    isSensitive:
      "If true, indicates that the word may contain obscene or adult (+18) language.",
  },
};
