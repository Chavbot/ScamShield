export const metadata = {
  title: 'ScamShield - Protect Yourself from Social Media Scammers',
  description:
    'Verify accounts, detect scams, and stay safe across X, Instagram, Facebook, TikTok, and more. Your digital safety companion.',
};

import HeroSection from '@/components/HeroSection';
import AccountChecker from '@/components/AccountChecker';
import PlatformCard from '@/components/PlatformCard';
import ScamDatabase from '@/components/ScamDatabase';
import ReportForm from '@/components/ReportForm';
import LearnSection from '@/components/LearnSection';

const PLATFORM_IDS = ['twitter', 'instagram', 'facebook', 'tiktok', 'threads', 'linkedin'];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <section id="checker">
        <AccountChecker />
      </section>
      <section id="platforms" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Platform-Specific Scam Guides
            </h2>
            <p className="text-gray-600 text-lg">
              Learn about common scams on each platform
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PLATFORM_IDS.map((id) => (
              <PlatformCard key={id} platformId={id} />
            ))}
          </div>
        </div>
      </section>
      <section id="scam-database">
        <ScamDatabase />
      </section>
      <section id="report">
        <ReportForm />
      </section>
      <section id="learn">
        <LearnSection />
      </section>
    </>
  );
}
