export interface Word {
  word: string;
  means: string[];
  author: string;
  examples?: Example[];
  description?: string;
}

export interface Example {
  withKey: string;
  withoutKey: string;
}
