/* Relais entre l'application MuscuPlanner et l'API Claude (Cloudflare Workers).
   La clé API reste ici, côté serveur : elle n'apparaît jamais dans le code public.
   Variables à définir dans Cloudflare :
     ANTHROPIC_API_KEY  (secret)  ta clé API Anthropic
     ALLOWED_ORIGIN               ex. https://cusindavid-dot.github.io
     MODEL (facultatif)           ex. claude-haiku-5-5 (rapide et économique) */
export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
    const ok = allowed.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': ok ? origin : (allowed[0] || ''),
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST' || !ok) return new Response('Accès refusé', { status: 403, headers: cors });

    let body;
    try { body = await req.json(); } catch { return new Response('Requête invalide', { status: 400, headers: cors }); }
    const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-20).map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content || '').slice(0, 30000)
    })).filter(m => m.content);
    if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return new Response('Message manquant', { status: 400, headers: cors });
    if (body.image && typeof body.image === 'string' && body.image.length < 4_000_000) {
      const last = msgs[msgs.length - 1];
      last.content = [
        { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: body.image } },
        { type: 'text', text: last.content }
      ];
    }

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: env.MODEL || 'claude-haiku-5-5',
        max_tokens: Math.min(Number(body.max_tokens) || 1500, 2000),
        messages: msgs
      })
    });
    if (!r.ok) {
      return new Response(JSON.stringify({ error: r.status }), { status: r.status === 429 ? 429 : 502, headers: { ...cors, 'content-type': 'application/json' } });
    }
    const j = await r.json();
    const text = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
    return new Response(JSON.stringify({ text }), { headers: { ...cors, 'content-type': 'application/json' } });
  }
};
