export interface Word {
  word: string;
  means: string[];
  author: string;
  audio?: string;
  examples?: Example[];
  description?: string;
  isSensitive?: boolean;
  syllables?: string;
  "part-of-speech"?: string;
  "english-meanings": string[];
}

export interface Example {
  withKey: string;
  withoutKey: string;
  translation: string;
}

export interface Mean {
  word: string;
  mean: string;
  audio?: string;
  examples?: Example[];
  isSensitive?: boolean;
}
