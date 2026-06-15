const { requireAuth } = require("./_auth");
const { fromDb, supabaseRequest, toDb } = require("./_supabase");

module.exports = async function handler(req, res) {
  if (!requireAuth(req, res)) {
    return;
  }

  try {
    if (req.method === "GET") {
      const data = await supabaseRequest("/players", {
        query: "?select=*&order=created_at.desc"
      });
      res.status(200).json({ data: data.map(fromDb) });
      return;
    }

    if (req.method === "POST") {
      const data = await supabaseRequest("/players", {
        method: "POST",
        body: toDb(req.body),
        query: "?select=*",
        prefer: "return=representation"
      });
      res.status(201).json({ data: fromDb(data[0]) });
      return;
    }

    res.setHeader("Allow", "GET, POST");
    res.status(405).json({ message: "Method not allowed." });
  } catch (error) {
    res.status(400).json({ message: error.message || "Islem yapilamadi." });
  }
};
