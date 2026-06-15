# Scoutline

Fatih ve Oguz icin Vercel'e yuklenebilir ortak scouting defteri.

## Neden veritabani?

Tarayicidaki `localStorage` sadece o tarayicida kalir. Vercel'de dosyaya yazmak da kalici veri icin dogru degildir; Vercel Functions dosya sisteminde sadece gecici `/tmp` alani yazilabilir. Bu yuzden bu surum Supabase Postgres kullanir.

## Ucretsiz yayin onerisi

- Site: Vercel
- Veritabani: Supabase Free

## Kurulum

1. Supabase'de yeni proje olustur.
2. Supabase SQL Editor'de `database.sql` dosyasindaki SQL'i calistir.
3. Bu klasoru GitHub'a koyup Vercel'de import et.
4. Vercel Environment Variables alanina sunlari ekle:

```bash
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SCOUTLINE_PASSWORD=siteye-giris-sifresi
CRON_SECRET=uzun-rastgele-bir-deger
```

5. Deploy et.

## Not

`SCOUTLINE_PASSWORD` siteye basit giris sifresidir. Profesyonel auth degildir ama Fatih/Oguz arasinda kullanmak icin pratik bir koruma saglar.

Transfermarkt icin alanlar hazir:

- `transfermarkt_url`
- `external_player_id`
- `last_synced_at`
- `/api/cron-weekly-sync`

Resmi public Transfermarkt API dogrulanamadigi icin haftalik otomatik senkron daha sonra lisansli veri kaynagi veya izinli scraper servis secilince eklenmeli.
