// /api/notify-whatsapp.js
// Vercel serverless function — sends a WhatsApp message SILENTLY from your business number
// to you, the moment a lead comes in, with no user click and no user's own WhatsApp involved.
//
// This uses Meta's official WhatsApp Cloud API. It requires YOUR business to be verified with
// Meta — this is not something that can be set up without your business documents/phone number,
// so this step is on you, but it's a one-time setup:
//
// SETUP:
// 1. Go to https://developers.facebook.com -> Create an App -> add the "WhatsApp" product.
// 2. Meta gives you a test WhatsApp number immediately (free) for development, or you can
//    connect your own business number after Meta Business verification (usually 1-3 days).
// 3. From the WhatsApp > API Setup screen, copy:
//      - Temporary/Permanent Access Token  -> set as WHATSAPP_TOKEN
//      - Phone Number ID                    -> set as WHATSAPP_PHONE_ID
//      - Your own WhatsApp number (to receive lead alerts) -> set as OWNER_WHATSAPP_NUMBER (with country code, no +, e.g. 919893116377)
// 4. Add all three as Environment Variables in your Vercel project settings, redeploy.
// 5. In index.html, change the `sendLeadToWhatsApp` function to also call:
//      fetch('/api/notify-whatsapp', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(lead) })
//    (left as a manual step so you can decide whether to keep the wa.me click as a backup too.)
//
// Until these env vars are set, this endpoint simply returns a message saying it isn't configured —
// it will never silently fail in a way that loses a lead, because the frontend also always saves
// to Firestore/localStorage and opens the wa.me deep link as a fallback.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_ID;
  const ownerNumber = process.env.OWNER_WHATSAPP_NUMBER;

  if (!token || !phoneId || !ownerNumber) {
    res.status(501).json({ error: 'WhatsApp Cloud API not configured yet on the server.' });
    return;
  }

  try {
    const lead = req.body || {};
    const bodyText =
      `New Sukhmani Construction Lead\n` +
      `Name: ${lead.name || '-'}\n` +
      `Phone: ${lead.phone || '-'}\n` +
      `Location: ${lead.location || '-'}\n` +
      (lead.plot ? `Plot: ${lead.plot} sqft, Budget: Rs.${lead.budget}L, Bedrooms: ${lead.bedrooms}\n` : '') +
      (lead.estCost ? `Estimated Cost: ${lead.estCost}` : '');

    const resp = await fetch(`https://graph.facebook.com/v20.0/${phoneId}/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: ownerNumber,
        type: 'text',
        text: { body: bodyText },
      }),
    });

    if (!resp.ok) {
      const errText = await resp.text();
      console.error('WhatsApp Cloud API error:', errText);
      res.status(502).json({ error: 'WhatsApp send failed upstream.' });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('notify-whatsapp error:', err);
    res.status(500).json({ error: 'Server error sending WhatsApp notification.' });
  }
}
