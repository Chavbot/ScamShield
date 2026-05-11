import PlatformCard from '@/components/PlatformCard';

export const metadata = {
  title: 'Platforms - ScamShield',
  description: 'Platform-specific scam guides for social media',
};

const PLATFORM_IDS = ['twitter', 'instagram', 'facebook', 'tiktok', 'threads', 'linkedin'];

export default function PlatformsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white pt-24 pb-16">
      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-secondary pb-16">
        <div className="absolute inset-0">
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Platform-Specific <span className="text-yellow-300">Scam Guides</span>
          </h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Every platform has unique scam tactics. Learn how scammers operate on each network
            and how to protect yourself.
          </p>
        </div>
      </div>

      {/* Platform Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PLATFORM_IDS.map((id) => (
            <PlatformCard key={id} platformId={id} />
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-12 text-center">
        <div className="bg-gradient-to-br from-gray-900 via-dark to-gray-800 rounded-3xl p-8 sm:p-10 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              See Something Suspicious?
            </h2>
            <p className="text-gray-300 mb-6 max-w-lg mx-auto">
              Use our Account Checker to verify any account across all these platforms.
            </p>
            <a
              href="/checker"
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-full font-bold hover:shadow-lg hover:shadow-white/20 transition-all hover:scale-105"
            >
              Check an Account
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
