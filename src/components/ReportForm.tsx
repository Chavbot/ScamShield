'use client';

import { useState, useRef, useEffect } from 'react';
import { FaCloudUploadAlt, FaPaperPlane, FaFlag, FaCheckCircle } from 'react-icons/fa';
import { FaShieldHalved, FaArrowRight } from 'react-icons/fa6';
import { parseProfileInput } from '@/utils/urlParser';

const PLATFORM_OPTIONS = [
  { value: '', label: 'Select Platform' },
  { value: 'twitter', label: 'X/Twitter' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'threads', label: 'Threads' },
  { value: 'linkedin', label: 'LinkedIn' },
];

const SCAM_TYPE_OPTIONS = [
  { value: '', label: 'Select Scam Type' },
  { value: 'impersonation', label: 'Impersonation' },
  { value: 'phishing', label: 'Phishing' },
  { value: 'payment_fraud', label: 'Payment Fraud' },
  { value: 'romance', label: 'Romance Scam' },
  { value: 'investment', label: 'Investment Scam' },
  { value: 'fake_shop', label: 'Fake Shop' },
  { value: 'other', label: 'Other' },
];

export default function ReportForm() {
  const [step, setStep] = useState(1);
  const [platform, setPlatform] = useState('');
  const [scamType, setScamType] = useState('');
  const [username, setUsername] = useState('');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [fileName, setFileName] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [detected, setDetected] = useState<{ platform: string | null; username: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-detect dari link
  useEffect(() => {
    if (!username.trim()) {
      setDetected(null);
      return;
    }
    const parsed = parseProfileInput(username);
    if (parsed.username) {
      setDetected({ platform: parsed.platform, username: parsed.username });
      if (parsed.platform) {
        setPlatform(parsed.platform);
      }
    }
  }, [username]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      'Thank you for your report! Our team will review it within 24-48 hours.\n\nYour contribution helps protect the community.'
    );
    setStep(1);
    setPlatform('');
    setScamType('');
    setUsername('');
    setDescription('');
    setEmail('');
    setFileName('');
    setDetected(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) setFileName(file.name);
  };

  const canProceed = () => {
    if (step === 1) return platform && scamType && username;
    if (step === 2) return description;
    return true;
  };

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white via-purple-50/20 to-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-r from-primary/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-12 fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/10 text-red-600 text-sm font-semibold mb-4">
            <FaFlag className="text-xs" />
            Community Reporting
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Report a{' '}
            <span className="gradient-text">Scammer</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Help protect the community – paste a profile link and we&apos;ll detect the platform automatically.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-10 shadow-xl shadow-gray-200/50 border border-gray-100/80 fade-in-up">
          {/* Stepper */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div
                  className={`step-dot ${
                    step >= s
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {step > s ? <FaShieldHalved className="text-xs" /> : s}
                </div>
                <div
                  className={`step-line ${step >= s ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-gray-200'}`}
                />
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Basic Info */}
            {step === 1 && (
              <div className="space-y-5 animate-fade-in">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Platform</label>
                    <select
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-100 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 transition-all"
                    >
                      {PLATFORM_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Scam Type</label>
                    <select
                      value={scamType}
                      onChange={(e) => setScamType(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-100 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 transition-all"
                    >
                      {SCAM_TYPE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Account Username or Profile URL
                  </label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Paste link here... e.g. instagram.com/scammer or @username"
                    className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-100 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 transition-all"
                  />
                  {detected && (
                    <div className="mt-2 flex items-center gap-2 text-sm animate-slide-down">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                        <FaCheckCircle className="text-primary text-xs" />
                        <span className="text-primary font-semibold text-xs">Detected:</span>
                        <span className="text-gray-700 font-medium text-xs">{detected.username}</span>
                        {detected.platform && (
                          <>
                            <span className="text-gray-300">|</span>
                            <span className="text-gray-500 text-xs capitalize">{detected.platform}</span>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Step 2: Details */}
            {step === 2 && (
              <div className="space-y-5 animate-fade-in">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                  <textarea
                    required
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the scam attempt in detail. Include how you were contacted, what was said, and any suspicious behavior..."
                    className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-100 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 transition-all resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Evidence (Screenshots, Messages)</label>
                  <div
                    className={`file-upload-zone ${isDragging ? 'dragover' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <FaCloudUploadAlt className={`text-5xl mx-auto mb-3 transition-colors ${fileName ? 'text-primary' : 'text-gray-300'}`} />
                    <p className="text-gray-600 font-medium">
                      {fileName ? (
                        <span className="text-primary">{fileName}</span>
                      ) : (
                        'Drag & drop files here or click to browse'
                      )}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">PNG, JPG, GIF up to 10MB</p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      className="hidden"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Contact */}
            {step === 3 && (
              <div className="space-y-5 animate-fade-in">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                  <FaShieldHalved className="text-3xl text-green-500 mb-3" />
                  <h3 className="font-bold text-gray-800 mb-2">Almost done!</h3>
                  <p className="text-sm text-gray-600">
                    Optionally provide your email so we can update you on the status of your report.
                    Your email will be kept confidential.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Your Email (Optional)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border-2 border-gray-100 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none text-gray-800 transition-all"
                  />
                  <p className="text-xs text-gray-400 mt-1.5">
                    We&apos;ll notify you if action is taken on your report.
                  </p>
                </div>

                {/* Review Summary */}
                <div className="bg-gray-50 rounded-2xl p-5 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Account</span>
                    <span className="font-semibold text-gray-800">{detected?.username || username || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Platform</span>
                    <span className="font-semibold text-gray-800">{platform ? PLATFORM_OPTIONS.find(p => p.value === platform)?.label : '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Scam Type</span>
                    <span className="font-semibold text-gray-800">{scamType ? SCAM_TYPE_OPTIONS.find(s => s.value === scamType)?.label : '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Evidence</span>
                    <span className="font-semibold text-gray-800">{fileName ? 'Attached' : 'None'}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-3 pt-2">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3.5 rounded-2xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition"
                >
                  Back
                </button>
              )}
              <button
                type={step === 3 ? 'submit' : 'button'}
                onClick={() => step < 3 && setStep(step + 1)}
                disabled={!canProceed()}
                className={`flex-1 flex items-center justify-center gap-2 font-bold py-3.5 rounded-2xl transition-all duration-300 ${
                  step === 3
                    ? 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-lg hover:shadow-red-200/50'
                    : 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                {step === 3 ? (
                  <>
                    <FaPaperPlane />
                    Submit Report
                  </>
                ) : (
                  <>
                    Continue
                    <FaArrowRight className="text-xs" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
