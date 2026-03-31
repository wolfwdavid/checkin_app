export interface PracticeCard {
  title: string;
  body: string;
  iconKey: string;
}

export const WHY_PRACTICE_HELPS: PracticeCard[] = [
  {
    title: 'Small pauses build big change',
    body: 'Research shows that brief, regular moments of self-connection reduce stress and increase emotional resilience over time.',
    iconKey: 'heart-pulse',
  },
  {
    title: 'Habits form through repetition, not perfection',
    body: 'You do not need to do this perfectly. Showing up, even briefly, builds the neural pathways that make calm more accessible.',
    iconKey: 'repeat',
  },
  {
    title: 'Your body keeps the score',
    body: 'Regular check-ins help you notice tension, fatigue, and emotion before they accumulate. A few minutes of awareness changes the rest of your day.',
    iconKey: 'activity',
  },
];

export const WHEN_TO_USE: string[] = [
  'During a bathroom break',
  'Before a meeting',
  'After a difficult conversation',
  'On your commute',
  'Before bed',
  'When you feel overwhelmed',
  'While waiting',
  'After lunch',
  'Celebrating a win',
  'Gratitude break',
  'Self care',
];
