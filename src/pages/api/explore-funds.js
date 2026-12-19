import { fundCategories, mutualFunds } from '@/data/mutualFunds';
import exploreFundData from '@/utils/exploreFundData.cjs';

export const config = { maxDuration: 60 };

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const category = req.query.category || fundCategories[0].id;
  if (typeof category !== 'string' || !fundCategories.some(item => item.id === category)) {
    return res.status(400).json({ error: 'Unknown fund category' });
  }
  try {
    const selectedFunds = mutualFunds.filter(fund => fund.category === category).slice(0, 6);
    const result = await exploreFundData.getExploreFunds(selectedFunds);
    if (!result.funds.length) {
      res.setHeader('Cache-Control', 'no-store');
      return res.status(503).json({ error: 'Fund data is temporarily unavailable. Please try again.' });
    }
    res.setHeader('Cache-Control', result.stale || result.unavailableCount ? 'no-store' : 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).json(result);
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({ error: 'Fund data is temporarily unavailable. Please try again.' });
  }
}
