export interface Step {
  id: string;
  letter: string;
  name: string;
  headline: string;
  body: string;
  iconKey: string;
  inputType: 'none' | 'chips' | 'text' | 'chips-with-other';
  chipOptions?: string[];
  optional?: boolean;
}

export const METHOD_STEPS: Step[] = [
  {
    id: 'close',
    letter: 'C',
    name: 'Close',
    headline: 'Exit. Lock. Arrive.',
    body: 'Step in. Lock the door. Feel the shift - this is your protected space from the outside world.',
    iconKey: 'keyhole',
    inputType: 'none',
  },
  {
    id: 'home',
    letter: 'H',
    name: 'Home',
    headline: 'Enter. Breathe. Settle.',
    body: 'Feel your feet on the ground. Inhale deeply in your belly, like arriving home. Let tension drop from your shoulders.',
    iconKey: 'wind',
    inputType: 'none',
  },
  {
    id: 'eliminate',
    letter: 'E',
    name: 'Eliminate',
    headline: 'Tense. Release. Clear.',
    body: 'Sit down to let go - physically, mentally, emotionally. Just as the body knows how to release, so does the mind.',
    iconKey: 'arrow-down',
    inputType: 'none',
  },
  {
    id: 'create',
    letter: 'C',
    name: 'Create',
    headline: 'Imagine. Build. Fill.',
    body: 'With space created, what do you invite in? Strength? Peace? Confidence? Fill the gap with intention.',
    iconKey: 'sparkles',
    inputType: 'chips-with-other',
    chipOptions: ['Calm', 'Focus', 'Patience', 'Courage', 'Kindness', 'Energy', 'Clarity'],
  },
  {
    id: 'kindness',
    letter: 'K',
    name: 'Kindness',
    headline: 'See. Connect. Soften.',
    body: 'At the sink, acknowledge yourself. No judgment, just presence. A gentle touch - ground in self-compassion.',
    iconKey: 'heart',
    inputType: 'chips',
    chipOptions: ['I am doing my best', 'I deserve this pause', 'I am enough', 'This moment matters', 'I choose peace'],
    optional: true,
  },
  {
    id: 'insight',
    letter: 'I',
    name: 'Insight',
    headline: 'Listen. Reflect. Shift.',
    body: 'Listen beyond the noise? A whisper of clarity, a gut feeling, an unnoticed truth? Trust it.',
    iconKey: 'lightbulb',
    inputType: 'text',
    optional: true,
  },
  {
    id: 'new',
    letter: 'N',
    name: 'New (Next)',
    headline: 'Commit. Move. Act.',
    body: 'Unlock the door. Step forward - not just out, but into your next moment, with purpose.',
    iconKey: 'arrow-right-circle',
    inputType: 'chips-with-other',
    chipOptions: ['Take a walk', 'Drink water', 'Stretch', 'Start a task', 'Call someone', 'Rest'],
  },
];
