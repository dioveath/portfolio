import games from './games_data';
import works from './work_data';

export interface Work {
  name: string;
  description: string;
  avatar: string;
  cover: string;
  techStack: string[];
  liveLink: string;
  gitLink?: string;
}

export const COLLECTIONS = {
  works: {
    title: 'Works',
    heading: 'Full Stack Development',
    description: 'Selected software projects by Saroj Rai.',
    items: works,
  },
  games: {
    title: 'Games',
    heading: 'Game Development',
    description: 'Games created by Saroj Rai.',
    items: games,
  },
};

export type CollectionName = keyof typeof COLLECTIONS;
