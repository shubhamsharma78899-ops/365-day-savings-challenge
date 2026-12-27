import { loadRecentQuoteIndices, saveRecentQuoteIndices } from '../utils/storage';

export const MOTIVATIONAL_QUOTES: string[] = [
  'Slow progress is still progress.',
  'Small savings today, bigger freedom tomorrow.',
  'Consistency beats intensity.',
  'Your future self will thank you.',
  'One step closer to your goal.',
  'You do not need to save big. You need to save consistently.',
  'A little discipline today creates a lot of freedom tomorrow.',
  'Every rupee saved is a quiet vote for peace of mind.',
  'Steady steps outlast sudden sprints.',
  'The best savings plan is the one you can actually keep.',
  'Small habits compound into remarkable outcomes.',
  'Saving on your own terms makes consistency effortless.',
  'Today’s small choice is tomorrow’s safety net.',
  'Progress is built one calm decision at a time.',
  'Gentle persistence always wins the long race.',
  'Flexibility keeps the habit alive when life gets busy.',
  'Even ₹10 moved aside is momentum in motion.',
  'Financial calm starts with a single intentional step.',
  'You are proving to yourself that you can stay the course.',
  'Celebrate the act of showing up, not just the amount.',
  'A tortoise reaches the finish line by never quitting.',
  'Quietly stacking small wins changes everything over a year.',
  'Your pace is the right pace.',
  'Good days fund the big blocks; quiet days keep the streak alive.',
  'Patience is a superpower in personal finance.',
  'What feels small today will look impressive in December.',
  'Money saved is freedom stored for later.',
  'You just made today count.',
  'Keep it simple, keep it steady, keep going.',
  'Trust the math of 365 small decisions.',
  'Every completed block is proof of your commitment.',
  'Peace of mind grows one deposit at a time.',
  'Do not compare your pace—just protect your momentum.',
  'A calm system beats willpower every single time.',
  'Little by little, a little becomes a lot.',
  'You are building a habit that outlives this challenge.',
  'Smart savers adapt to their week instead of giving up.',
  'Another block locked in. Well done.',
  'Discipline feels light when the goal feels achievable.',
  'Slow and steady is undefeated.',
  'Future you just smiled at this decision.',
  'Savings are built in ordinary moments like this one.',
  'Show up for your goals in whatever size you can today.',
  'Momentum loves a simple win.',
  'One more brick in your foundation.',
  'Wealth is often just patience made visible.',
  'You chose progress over perfection today.',
  'Keep your eye on the year, not just the week.',
  'Every block you clear makes the rest of the year lighter.',
  'Calm, intentional, and right on track.',
  'Tiny drops fill the deepest jar.',
  'Your consistency is your greatest asset.',
  'Saving is self-care for your future.',
  'Another step forward—no rush, no stress.',
  '365 blocks, one mindful habit at a time.',
];

/**
 * Picks a quote while avoiding repeating the last 18 shown quotes.
 */
export function pickMotivationalQuote(): string {
  const recent = loadRecentQuoteIndices();
  const windowSize = Math.min(18, MOTIVATIONAL_QUOTES.length - 1);
  const recentSet = new Set(recent.slice(-windowSize));

  const candidates: number[] = [];
  for (let i = 0; i < MOTIVATIONAL_QUOTES.length; i++) {
    if (!recentSet.has(i)) candidates.push(i);
  }

  const pool = candidates.length > 0 ? candidates : [0];
  const chosenIndex = pool[Math.floor(Math.random() * pool.length)];

  const updated = [...recent, chosenIndex].slice(-windowSize);
  saveRecentQuoteIndices(updated);

  return MOTIVATIONAL_QUOTES[chosenIndex];
}
