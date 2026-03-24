import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Shield, Heart } from 'lucide-react';
import { useOnboardingStore } from '../../stores/onboarding-store';
import { OnboardingNav } from '../../components/onboarding/OnboardingNav';
import { useNavigate } from 'react-router';

const CARDS = [
  {
    icon: Sparkles,
    title: 'A simple daily reset',
    body: 'Seven steps you can do anywhere — at your desk, in the bathroom, on a walk. Takes just a few minutes.',
  },
  {
    icon: Shield,
    title: 'Completely private',
    body: 'Everything stays on your device. No accounts, no tracking, no data collection. Your practice is yours alone.',
  },
  {
    icon: Heart,
    title: 'No guilt, no streaks',
    body: 'Build the habit at your own pace. Missed a day? That is perfectly fine. This is about contentment, not perfection.',
  },
];

export function ValuePropCards() {
  const [cardIndex, setCardIndex] = useState(0);
  const [cardDirection, setCardDirection] = useState(1);
  const store = useOnboardingStore();
  const navigate = useNavigate();

  const goToNextCard = () => {
    if (cardIndex < CARDS.length - 1) {
      setCardDirection(1);
      setCardIndex(cardIndex + 1);
    } else {
      store.next();
    }
  };

  const goToPrevCard = () => {
    if (cardIndex > 0) {
      setCardDirection(-1);
      setCardIndex(cardIndex - 1);
    } else {
      store.back();
    }
  };

  const handleSkip = async () => {
    await store.skipOnboarding();
    navigate('/');
  };

  const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x < -50 && cardIndex < CARDS.length - 1) {
      setCardDirection(1);
      setCardIndex(cardIndex + 1);
    } else if (info.offset.x > 50 && cardIndex > 0) {
      setCardDirection(-1);
      setCardIndex(cardIndex - 1);
    }
  };

  const card = CARDS[cardIndex];
  const Icon = card.icon;

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 items-center justify-center">
        <AnimatePresence mode="wait" custom={cardDirection}>
          <motion.div
            key={cardIndex}
            custom={cardDirection}
            initial={{ opacity: 0, x: cardDirection > 0 ? 100 : -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: cardDirection > 0 ? -100 : 100 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className="mx-6 rounded-card bg-white p-8 shadow-card"
          >
            <div className="flex flex-col items-center">
              <Icon size={48} className="text-harbor-blue" />
              <h2 className="font-display text-2xl text-harbor-blue mt-4 text-center">
                {card.title}
              </h2>
              <p className="font-body text-muted-slate mt-3 text-center leading-relaxed">
                {card.body}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-2 py-4">
        {CARDS.map((_, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full transition-colors duration-300 ${
              i === cardIndex ? 'bg-harbor-blue' : 'bg-mist-sage'
            }`}
          />
        ))}
      </div>

      <OnboardingNav
        onNext={goToNextCard}
        onBack={goToPrevCard}
        onSkip={handleSkip}
        showBack={true}
      />
    </div>
  );
}
