export interface Word {
  word: string;
  means: string[];
  author: string;
  examples?: Example[];
  description?: string;
  isSensitive?: true;
}

export interface Example {
  withKey: string;
  withoutKey: string;
}
