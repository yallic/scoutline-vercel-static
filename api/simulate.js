const { requireAuth } = require("./_auth");
const { fromDb, supabaseRequest } = require("./_supabase");

module.exports = async function handler(req, res) {
  if (!requireAuth(req, res)) {
    return;
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ message: "Method not allowed." });
    return;
  }

  try {
    const players = await supabaseRequest("/players", {
      query: "?select=*"
    });

    await Promise.all(
      players.map((player) => {
        const valueJump = Number((Math.random() * 2.8 - 0.5).toFixed(1));
        const currentValue = Math.max(0.1, Number(player.current_value) + valueJump);

        return supabaseRequest("/players", {
          method: "PATCH",
          body: {
            current_value: Number(currentValue.toFixed(1)),
            current_goals: Number(player.current_goals) + (Math.random() > 0.62 ? 1 : 0),
            current_assists: Number(player.current_assists) + (Math.random() > 0.72 ? 1 : 0)
          },
          query: `?id=eq.${encodeURIComponent(player.id)}`
        });
      })
    );

    const refreshed = await supabaseRequest("/players", {
      query: "?select=*&order=created_at.desc"
    });

    res.status(200).json({ data: refreshed.map(fromDb) });
  } catch (error) {
    res.status(400).json({ message: error.message || "Guncelleme yapilamadi." });
  }
};
