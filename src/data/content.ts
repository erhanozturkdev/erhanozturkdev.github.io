/**
 * Shared content for all three concepts, so the comparison is about design.
 *
 * Everything except `person.github` is PLACEHOLDER text. It is written to show
 * what belongs in each slot and at what length. Nothing here is a biographical fact.
 */
export const person = {
  first: 'Erhan',
  last: 'Öztürk',
  email: 'hello@example.com', // placeholder address
  github: 'https://github.com/erhanozturkdev',
  githubLabel: 'github.com/erhanozturkdev',
};

export interface Discipline {
  id: string;
  name: string;
  note: string;
  /** -1 = happens in the head, 1 = happens in the hands. Used by Concept C. */
  lean: number;
  /** Cross-references. Used by Concept B's index. */
  see: string[];
  topics: string[];
}

export const disciplines: Discipline[] = [
  { id: 'mathematics', name: 'Mathematics', lean: -0.92, see: ['strategy', 'software'],
    note: 'Problems worth staying with for longer than is comfortable.',
    topics: ['Proof', 'Probability'] },
  { id: 'history', name: 'History', lean: -0.6, see: ['writing', 'strategy'],
    note: 'How other people met the same questions with fewer tools.',
    topics: ['Primary sources', 'Biography'] },
  { id: 'strategy', name: 'Strategy', lean: -0.3, see: ['mathematics', 'training'],
    note: 'Games and contests where a decision has an answer you can check.',
    topics: ['Endgames', 'Post-game review'] },
  { id: 'writing', name: 'Writing', lean: 0.14, see: ['history', 'software'],
    note: 'The quickest way to find out what has not been understood yet.',
    topics: ['Essays', 'Reading notes'] },
  { id: 'software', name: 'Software', lean: 0.55, see: ['mathematics', 'writing'],
    note: 'Turning an idea into something that runs, then living with it.',
    topics: ['Interfaces', 'Tools'] },
  { id: 'training', name: 'Training', lean: 1, see: ['strategy', 'history'],
    note: 'Physical work, where effort and result are hard to argue with.',
    topics: ['Endurance', 'Recovery'] },
];

export interface Project {
  id: string;
  title: string;
  question: string;
  method: string;
  touches: string[];
}

export const projects: Project[] = [
  { id: 'tool', title: 'A tool for one problem',
    question: 'What was missing, and who needed it. Two sentences are enough here.',
    method: 'What was built, what was cut, and what changed once it was in use.',
    touches: ['software', 'writing'] },
  { id: 'experiment', title: 'An experiment, start to finish',
    question: 'The question being tested, stated so that the answer could be no.',
    method: 'How it was run, what the result was, and what did not work.',
    touches: ['mathematics', 'strategy'] },
  { id: 'study', title: 'A long study, in public',
    question: 'A subject followed for months, and the reason it held attention.',
    method: 'Notes, sources and drafts, kept in the order they were made.',
    touches: ['history', 'writing', 'training'] },
];

export interface Milestone { year: string; title: string; note: string }

export const milestones: Milestone[] = [
  { year: '20––', title: 'A start', note: 'The first thing that turned from interest into practice.' },
  { year: '20––', title: 'First finished work', note: 'Something completed and shown to other people.' },
  { year: '20––', title: 'First contest', note: 'A match, exam or competition, and what the result showed.' },
  { year: '20––', title: 'A change of course', note: 'A subject dropped or picked up, and the reason.' },
  { year: '20––', title: 'The longer project', note: 'Work measured in years rather than weeks.' },
  { year: 'Now', title: 'In progress', note: 'What is being studied, built and trained for at the moment.' },
];

export const intro = {
  lead: 'This is where I keep a record of what I study, what I build, and where I test both against other people.',
  body: 'Some of it is finished. Most of it is still being worked on, and the parts that failed stay in. The site grows as the work does, so it will not look the same in a year.',
};

export const byId = (id: string) => disciplines.find((d) => d.id === id)!;
