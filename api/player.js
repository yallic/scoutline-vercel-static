const { requireAuth } = require("./_auth");
const { fromDb, supabaseRequest, toDb } = require("./_supabase");

module.exports = async function handler(req, res) {
  if (!requireAuth(req, res)) {
    return;
  }

  const id = req.query.id;

  if (!id) {
    res.status(400).json({ message: "Oyuncu id zorunlu." });
    return;
  }

  try {
    if (req.method === "PATCH") {
      const data = await supabaseRequest("/players", {
        method: "PATCH",
        body: toDb(req.body),
        query: `?id=eq.${encodeURIComponent(id)}&select=*`,
        prefer: "return=representation"
      });
      res.status(200).json({ data: fromDb(data[0]) });
      return;
    }

    if (req.method === "DELETE") {
      await supabaseRequest("/players", {
        method: "DELETE",
        query: `?id=eq.${encodeURIComponent(id)}`
      });
      res.status(200).json({ ok: true });
      return;
    }

    res.setHeader("Allow", "PATCH, DELETE");
    res.status(405).json({ message: "Method not allowed." });
  } catch (error) {
    res.status(400).json({ message: error.message || "Islem yapilamadi." });
  }
};
