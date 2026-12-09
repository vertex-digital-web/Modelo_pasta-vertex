export async function onRequest(context) {
  const { env, next } = context;
  const clienteId = env.CLIENTE_ID;

  // Fail-safe: if KV binding or CLIENTE_ID is not configured, serve the site normally
  if (env.CLIENTES_STATUS && clienteId) {
    const status = await env.CLIENTES_STATUS.get(clienteId);

    if (status && status.trim().toLowerCase() === "suspenso") {
      const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Serviço Temporariamente Indisponível</title>
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #f8fafc; display: grid; place-items: center; min-height: 100vh; padding: 24px; text-align: center; }
    .card { max-width: 440px; padding: 32px; border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; background: #1e293b; }
    h1 { font-size: 1.25rem; margin: 0 0 12px; }
    p { font-size: 0.95rem; color: #cbd5e1; line-height: 1.6; margin: 0; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Serviço temporariamente indisponível</h1>
    <p>Este site está passando por manutenção administrativa. Caso seja o responsável, entre em contato com o suporte técnico.</p>
  </div>
</body>
</html>`;

      return new Response(html, {
        status: 503,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store, no-cache, must-revalidate",
          "Retry-After": "3600"
        }
      });
    }
  }

  return next();
}
