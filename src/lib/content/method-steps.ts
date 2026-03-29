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
    headline: 'Breathe. Release. Settle.',
    body: 'Take a slow deep breath. Let the tension leave your body as you exhale.',
    iconKey: 'arrow-down',
    inputType: 'none',
  },
  {
    id: 'create',
    letter: 'C',
    name: 'Create',
    headline: 'Invite. Choose. Welcome.',
    body: 'Choose what you want to invite into your next moment. What quality would serve you?',
    iconKey: 'sparkles',
    inputType: 'chips-with-other',
    chipOptions: ['Calm', 'Focus', 'Patience', 'Courage', 'Kindness', 'Energy', 'Clarity'],
  },
  {
    id: 'kindness',
    letter: 'K',
    name: 'Kindness',
    headline: 'Affirm. Soften. Encourage.',
    body: 'Offer yourself a kind word. Choose an affirmation or simply say something gentle.',
    iconKey: 'heart',
    inputType: 'chips',
    chipOptions: ['I am doing my best', 'I deserve this pause', 'I am enough', 'This moment matters', 'I choose peace'],
    optional: true,
  },
  {
    id: 'insight',
    letter: 'I',
    name: 'Insight',
    headline: 'Notice. Learn. Remember.',
    body: 'Is there anything you want to remember from this pause? A thought, a feeling, a realization?',
    iconKey: 'lightbulb',
    inputType: 'text',
    optional: true,
  },
  {
    id: 'new',
    letter: 'N',
    name: 'New',
    headline: 'Begin. Step. Go.',
    body: 'Choose one small action to carry forward. What will you do next with this fresh energy?',
    iconKey: 'arrow-right-circle',
    inputType: 'chips-with-other',
    chipOptions: ['Take a walk', 'Drink water', 'Stretch', 'Start a task', 'Call someone', 'Rest'],
  },
];
