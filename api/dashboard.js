export default function handler(req, res) {
  // CORS configuration
  res.setHeader('Access-Control-Allow-Credentials', true)
  res.setHeader('Access-Control-Allow-Origin', '*')
  
  if (req.method === 'GET') {
    // Return mock live server data
    const mockData = {
      dropsConsumed: 2450 + Math.floor(Math.random() * 100),
      waterGenerated: 142050 + Math.floor(Math.random() * 500),
      smartSaltProduced: 14.2,
      onlineRegions: ['LatAm', 'US-East'],
      partner: 'IBM Cloud Infrastructure'
    };

    res.status(200).json(mockData);
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}
