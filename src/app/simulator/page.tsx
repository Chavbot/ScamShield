'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FaGamepad, FaCheck, FaTimes, FaTrophy, FaRedo, FaShareAlt } from 'react-icons/fa';

interface Scenario {
  id: number;
  platform: string;
  message: string;
  isScam: boolean;
  explanation: string;
  tip: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 1,
    platform: 'Instagram DM',
    message: '"Hi! I noticed your profile and think you have a great look! I\'m a brand manager for a luxury fashion company. We\'d love to collaborate with you. Just send us $50 for the registration fee and we\'ll send you free products worth $500!"',
    isScam: true,
    explanation: 'Legitimate brand collaborations NEVER ask for payment upfront. Real influencers get paid, they don\'t pay.',
    tip: 'Real brand deals pay YOU. Any fee = scam.',
  },
  {
    id: 2,
    platform: 'Facebook Marketplace',
    message: '"I\'m interested in your item. I\'ll send a courier to pick it up. I\'ve already paid via PayPal, check your email for the confirmation. The courier needs a $100 insurance fee first though."',
    isScam: true,
    explanation: 'The overpayment or advance fee scam. The PayPal email is fake, and any money you send is gone forever.',
    tip: 'Check your PayPal account directly, not your email. Never pay to receive payment.',
  },
  {
    id: 3,
    platform: 'Twitter DM',
    message: '"Hey! I saw your tweet about crypto. There\'s a once-in-a-lifetime opportunity! Elon Musk is giving away 10,000 ETH. Send 1 ETH to this address and get 10 back! Limited time only!"',
    isScam: true,
    explanation: 'The classic giveaway scam. No celebrity gives away crypto. The account is likely impersonating a famous person.',
    tip: 'If it sounds too good to be true, it is. No one gives away free crypto.',
  },
  {
    id: 4,
    platform: 'LinkedIn Message',
    message: '"Hi, I came across your profile and was impressed by your experience. We have a remote position that pays $5,000/week. No experience needed. Just click this link to apply."',
    isScam: true,
    explanation: 'Fake job offers with unrealistic pay and URL shorteners are classic recruitment scams. Legitimate recruiters use company domains.',
    tip: 'Real jobs pay market rates and use company email domains. Verify the company website.',
  },
  {
    id: 5,
    platform: 'WhatsApp Message',
    message: '"Hello Mom, I lost my phone. This is my new number. I need $2,000 urgently for an emergency. Can you send it via this link? I\'ll explain later."',
    isScam: true,
    explanation: 'Family impersonation scam. Scammers use emotional manipulation to bypass critical thinking. Always verify through a known phone number.',
    tip: 'Call the person on their known number to verify. Scammers exploit urgency and emotion.',
  },
  {
    id: 6,
    platform: 'TikTok Comments',
    message: '"OMG this video is amazing! You won our $10,000 giveaway! DM CLAIM to our Instagram @prize_winner to get your prize!"',
    isScam: true,
    explanation: 'Fake giveaway comments that redirect to phishing accounts. The prize requires you to pay a processing fee or give personal info.',
    tip: 'Legitimate giveaways do not ask you to DM random accounts. Check the official source.',
  },
  {
    id: 7,
    platform: 'Text Message (SMS)',
    message: '"Your package is on hold. Update your delivery preferences: https://tinyurl.com/fedex-update"',
    isScam: true,
    explanation: 'Smishing (SMS phishing). Fake delivery notification designed to steal your credit card info.',
    tip: 'Go directly to the official website. Do not click links in unsolicited texts.',
  },
  {
    id: 8,
    platform: 'Facebook Friend Request',
    message: '"Hi! We have 50 mutual friends! I\'m a crypto investor and I want to help others succeed. Join my private group for exclusive tips that made me a millionaire!" (Profile has 2 photos, joined 3 days ago)',
    isScam: true,
    explanation: 'New accounts with fake mutual friend counts and crypto promises are red flags. The group will push pump-and-dump schemes.',
    tip: 'Check account age. New account + crypto promises = scam 99% of the time.',
  },
];

