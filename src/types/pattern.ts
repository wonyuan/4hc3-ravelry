export type Craft = 'crochet' | 'knitting';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type YarnWeight = 'Lace' | 'Fingering' | 'Sport' | 'DK' | 'Worsted' | 'Aran' | 'Bulky';

export interface Designer {
  name: string;
  username: string;
}

export interface Term {
  term: string;
  meaning: string;
  howTo: string;
}

export interface Step {
  id: string;
  label: string;
  text: string;
}

export interface Section {
  id: string;
  title: string;
  steps: Step[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
}

export interface Pattern {
  id: string;
  title: string;
  designer: Designer;
  category: string;
  craft: Craft;
  image: string;
  description: string;
  difficulty: Difficulty;
  price: number;
  rating: number;
  ratingCount: number;
  projectCount: number;
  timeEstimate: string;
  sizes: string[];
  finishedSize: string;
  yarnWeight: YarnWeight;
  yarn: string;
  yardage: string;
  tools: string;
  gauge: string;
  notions: string[];
  techniques: string[];
  terms: Term[];
  sections: Section[];
  reviews: Review[];
}
