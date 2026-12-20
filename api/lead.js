// Relay for website form submissions. Holds the Zapier webhook URLs in
// server-side environment variables so they never appear in public code.
export default async function handler(req, res) {
  const hooks = {
    main: process.env.ZAPIER_HOOK_MAIN,
    spotlight: process.env.ZAPIER_HOOK_SPOTLIGHT,
    assessment: process.env.ZAPIER_HOOK_ASSESSMENT,
  };

  const query = req.query || {};
  const body = (req.method === "POST" ? req.body : null) || {};
  const hook = body.hook || query.hook || "main";
  const url = hooks[hook];
  if (!url) {
    res.status(400).json({ ok: false, error: "unknown hook" });
    return;
  }

  const fields = req.method === "POST" ? body : query;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(fields)) {
    if (key === "hook") continue;
    params.append(key, String(value));
  }

  let upstream;
  if (req.method === "POST") {
    upstream = await fetch(url, { method: "POST", body: params });
  } else {
    upstream = await fetch(url + "?" + params.toString());
  }
  res.status(200).json({ ok: upstream.ok });
}