export default function SimulatorPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [lastAnswer, setLastAnswer] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const current = SCENARIOS[currentIndex];

  const handleAnswer = (answer: boolean) => {
    const correct = answer === current.isScam;
    setLastAnswer(correct);
    setShowExplanation(true);

    if (correct) {
      setScore(s => s + 1);
      setStreak(s => {
        const newStreak = s + 1;
        setBestStreak(b => Math.max(b, newStreak));
        return newStreak;
      });
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (currentIndex >= SCENARIOS.length - 1) {
      setGameOver(true);
    } else {
      setCurrentIndex(i => i + 1);
      setLastAnswer(null);
      setShowExplanation(false);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setGameOver(false);
    setLastAnswer(null);
    setShowExplanation(false);
  };

  const handleShare = () => {
    const text = `I scored ${score}/${SCENARIOS.length} on ScamShield's Scam Simulator! Can you spot the scam?`;
    if (navigator.share) {
      navigator.share({ title: 'ScamShield Simulator', text });
    } else {
      navigator.clipboard.writeText(text);
      alert('Score copied to clipboard! Share it with friends!');
    }
  };

  if (gameOver) {
    const percentage = Math.round((score / SCENARIOS.length) * 100);
    const grade = percentage >= 90 ? 'S' : percentage >= 75 ? 'A' : percentage >= 60 ? 'B' : percentage >= 40 ? 'C' : 'D';

    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-12">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <FaTrophy className={`text-7xl mx-auto mb-4 ${percentage >= 75 ? 'text-yellow-500' : 'text-gray-400'}`} />
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Game Over!</h1>
          <div className="text-6xl font-bold text-primary mb-2">{grade}</div>
          <p className="text-xl text-gray-600 mb-8">{score} / {SCENARIOS.length} correct ({percentage}%)</p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="text-2xl font-bold text-success">{score}</div>
              <div className="text-sm text-gray-600">Correct</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="text-2xl font-bold text-danger">{SCENARIOS.length - score}</div>
              <div className="text-sm text-gray-600">Missed</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="text-2xl font-bold text-primary">{bestStreak}</div>
              <div className="text-sm text-gray-600">Best Streak</div>
            </div>
          </div>

          <div className="flex space-x-4 justify-center">
            <button onClick={handleRestart}
              className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-blue-600 transition flex items-center">
              <FaRedo className="mr-2" /> Play Again
            </button>
            <button onClick={handleShare}
              className="bg-gray-200 text-gray-800 px-8 py-3 rounded-full font-bold hover:bg-gray-300 transition flex items-center">
              <FaShareAlt className="mr-2" /> Share Score
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-8">
          <Image src="/logo.png" alt="ScamShield" width={56} height={56} className="mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-800">Scam Simulator</h1>
          <p className="text-gray-600">Can you spot the scam? Test your scam detection skills!</p>
        </div>

        {/* Stats Bar */}
        <div className="flex justify-between items-center mb-6 bg-white rounded-xl px-6 py-3 shadow">
          <span className="text-sm text-gray-600">Question {currentIndex + 1}/{SCENARIOS.length}</span>
          <span className="text-sm font-bold text-success">Score: {score}</span>
          <span className="text-sm font-bold text-primary">Streak: {streak}</span>
        </div>

        {/* Progress Bar */}
        <div className="bg-gray-200 rounded-full h-2 mb-6">
          <div className="bg-primary rounded-full h-2 transition-all"
            style={{ width: `${((currentIndex + 1) / SCENARIOS.length) * 100}%` }} />
        </div>

        {/* Scenario Card */}
        <div className="bg-white rounded-3xl p-8 shadow-xl mb-6">
          <div className="flex items-center mb-4">
            <Image src="/logo.png" alt="" width={24} height={24} className="mr-2" />
            <span className="text-sm font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{current.platform}</span>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 mb-6 border-2 border-gray-200">
            <p className="text-gray-800 text-lg leading-relaxed italic">&ldquo;{current.message}&rdquo;</p>
          </div>

          {!showExplanation ? (
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => handleAnswer(true)}
                className="flex items-center justify-center space-x-2 bg-danger text-white font-bold py-4 rounded-xl hover:bg-red-600 transition text-lg">
                <FaTimes /> <span>Scam!</span>
              </button>
              <button onClick={() => handleAnswer(false)}
                className="flex items-center justify-center space-x-2 bg-success text-white font-bold py-4 rounded-xl hover:bg-green-600 transition text-lg">
                <FaCheck /> <span>Legitimate</span>
              </button>
            </div>
          ) : (
            <div>
              <div className={`rounded-xl p-6 mb-4 ${lastAnswer ? 'bg-green-50 border-l-4 border-success' : 'bg-red-50 border-l-4 border-danger'}`}>
                <div className="flex items-center mb-2">
                  {lastAnswer ? <FaCheck className="text-success mr-2" /> : <FaTimes className="text-danger mr-2" />}
                  <span className={`font-bold text-lg ${lastAnswer ? 'text-success' : 'text-danger'}`}>
                    {lastAnswer ? 'Correct!' : 'Not quite!'}
                  </span>
                </div>
                <p className="text-gray-700">{current.explanation}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 mb-4">
                <span className="font-bold text-blue-800">Pro Tip: </span>
                <span className="text-blue-700">{current.tip}</span>
              </div>
              <button onClick={handleNext}
                className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition">
                {currentIndex >= SCENARIOS.length - 1 ? 'See Results' : 'Next Scenario'}
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-4 shadow text-center">
          <p className="text-sm text-gray-500">All scenarios are based on real scam reports. Use the Account Checker tool to verify suspicious accounts!</p>
        </div>
      </div>
    </div>
  );
}
