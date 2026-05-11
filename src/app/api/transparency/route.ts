import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Report from '@/models/Report';
import Appeal from '@/models/Appeal';
import User from '@/models/User';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();

    // Aggregate report statistics
    const totalReports = await Report.countDocuments();
    const thisMonth = new Date();
    thisMonth.setDate(1);
    thisMonth.setHours(0, 0, 0, 0);

    const reportsThisMonth = await Report.countDocuments({ createdAt: { $gte: thisMonth } });
    const verifiedReports = await Report.countDocuments({ status: 'verified' });
    const spamReports = await Report.countDocuments({ status: 'spam' });
    const appealsSubmitted = await Appeal.countDocuments();
    const appealsApproved = await Appeal.countDocuments({ status: 'approved' });
    const moderatorCount = await User.countDocuments({ isModerator: true });

    // Platform breakdown
    const platformBreakdown = await Report.aggregate([
      { $group: { _id: '$platform', count: { $sum: 1 } } },
      { $project: { platform: '$_id', count: 1, _id: 0 } },
    ]);

    // Monthly reports (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    const monthlyReportsRaw = await Report.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    const monthlyReports = monthlyReportsRaw.map(r => ({
      month: `${r._id.year}-${String(r._id.month).padStart(2, '0')}`,
      count: r.count,
    }));

    // Risk distribution
    const riskDistribution = await Report.aggregate([
      {
        $group: {
          _id: {
            $switch: {
              branches: [
                { case: { $lte: ['$riskScore', 25] }, then: 'low' },
                { case: { $lte: ['$riskScore', 50] }, then: 'medium' },
                { case: { $lte: ['$riskScore', 75] }, then: 'high' },
              ],
              default: 'critical',
            },
          },
          count: { $sum: 1 },
        },
      },
    ]);

    const riskDist: Record<string, number> = {};
    riskDistribution.forEach(r => { riskDist[r._id] = r.count; });

    // Accuracy rate (verified / total non-pending, non-spam)
    const resolvedReports = await Report.countDocuments({
      status: { $in: ['verified', 'resolved'] },
    });
    const accuracyRate = totalReports > 0
      ? `${((resolvedReports / (totalReports - spamReports)) * 100).toFixed(1)}%`
      : '0%';

    // Average response time (mock - in production, calculate from actual timestamps)
    const averageResponseTime = '< 24 hours';

    return NextResponse.json({
      totalReports,
      reportsThisMonth,
      verifiedReports,
      spamReports,
      appealsSubmitted,
      appealsApproved,
      averageResponseTime,
      moderatorCount,
      accuracyRate,
      platformBreakdown: platformBreakdown.reduce((acc: Record<string, number>, p) => {
        acc[p.platform] = p.count;
        return acc;
      }, {}),
      monthlyReports,
      riskDistribution: riskDist,
    });
  } catch (error) {
    console.error('Transparency error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
