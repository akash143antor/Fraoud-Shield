export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { phone_number } = req.body;
  if (!phone_number) return res.status(400).json({ status: false, message: 'phone_number required' });

  try {
    const API_KEY = process.env.FRAUDBD_API_KEY || '1302e523911213bc507c3c6dd35ebdb908044b42982345012452ac8f86406cc9';
    const isSandbox = !process.env.FRAUDBD_API_KEY;
    const BASE = isSandbox
      ? 'https://fraudbd.com/api/sandbox/check-courier-info'
      : 'https://fraudbd.com/api/check-courier-info';

    const upstream = await fetch(BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'api_key': API_KEY },
      body: JSON.stringify({ phone_number }),
    });

    const data = await upstream.json();
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ status: false, message: 'Proxy error: ' + err.message });
  }
}
