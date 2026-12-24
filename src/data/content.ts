/**
 * Shared content for all three concepts.
 *
 * Project facts come from the public repositories at github.com/erhanozturkdev
 * (READMEs, dependency files, test suites, commit dates), read on 24 Dec 2026.
 * Anything marked `placeholder: true` is NOT known and must be supplied.
 */
import type { ImageMetadata } from 'astro';
import wazuh from '../assets/projects/wazuhinsight.webp';
import lexi from '../assets/projects/lexitrack.webp';
import vox from '../assets/projects/voxnote.webp';
import mono from '../assets/projects/monoranger.webp';

const gh = 'https://github.com/erhanozturkdev';

export const person = {
  name: 'Erhan Öztürk',
  role: 'Computer engineer',
  summary: 'I build software for security monitoring, language learning, speech recognition and computer vision, and I publish the code.',
  about: [
    'I learn a field by building something in it. That has meant a security dashboard, a speech recorder, a distance-measuring library and a game written straight into video memory.',
    'Where I can, I make software that runs on the user’s own machine, reports what it is unsure about, and comes with the tests and notes needed to check it.',
  ],
  aboutPlaceholder: 'Placeholder: university and degree, location, spoken languages, interests outside software.',
  github: gh,
  githubLabel: 'github.com/erhanozturkdev',
  email: 'hello@example.com', // placeholder
};

export const nav = [
  ['Home', '#home'], ['Projects', '#projects'], ['Expertise', '#expertise'],
  ['About', '#about'], ['Journey', '#journey'], ['Contact', '#contact'],
] as const;

export interface Project {
  id: string; name: string; kind: string; line: string;
  problem: string; build: string[]; stack: string[];
  facts: [string, string][];
  repo: string; demo?: [string, string];
  image: ImageMetadata; alt: string; caption: string;
}

export const projects: Project[] = [
  {
    id: 'wazuhinsight', name: 'WazuhInsight', kind: 'Security dashboard',
    line: 'Watch and configure a Wazuh security server from the browser.',
    problem: 'Testing a Wazuh setup normally means a terminal on the server: editing XML, restarting the service, then reading logs to see what fired.',
    build: [
      'Receives alerts by webhook and shows them as a live, filterable table.',
      'Edits server configuration, detection rules, agents and groups through the Wazuh API.',
      'Falls back to one restricted SSH command for the three things the API cannot reach.',
    ],
    stack: ['Python', 'FastAPI', 'Jinja2', 'lxml', 'Paramiko', 'Docker'],
    facts: [['342', 'automated tests'], ['4.0.0', 'current version']],
    repo: `${gh}/WazuhInsight`, demo: ['Watch the demo video', 'https://youtu.be/xvpC3okcoac'],
    image: wazuh, alt: 'WazuhInsight overview page: alert totals by severity, alert volume over time, top rules and source addresses.',
    caption: 'Running locally with sample alerts',
  },
  {
    id: 'lexitrack', name: 'LexiTrack', kind: 'Desktop application',
    line: 'A vocabulary trainer that knows which words you are about to forget.',
    problem: 'Word lists are easy to collect and easy to forget. A learner needs to know which words to review today, and why those.',
    build: [
      'Schedules each word with the FSRS spaced-repetition algorithm.',
      'Runs the same daily session on the desktop or through a Telegram bot, saved after every step.',
      'Imports PDF and JSON word lists and keeps everything in a local SQLite file.',
    ],
    stack: ['Python', 'PySide6', 'SQLite', 'FSRS', 'PyMuPDF', 'Telegram Bot API'],
    facts: [['815', 'automated tests'], ['125', 'commits']],
    repo: `${gh}/LexiTrack`,
    image: lexi, alt: 'LexiTrack Today page: reviews due, the week ahead, and the words the learner finds hard.',
    caption: 'The Today page, dark theme',
  },
  {
    id: 'voxnote', name: 'VoxNote', kind: 'Speech recognition',
    line: 'Records speech and writes it down without leaving your computer.',
    problem: 'Transcribing speech should not require sending recordings to a cloud service, or sticking to one language per session.',
    build: [
      'Runs Whisper models locally, on an NVIDIA GPU when there is one and on the CPU when there is not.',
      'Filters out silence first, so pauses do not turn into invented text.',
      'Detects the language of every utterance, and recovers the transcript after a crash.',
    ],
    stack: ['Python', 'PySide6', 'faster-whisper', 'CTranslate2', 'Silero VAD'],
    facts: [['6', 'interface languages'], ['5', 'export formats']],
    repo: `${gh}/VoxNote`,
    image: vox, alt: 'VoxNote window after a recording, with a transcript that switches between English and Turkish.',
    caption: 'A session in English and Turkish',
  },
  {
    id: 'monoranger', name: 'MonoRanger', kind: 'Computer vision library',
    line: 'Measures the distance to a balloon in metres, from a single camera.',
    problem: 'One camera cannot tell a small object nearby from a large one far away. Knowing the balloon’s real diameter resolves it.',
    build: [
      'Works from the angle between undistorted camera rays instead of the usual pixel-size formula.',
      'Tracks each target with a Kalman filter that rejects outliers.',
      'Gives every reading an uncertainty, and gives no reading when it cannot be trusted.',
    ],
    stack: ['Python', 'NumPy', 'OpenCV', 'YOLO (optional)', 'MiDaS (optional)'],
    facts: [['1.12%', 'mean error, simulated scenes with perfect detection'], ['173', 'automated tests']],
    repo: `${gh}/monoranger`,
    image: mono, alt: 'Two balloons in the MonoRanger test scene, each labelled with its measured distance and uncertainty.',
    caption: 'Two targets in the simulated test scene',
  },
];

