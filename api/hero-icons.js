
export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).json({
      error: "Supabase configuration missing"
    });
  }

  try {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/hero_software_icons?select=name,image_url,website_url,position&visible=eq.true&order=position.asc`,
      {
        headers: {
          apikey: supabaseKey,
          Accept: "application/json"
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
      "public, max-age=0, s-maxage=30"
    );

    return res.status(200).json(icons);

  } catch (error) {
    return res.status(500).json({
      error: "Failed to connect to Supabase"
    });
  }
}
