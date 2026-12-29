import { kitTheme } from '../components/library/theme';
export const brand = kitTheme.colours;

export const chapters = [
  {
    id: 'curiosity',
    from: 0,
    to: 5,
    label: 'Curiosity',
    eyebrow: 'IT STARTS WITH A QUESTION',
    title: 'More than\ncoding.',
    note: 'What makes a rover move?',
  },
  {
    id: 'meet',
    from: 5,
    to: 12,
    label: 'Meet Junibot',
    eyebrow: 'FOR CURIOUS MINDS · GRADES 3–5',
    title: 'Play. Build.\nDiscover.',
    note: 'A little curiosity goes a long way.',
  },
  {
    id: 'build',
    from: 12,
    to: 21,
    label: 'Explore the parts',
    eyebrow: 'ONE LITTLE DISCOVERY AT A TIME',
    title: 'Small parts.\nBig discoveries.',
    note: 'Explore the tools. Try an idea.',
  },
  {
    id: 'hint',
    from: 21,
    to: 29,
    label: 'A helpful hint',
    eyebrow: 'ROOM TO TRY. ROOM TO LEARN.',
    title: 'A hint for\nthe next step.',
    note: 'A gentle nudge. Another try.',
  },
  {
    id: 'parents',
    from: 29,
    to: 35,
    label: 'Parents involved',
    eyebrow: 'CURIOSITY, WITH CONNECTION',
    title: 'Curious kids.\nParents involved.',
    note: 'Their next discovery. Your shared moment.',
  },
  {
    id: 'follow',
    from: 35,
    to: 40,
    label: 'Follow Junibot',
    eyebrow: 'THE NEXT DISCOVERY IS WAITING',
    title: 'Small parts.\nBig discoveries.',
    note: 'Follow Junibot.',
  },
] as const;

export type Chapter = (typeof chapters)[number];
export const subtitles = [
  { from: 0, to: 2, text: 'Robotics is more than coding.' },
  { from: 2, to: 5, text: 'It starts with curiosity about how things work.' },
  { from: 5, to: 8, text: 'Meet Junibot: game-based learning' },
  { from: 8, to: 12, text: 'for children in Grades three to five.' },
  { from: 12, to: 15, text: 'Build virtual rovers. Explore gears and screws.' },
  { from: 15, to: 18, text: 'Try screwdrivers and wrenches.' },
  {
    from: 18,
    to: 21,
    text: 'Discover what each part does through playful missions.',
  },
  { from: 21, to: 24, text: 'When a challenge feels tricky,' },
  {
    from: 24,
    to: 27,
    text: 'AI offers guidance that stays focused on the activity.',
  },
  { from: 27, to: 29, text: 'A hint. Another try.' },
  {
    from: 29,
    to: 32,
    text: 'With browser-based learning and parent progress tracking,',
  },
  { from: 32, to: 35, text: 'you can stay involved in their learning.' },
  { from: 35, to: 37.5, text: 'Junibot. Small parts. Big discoveries.' },
  { from: 37.5, to: 40, text: 'Follow along to learn more.' },
];

export const socialCaption =
  'What makes a rover move? What does a gear do? Which tool fits the job? ⚙️\n\nJunibot turns these questions into playful learning missions—helping children explore robotics beyond coding through virtual building, activity-focused AI guidance and parent progress tracking.\n\nSmall parts. Big discoveries. Follow along to meet Junibot.\n\n#Junibot #RoboticsForKids #LearningThroughPlay #STEMLearning';
