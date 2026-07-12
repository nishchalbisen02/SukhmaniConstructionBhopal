// /api/generate-plan.js
// Vercel serverless function — runs on the server, never in the browser.
// This is what actually connects the "Generate My 2D Plan" button to OpenAI's image API.
//
// SETUP (one-time, takes 2 minutes):
// 1. Deploy this whole project (index.html + assets/ + api/) to Vercel as a static project.
// 2. In the Vercel project settings -> Environment Variables, add:
//      OPENAI_API_KEY = sk-xxxxxxxxxxxxxxxxxxxxx   (from platform.openai.com)
// 3. Redeploy. No frontend code changes needed — index.html already calls this endpoint.
//
// If OPENAI_API_KEY is not set, or this function isn't deployed (e.g. you're just opening
// index.html directly as a file), the frontend automatically falls back to a client-side
// drawn 2D layout, so the feature always works — this just makes it a nicer AI-rendered image.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    res.status(501).json({ error: 'OPENAI_API_KEY not configured on the server yet.' });
    return;
  }

  try {
    const { plot, floors, bedrooms, parking, ctype } = req.body || {};

    const prompt = `Clean, minimal top-down 2D architectural floor plan diagram of an Indian home. ` +
      `Plot size approximately ${plot || 1200} square feet, ${floors || 2} floor(s), ${bedrooms || 3} bedrooms, ` +
      `${parking && parking !== 'None' ? parking + ' parking space' : 'no dedicated parking'}, ${ctype || 'standard'} finish level. ` +
      `Include living room, kitchen, dining area, bedrooms, staircase, and parking if applicable. ` +
      `Simple black and white line-drawing style like a real architect's floor plan, labeled rooms, no furniture illustrations, no color, no text besides room labels.`;

    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-image-1',
        prompt,
        size: '1024x1024',
        n: 1,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('OpenAI API error:', errText);
      res.status(502).json({ error: 'Image generation failed upstream.' });
      return;
    }

    const data = await response.json();
    const b64 = data?.data?.[0]?.b64_json;
    const url = data?.data?.[0]?.url;

    if (b64) {
      res.status(200).json({ imageUrl: `data:image/png;base64,${b64}` });
    } else if (url) {
      res.status(200).json({ imageUrl: url });
    } else {
      res.status(502).json({ error: 'No image returned from OpenAI.' });
    }
  } catch (err) {
    console.error('generate-plan error:', err);
    res.status(500).json({ error: 'Server error generating plan.' });
  }
}
