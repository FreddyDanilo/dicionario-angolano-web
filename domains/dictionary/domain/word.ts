export interface Word {
  word: string;
  meanings: string[];
  author: string[];
  audio: string;
  examples: Example[];
  description: string;
  englishDescription?: string;
  isSensitive: boolean;
  syllables: string;
  partOfSpeech: string[];
  englishMeanings: string[];
  synonyms: string[];
  antonyms: string[];
}

export interface Example {
  angolan: string;
  portuguese: string;
  english: string;
}

export interface WordMeaning {
  word: string;
  definition: string;
  audio: string;
  examples: Example[];
  isSensitive: boolean;
}
