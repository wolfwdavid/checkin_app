export interface WisdomQuote {
  text: string;
  source: string;
}

export const WISDOM_QUOTES: WisdomQuote[] = [
  {
    text: "You don't need to fix yourself. You just need to check in with yourself.",
    source: 'The C.H.E.C.K.-I.N. Method',
  },
  {
    text: 'Small moments of awareness, repeated daily, become the architecture of lasting change.',
    source: 'Why It Works',
  },
  {
    text: "The power isn't in perfection -- it's in the pause.",
    source: 'The Science of Happiness',
  },
  {
    text: 'You already have everything you need. This practice simply helps you remember.',
    source: 'Why Most Self-Improvement Fails',
  },
  {
    text: 'A two-minute reset can redirect your entire day.',
    source: 'The C.H.E.C.K.-I.N. Method',
  },
  {
    text: 'Closing out the noise is the first act of self-respect.',
    source: 'Close: Exit. Lock. Arrive.',
  },
  {
    text: 'Honoring your feelings without judgment is the bravest thing you can do.',
    source: 'Honor: Acknowledge. Accept. Allow.',
  },
  {
    text: 'One deep breath can be the bridge between chaos and calm.',
    source: 'Exhale: Breathe. Release. Settle.',
  },
  {
    text: 'You get to choose what you invite into your next moment.',
    source: 'Create: Invite. Choose. Welcome.',
  },
  {
    text: 'Kindness toward yourself is not indulgence -- it is fuel.',
    source: 'Kindness: Affirm. Soften. Encourage.',
  },
  {
    text: 'The insights that matter most come in the quiet spaces between doing.',
    source: 'Insight: Notice. Learn. Remember.',
  },
  {
    text: 'Every ending is a doorway. Step through it on purpose.',
    source: 'New: Begin. Step. Go.',
  },
  {
    text: 'Consistency matters more than intensity. Show up gently, again and again.',
    source: 'Sustaining Change',
  },
  {
    text: 'The habit is not the goal. The connection with yourself is the goal.',
    source: 'Why It Works',
  },
  {
    text: 'Resilience is not about being tough. It is about being willing to begin again.',
    source: 'Sustaining Change',
  },
  {
    text: 'Your bathroom break can become the most powerful two minutes of your day.',
    source: 'The C.H.E.C.K.-I.N. Method',
  },
  {
    text: 'Self-improvement fails when it asks you to become someone else. This asks you to return to yourself.',
    source: 'Why Most Self-Improvement Fails',
  },
  {
    text: 'Contentment is not the absence of problems. It is the presence of self-connection.',
    source: 'The Science of Happiness',
  },
  {
    text: 'Pass it forward: when you are well, the people around you feel it too.',
    source: 'Pass It Forward',
  },
  {
    text: 'The daily reset is not about escaping your life. It is about arriving in it.',
    source: 'The C.H.E.C.K.-I.N. Method',
  },
];

export function getRandomQuote(): WisdomQuote {
  return WISDOM_QUOTES[Math.floor(Math.random() * WISDOM_QUOTES.length)];
}
