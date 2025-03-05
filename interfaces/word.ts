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
}

export interface Example {
  withKey: string;
  withoutKey: string;
}

export interface Mean {
  word: string;
  mean: string;
  audio?: string;
  examples?: Example[];
  isSensitive?: boolean;
}
