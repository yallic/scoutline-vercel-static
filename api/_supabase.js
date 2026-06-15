const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

function assertConfig() {
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("SUPABASE_URL ve SUPABASE_SERVICE_ROLE_KEY zorunlu.");
  }
}

async function supabaseRequest(path, options = {}) {
  assertConfig();

  const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1${path}${options.query || ""}`, {
    method: options.method || "GET",
    headers: {
      apikey: serviceRoleKey,
      authorization: `Bearer ${serviceRoleKey}`,
      "content-type": "application/json",
      ...(options.prefer ? { prefer: options.prefer } : {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Supabase istegi basarisiz: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

function fromDb(row) {
  return {
    id: row.id,
    scout: row.scout,
    name: row.name,
    age: row.age,
    position: row.position,
    country: row.country,
    team: row.team,
    discoveredAt: row.discovered_at,
    initialValue: Number(row.initial_value),
    currentValue: Number(row.current_value),
    initialGoals: row.initial_goals,
    currentGoals: row.current_goals,
    initialAssists: row.initial_assists,
    currentAssists: row.current_assists,
    note: row.note || "",
    transfermarktUrl: row.transfermarkt_url || "",
    externalPlayerId: row.external_player_id || "",
    lastSyncedAt: row.last_synced_at
  };
}

function toDb(player) {
  return {
    scout: player.scout,
    name: player.name,
    age: Number(player.age),
    position: player.position,
    country: player.country,
    team: player.team,
    discovered_at: player.discoveredAt,
    initial_value: Number(player.initialValue),
    current_value: Number(player.currentValue),
    initial_goals: Number(player.initialGoals),
    current_goals: Number(player.currentGoals),
    initial_assists: Number(player.initialAssists),
    current_assists: Number(player.currentAssists),
    note: player.note || "",
    transfermarkt_url: player.transfermarktUrl || null,
    external_player_id: player.externalPlayerId || null
  };
}

module.exports = { fromDb, supabaseRequest, toDb };
