module.exports = async function handler(req, res) {
  const secret = process.env.CRON_SECRET;
  const authHeader = req.headers.authorization;

  if (secret && authHeader !== `Bearer ${secret}`) {
    res.status(401).json({ message: "Yetkisiz cron istegi." });
    return;
  }

  res.status(200).json({
    ok: true,
    message:
      "Haftalik senkronizasyon noktasi hazir. Transfermarkt veya lisansli veri saglayici secilince burada guncelleme yapilacak."
  });
};