export const more = [
  { id: 'rag', name: 'RAG-Pipeline', kind: 'Document question answering', repo: `${gh}/RAG-Pipeline`,
    line: 'Answers questions from your own PDF, Word and text files. Every stage is written by hand, with no framework in between.',
    stack: ['Python', 'sentence-transformers', 'ChromaDB', 'Gemini API', 'FastAPI', 'Docker'] },
  { id: 'spinwheel', name: 'Assembly_Spinwheel', kind: 'Low-level programming', repo: `${gh}/Assembly_Spinwheel`,
    line: 'A ten-round wheel-of-fortune game in 805 lines of x86 assembly, drawn directly into VGA text memory.',
    stack: ['x86 assembly', 'BIOS interrupts', 'VGA text mode'] },
];

export const expertise = [
  { area: 'Security tooling', what: 'Alert pipelines, detection rules, and remote administration with a small attack surface.', tools: ['Wazuh', 'SSH forced commands', 'Webhooks'], seen: ['WazuhInsight'] },
  { area: 'Speech and language', what: 'Running recognition and retrieval models locally, and keeping their output faithful.', tools: ['Whisper', 'Voice activity detection', 'Embeddings', 'RAG'], seen: ['VoxNote', 'RAG-Pipeline'] },
  { area: 'Computer vision', what: 'Camera geometry, tracking, and measurements that state their own error.', tools: ['OpenCV', 'NumPy', 'Kalman filters', 'YOLO'], seen: ['MonoRanger'] },
  { area: 'Desktop and backend', what: 'Applications people install and use daily, with local storage and safe upgrades.', tools: ['PySide6', 'FastAPI', 'SQLite', 'Docker'], seen: ['LexiTrack', 'VoxNote', 'WazuhInsight'] },
  { area: 'Low-level programming', what: 'Working without a library between the program and the hardware.', tools: ['x86 assembly', 'BIOS', 'VGA memory'], seen: ['Assembly_Spinwheel'] },
];

const all = [...projects, ...more];
export const anchor = (name: string) => `#${all.find((p) => p.name === name)!.id}`;

export const journey: { date: string; title: string; note: string; placeholder?: boolean }[] = [
  { date: 'Year', title: 'Degree and university', note: 'Placeholder: programme, institution, dates.', placeholder: true },
  { date: 'Apr 2026', title: 'Assembly_\u200bSpinwheel', note: 'A complete game in x86 assembly.' },
  { date: 'Aug 2026', title: 'RAG-Pipeline, MonoRanger, WazuhInsight', note: 'Three projects in one month: retrieval, vision and security.' },
  { date: 'Oct 2026', title: 'VoxNote 0.6.0', note: 'Windows installer, as a pre-release.' },
  { date: 'Oct 2026', title: 'LexiTrack 0.4.0', note: 'Study plans, the Telegram bot, and 125 commits since September.' },
  { date: 'Year', title: 'Work, award or certificate', note: 'Placeholder: the achievement and what it was for.', placeholder: true },
];
