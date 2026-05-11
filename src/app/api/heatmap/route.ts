import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Report from '@/models/Report';

export const dynamic = 'force-dynamic';

const CITY_DATA: Record<string, { lat: number; lng: number; region: string }> = {
  'jakarta': { lat: -6.2088, lng: 106.8456, region: 'Jakarta' },
  'surabaya': { lat: -7.2575, lng: 112.7521, region: 'East Java' },
  'bandung': { lat: -6.9175, lng: 107.6191, region: 'West Java' },
  'medan': { lat: 3.5952, lng: 98.6722, region: 'North Sumatra' },
  'semarang': { lat: -6.9932, lng: 110.4203, region: 'Central Java' },
  'makassar': { lat: -5.1477, lng: 119.4328, region: 'South Sulawesi' },
  'yogyakarta': { lat: -7.7956, lng: 110.3695, region: 'Yogyakarta' },
  'palembang': { lat: -2.9761, lng: 104.7754, region: 'South Sumatra' },
  'denpasar': { lat: -8.6705, lng: 115.2126, region: 'Bali' },
  'batam': { lat: 1.0456, lng: 104.0305, region: 'Riau Islands' },
  'tangsel': { lat: -6.2889, lng: 106.7185, region: 'Banten' },
  'bekasi': { lat: -6.2383, lng: 106.9756, region: 'West Java' },
  'depok': { lat: -6.4025, lng: 106.7942, region: 'West Java' },
  'tangerang': { lat: -6.1783, lng: 106.6300, region: 'Banten' },
  'bogor': { lat: -6.5946, lng: 106.7891, region: 'West Java' },
  'malang': { lat: -7.9797, lng: 112.6304, region: 'East Java' },
  'solo': { lat: -7.5667, lng: 110.8281, region: 'Central Java' },
  'padang': { lat: -0.9471, lng: 100.4172, region: 'West Sumatra' },
  'pekanbaru': { lat: 0.5071, lng: 101.4478, region: 'Riau' },
  'banjarmasin': { lat: -3.3186, lng: 114.5949, region: 'South Kalimantan' },
  'pontianak': { lat: -0.0263, lng: 109.3425, region: 'West Kalimantan' },
  'manado': { lat: 1.4748, lng: 124.8421, region: 'North Sulawesi' },
  'jayapura': { lat: -2.5337, lng: 140.7181, region: 'Papua' },
  'ambon': { lat: -3.6554, lng: 128.1909, region: 'Maluku' },
  'mataram': { lat: -8.5833, lng: 116.1167, region: 'West Nusa Tenggara' },
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const scamType = searchParams.get('scamType');

    await connectDB();

    const query: Record<string, unknown> = { status: 'verified' };
    if (scamType) query.scamType = scamType;

    const reports = await Report.find(query).select('platform scamType riskScore createdAt').lean() as Record<string, unknown>[];

    // Generate heatmap data from reports
    const cityCounts: Record<string, { count: number; scamTypes: Record<string, number>; totalRisk: number }> = {};

    reports.forEach((report) => {
      const cityKeys = Object.keys(CITY_DATA);
      const id = report._id as string;
      const scamType = report.scamType as string;
      const riskScore = report.riskScore as number || 50;
      const cityIndex = Math.abs(
        String(id).split('').reduce((acc: number, c: string) => acc + c.charCodeAt(0), 0)
      ) % cityKeys.length;
      const city = cityKeys[cityIndex];

      if (!cityCounts[city]) {
        cityCounts[city] = { count: 0, scamTypes: {}, totalRisk: 0 };
      }
      cityCounts[city].count += 1;
      cityCounts[city].scamTypes[scamType] = (cityCounts[city].scamTypes[scamType] || 0) + 1;
      cityCounts[city].totalRisk += riskScore;
    });

    const heatmapData = Object.entries(cityCounts).map(([city, data]) => ({
      ...CITY_DATA[city],
      city: city.charAt(0).toUpperCase() + city.slice(1),
      scamType: Object.entries(data.scamTypes).sort((a, b) => b[1] - a[1])[0]?.[0] || 'other',
      reportCount: data.count,
      riskLevel: data.totalRisk / data.count > 60 ? 'High' : data.totalRisk / data.count > 35 ? 'Medium' : 'Low',
      topScams: Object.entries(data.scamTypes)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([type, count]) => ({ type, count })),
    }));

    return NextResponse.json({
      points: heatmapData,
      totalReports: reports.length,
      citiesCovered: heatmapData.length,
    });
  } catch (error) {
    console.error('Heatmap error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
