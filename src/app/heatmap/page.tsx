'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaMapMarkerAlt, FaSpinner, FaExclamationTriangle, FaFilter } from 'react-icons/fa';

const DEMO_POINTS = [
  { lat: -6.2088, lng: 106.8456, city: 'Jakarta', region: 'Jakarta', scamType: 'phishing', reportCount: 285, riskLevel: 'High', topScams: [{ type: 'phishing', count: 98 }, { type: 'investment', count: 76 }, { type: 'payment_fraud', count: 55 }] },
  { lat: -7.2575, lng: 112.7521, city: 'Surabaya', region: 'East Java', scamType: 'investment', reportCount: 156, riskLevel: 'High', topScams: [{ type: 'investment', count: 52 }, { type: 'payment_fraud', count: 42 }, { type: 'phishing', count: 31 }] },
  { lat: -6.9147, lng: 107.6098, city: 'Bandung', region: 'West Java', scamType: 'romance', reportCount: 134, riskLevel: 'Medium', topScams: [{ type: 'romance', count: 45 }, { type: 'phishing', count: 38 }, { type: 'fake_shop', count: 25 }] },
  { lat: 3.5952, lng: 98.6722, city: 'Medan', region: 'North Sumatra', scamType: 'payment_fraud', reportCount: 98, riskLevel: 'Medium', topScams: [{ type: 'payment_fraud', count: 34 }, { type: 'investment', count: 28 }, { type: 'phishing', count: 20 }] },
  { lat: -6.1214, lng: 106.1503, city: 'Tangerang', region: 'Banten', scamType: 'fake_shop', reportCount: 87, riskLevel: 'Medium', topScams: [{ type: 'fake_shop', count: 32 }, { type: 'phishing', count: 26 }, { type: 'payment_fraud', count: 17 }] },
  { lat: -0.9471, lng: 100.4172, city: 'Padang', region: 'West Sumatra', scamType: 'investment', reportCount: 45, riskLevel: 'Low', topScams: [{ type: 'investment', count: 18 }, { type: 'phishing', count: 14 }, { type: 'romance', count: 8 }] },
];

interface HeatmapPoint {
  lat: number; lng: number; city: string; region: string;
  scamType: string; reportCount: number; riskLevel: string;
  topScams: Array<{ type: string; count: number }>;
}

export default function HeatmapPage() {
  const [points, setPoints] = useState<HeatmapPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedCity, setSelectedCity] = useState<HeatmapPoint | null>(null);

  useEffect(() => {
    const url = filter !== 'all' ? `/api/heatmap?scamType=${filter}` : '/api/heatmap';
    fetch(url)
      .then(r => r.json())
      .then(data => { setPoints(data.points || DEMO_POINTS); setLoading(false); })
      .catch(() => { setPoints(DEMO_POINTS); setLoading(false); });
  }, [filter]);

  const getRiskBg = (level: string) => {
    switch (level) {
      case 'High': return 'bg-gradient-to-br from-red-500 to-red-600';
      case 'Medium': return 'bg-gradient-to-br from-amber-500 to-orange-500';
      case 'Low': return 'bg-gradient-to-br from-emerald-500 to-green-500';
      default: return 'bg-gradient-to-br from-gray-400 to-gray-500';
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-red-600';
      case 'Medium': return 'text-amber-600';
      case 'Low': return 'text-emerald-600';
      default: return 'text-gray-600';
    }
  };

  const filtered = filter === 'all' ? points : points.filter(p => p.scamType === filter);

  const formatScamType = (type: string) => type.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-dark to-gray-800 rounded-3xl p-8 sm:p-10 mb-8">
          <div className="absolute inset-0">
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
          </div>
          <div className="relative text-center">
            <Image src="/logo.png" alt="ScamShield" width={56} height={56} className="mx-auto mb-4 brightness-0 invert" />
            <h1 className="text-4xl font-extrabold text-white mb-2">Regional Scam Heatmap</h1>
            <p className="text-gray-300">Visualize scam activity across regions</p>
          </div>
        </div>

        {/* Filter */}
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-4 border border-gray-100/80 shadow-lg mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FaFilter className="text-gray-400 text-sm" />
            <span className="text-gray-700 font-semibold text-sm">Filter by Type:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['all', 'phishing', 'investment', 'romance', 'payment_fraud', 'fake_shop'].map(type => (
              <button key={type} onClick={() => { setFilter(type); setSelectedCity(null); }}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  filter === type ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}>
                {type === 'all' ? 'All Types' : formatScamType(type)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <FaSpinner className="animate-spin text-3xl text-primary" />
              <p className="text-gray-500 text-sm">Loading heatmap data...</p>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Map Grid */}
            <div className="lg:col-span-2">
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-100/80 shadow-lg">
                <div className="flex items-center gap-2 mb-6">
                  <Image src="/logo.png" alt="" width={24} height={24} />
                  <h2 className="text-xl font-bold text-gray-900">Scam Distribution</h2>
                </div>

                {filtered.length === 0 ? (
                  <div className="text-center py-12">
                    <FaMapMarkerAlt className="text-5xl text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No data for this scam type</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {filtered.map((point) => (
                      <button key={point.city}
                        onClick={() => setSelectedCity(point)}
                        className={`relative p-4 rounded-2xl text-white ${getRiskBg(point.riskLevel)} hover:scale-[1.03] transition-all cursor-pointer text-left shadow-md`}>
                        <div className="font-bold">{point.city}</div>
                        <div className="text-xs opacity-80 mt-0.5">{point.reportCount} reports</div>
                        {point.riskLevel === 'High' && (
                          <FaExclamationTriangle className="absolute top-2 right-2 text-xs opacity-60" />
                        )}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex items-center justify-center gap-6 text-sm">
                  {[
                    { color: 'bg-red-500', label: 'High' },
                    { color: 'bg-amber-500', label: 'Medium' },
                    { color: 'bg-emerald-500', label: 'Low' },
                  ].map((item, i) => (
                    <span key={i} className="flex items-center gap-1.5 text-gray-500">
                      <span className={`w-3 h-3 rounded-full ${item.color}`} />
                      {item.label}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-3 text-center">Click a city for details</p>
              </div>
            </div>

            {/* City Details */}
            <div>
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-gray-100/80 shadow-lg sticky top-24">
                <h3 className="font-bold text-lg text-gray-900 mb-4">
                  {selectedCity ? `${selectedCity.city} Details` : 'Select a City'}
                </h3>

                {selectedCity ? (
                  <div className="space-y-4">
                    {[
                      { label: 'Risk Level', value: selectedCity.riskLevel, color: getRiskColor(selectedCity.riskLevel) },
                      { label: 'Region', value: selectedCity.region, color: 'text-gray-800' },
                      { label: 'Total Reports', value: selectedCity.reportCount, color: 'text-gray-800' },
                      { label: 'Top Scam', value: formatScamType(selectedCity.scamType), color: 'text-gray-800' },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-gray-500 text-sm">{item.label}</span>
                        <span className={`font-bold text-sm ${item.color}`}>{item.value}</span>
                      </div>
                    ))}

                    <div className="border-t pt-4">
                      <h4 className="font-semibold text-gray-700 mb-3 text-sm">Top Scam Types</h4>
                      {selectedCity.topScams?.map((s, i) => (
                        <div key={i} className="flex justify-between text-sm py-1.5">
                          <span className="text-gray-500">{formatScamType(s.type)}</span>
                          <span className="font-bold text-gray-800">{s.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-10 text-gray-400">
                    <FaMapMarkerAlt className="text-4xl mx-auto mb-3" />
                    <p className="text-sm">Click on a city to see detailed scam statistics</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
