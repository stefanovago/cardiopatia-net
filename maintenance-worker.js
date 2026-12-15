const ALLOWED_PATHS = new Set([
  '/robots.txt',
  '/logo.svg',
  '/favicon.ico',
  '/favicon.svg',
  '/favicon-16x16.png',
  '/favicon-32x32.png',
  '/favicon-48x48.png',
  '/favicon-192x192.png',
  '/favicon-512x512.png',
  '/apple-touch-icon.png',
  '/apple-touch-icon-precomposed.png',
  '/site.webmanifest',
]);

const MAINTENANCE_HTML = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>Cardiopatia.net — Temporaneamente offline per manutenzione</title>
  <meta name="theme-color" content="#cd2727">
  <meta name="color-scheme" content="light">
  <link rel="icon" href="/favicon.ico?v=3" sizes="any">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=3">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=3">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=3">
  <style>
    :root {
      color-scheme: light;
      --bg: #FBFBFA;
      --surf: #FFFFFF;
      --surf2: #F4F1EA;
      --ink: #1C2426;
      --ink2: #4A5658;
      --ink3: #758385;
      --line: #E2DFD7;
      --acc: #cd2727;
      --acc-soft: #FDF2F2;
      --acc-border: #F7D0D0;
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      min-height: 100%;
      background-color: var(--bg);
      color: var(--ink);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    body {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .card {
      width: 100%;
      max-width: 540px;
      background: var(--surf);
      border: 1px solid var(--line);
      border-top: 4px solid var(--acc);
      border-radius: 16px;
      padding: 36px 32px 30px;
      box-shadow: 0 4px 12px rgba(28, 37, 38, 0.05), 0 14px 32px rgba(28, 37, 38, 0.04);
      text-align: center;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-bottom: 22px;
    }
    .brand img {
      width: 42px;
      height: 42px;
      display: block;
    }
    .brand-name {
      font-size: 1.2rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: var(--ink);
    }
    .brand-name span {
      color: var(--acc);
    }
    .badge {
      display: inline-block;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding: 4px 12px;
      border-radius: 999px;
      background: var(--acc-soft);
      color: var(--acc);
      border: 1px solid var(--acc-border);
      margin-bottom: 16px;
    }
    h1 {
      margin: 0 0 12px;
      font-size: 1.55rem;
      font-weight: 800;
      line-height: 1.25;
      letter-spacing: -0.02em;
      color: var(--ink);
    }
    p {
      margin: 0;
      font-size: 0.96rem;
      line-height: 1.65;
      color: var(--ink2);
    }
    .foot {
      margin-top: 26px;
      padding-top: 16px;
      border-top: 1px solid var(--line);
      font-size: 0.78rem;
      color: var(--ink3);
    }
    @media (max-width: 520px) {
      .card {
        padding: 28px 20px 24px;
      }
      h1 {
        font-size: 1.32rem;
      }
    }
  </style>
</head>
<body>
  <main class="card" role="main">
    <div class="brand">
      <img src="/logo.svg" alt="Logo Cardiopatia.net" width="42" height="42">
      <span class="brand-name">Cardiopatia<span>.net</span></span>
    </div>
    <div>
      <span class="badge">Manutenzione in corso</span>
    </div>
    <h1>Cardiopatia.net è temporaneamente offline per manutenzione</h1>
    <p>
      Il sito è momentaneamente non disponibile per attività di aggiornamento. Torneremo online al più presto.
    </p>
    <div class="foot">© Cardiopatia.net</div>
  </main>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (ALLOWED_PATHS.has(url.pathname)) {
      return env.ASSETS.fetch(request);
    }

    return new Response(MAINTENANCE_HTML, {
      status: 503,
      statusText: 'Service Unavailable',
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Retry-After': '86400',
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'SAMEORIGIN',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
    });
  },
};
