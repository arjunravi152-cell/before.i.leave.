export const config = { runtime: 'edge' };
export default async function handler(req) {
  const u = new URL(req.url);
  const m = (u.searchParams.get('m') || 'visit').slice(0, 400);
  const tags = (u.searchParams.get('tags') || 'heart').slice(0, 60);
  const h = (k) => { try { return decodeURIComponent(req.headers.get(k) || ''); } catch (e) { return req.headers.get(k) || ''; } };
  const loc = [h('x-vercel-ip-city'), h('x-vercel-ip-country-region'), h('x-vercel-ip-country')].filter(Boolean).join(', ');
  const body = m + (loc ? ' · ' + loc : '');
  try {
    await fetch('https://ntfy.sh/bil-7dcb5a880a1a95d3', { method: 'POST', body, headers: { Title: 'Before I Leave', Tags: tags } });
  } catch (e) {}
  return new Response('ok', { headers: { 'cache-control': 'no-store' } });
}
