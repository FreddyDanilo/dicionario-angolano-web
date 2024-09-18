export interface Word {
  word: string;
  means: string[];
  author: string;
  examples?: Example[];
  description?: string;
}

interface Example {
  withKey: string;
  withoutKey: string;
}
