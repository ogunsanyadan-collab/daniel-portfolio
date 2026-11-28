
export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    return res.status(500).json({
      error: "Supabase configuration missing"
    });
  }

  try {
    const response = await fetch(
      `${url}/rest/v1/hero_software_icons?select=name,image_url,website_url,position,visible&visible=eq.true&order=position.asc`,
      {
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`
        }
      }
    );

    if (!response.ok) {
      return res.status(502).json({
        error: "Unable to load software icons"
      });
    }

    const icons = await response.json();

    res.setHeader(
      "Cache-Control",
      "public, max-age=0, s-maxage=60"
    );

    return res.status(200).json(icons);
  } catch {
    return res.status(500).json({
      error: "Unable to connect to Supabase"
    });
  }
}
