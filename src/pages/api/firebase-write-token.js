import { timingSafeEqual } from 'node:crypto';
import { getFirebaseAdminAuth } from '@/util/firebaseAdmin';

function matchesSecret(providedSecret, configuredSecret) {
  if (!providedSecret || !configuredSecret) {
    return false;
  }

  const provided = Buffer.from(providedSecret);
  const configured = Buffer.from(configuredSecret);

  return provided.length === configured.length && timingSafeEqual(provided, configured);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const uid = process.env.FIREBASE_WRITE_UID;
  const configuredSecret = process.env.FIREBASE_WRITE_TOKEN_SECRET;

  if (!uid || !configuredSecret) {
    return res.status(500).json({
      error: 'Write-token endpoint is not configured',
    });
  }

  const providedSecret = req.headers['x-firebase-token-secret'];
  if (!matchesSecret(providedSecret, configuredSecret)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    res.setHeader('Cache-Control', 'no-store');
    const customToken = await getFirebaseAdminAuth().createCustomToken(uid);
    return res.status(200).json({ customToken });
  } catch (error) {
    console.error('Error creating Firebase write custom token:', error);
    return res.status(500).json({ error: 'Unable to create Firebase custom token' });
  }
}