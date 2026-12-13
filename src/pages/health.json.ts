import type { APIRoute } from 'astro';

// Health check for uptime monitors (e.g. Uptime Kuma). Like every route on this
// static site it is rendered once at build into `dist/health.json`, so a 200 here
// means the host is up and serving the deployed build. `builtAt` changes on every
// build, which lets a monitor tell a fresh deploy from a stale one.
const builtAt = new Date().toISOString();

export const GET: APIRoute = () =>
  new Response(JSON.stringify({ status: 'ok', builtAt }), {
    headers: { 'Content-Type': 'application/json' },
  });
