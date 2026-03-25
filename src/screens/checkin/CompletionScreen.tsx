import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { fireBalloons } from '../../lib/celebration';
import { getRandomQuote, type WisdomQuote } from '../../content/wisdom-quotes';

export function CompletionScreen() {
  const navigate = useNavigate();
  const [quote] = useState<WisdomQuote>(() => getRandomQuote());

  useEffect(() => {
    fireBalloons();
  }, []);

  return (
    <div className="px-5 py-8 flex flex-col items-center justify-center min-h-[70vh] gap-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="text-center"
      >
        <h1 className="font-heading text-3xl text-harbor-blue mb-2">
          You did it!
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="text-center max-w-sm mx-auto"
      >
        <p className="font-body text-lg text-ink-slate italic">
          &ldquo;{quote.text}&rdquo;
        </p>
        <p className="text-sm text-muted-slate mt-2">
          &mdash; {quote.source}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        className="w-full flex flex-col gap-3 mt-4"
      >
        <button
          onClick={() => navigate('/checkin/reflect')}
          className="w-full py-4 rounded-card bg-harbor-blue text-white font-heading text-lg"
        >
          How am I feeling?
        </button>
        <button
          onClick={() => navigate('/')}
          className="w-full py-3 rounded-card border-2 border-harbor-blue text-harbor-blue font-heading text-base"
        >
          Back to Home
        </button>
        <button
          onClick={() => navigate('/checkin')}
          className="w-full py-2 text-harbor-blue font-body text-sm underline"
        >
          Do another check-in
        </button>
      </motion.div>
    </div>
  );
}
