import { getFirebaseAdminAuth } from '@/util/firebaseAdmin';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const uid = process.env.FIREBASE_READ_UID;
  if (!uid) {
    return res.status(500).json({ error: 'FIREBASE_READ_UID is not configured' });
  }

  try {
    res.setHeader('Cache-Control', 'no-store');
    const customToken = await getFirebaseAdminAuth().createCustomToken(uid);
    return res.status(200).json({ customToken });
  } catch (error) {
    console.error('Error creating Firebase custom token:', error);
    return res.status(500).json({ error: 'Unable to create Firebase custom token' });
  }
}