import { PrayerTimes, Coordinates, CalculationParameters } from "adhan";

export function getTodayPrayerTimes(lat, lon, ihtiyati = 0) {
  const coordinates = new Coordinates(lat, lon);

  // CUSTOM: Metode Indonesia (Kemenag)
  const params = new CalculationParameters("Kemenag-Indonesia");
  params.fajrAngle = 20; // sudut Subuh
  params.ishaAngle = 18; // sudut Isya
  params.adjustments = {
    fajr: ihtiyati, // Tambah ihtiyati +2 menit
    sunrise: ihtiyati,
    dhuhr: ihtiyati,
    asr: ihtiyati,
    maghrib: ihtiyati,
    isha: ihtiyati,
  };

  const now = new Date();
  const prayer = new PrayerTimes(coordinates, now, params);

  const format = (d) =>
    d.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

  return {
    fajr: format(prayer.fajr),
    // sunrise: format(prayer.sunrise),
    dhuhr: format(prayer.dhuhr),
    asr: format(prayer.asr),
    maghrib: format(prayer.maghrib),
    isha: format(prayer.isha),
  };
}

export function getNextPrayer(prayer) {
  const now = new Date();

  const list = [
    { name: "Subuh", time: prayer.fajr },
    // { name: "Syuruq", time: prayer.sunrise },
    { name: "Dzuhur", time: prayer.dhuhr },
    { name: "Ashar", time: prayer.asr },
    { name: "Maghrib", time: prayer.maghrib },
    { name: "Isya", time: prayer.isha },
  ];

  for (let p of list) {
    if (now < p.time) return p;
  }

  return list[0]; // Besok Subuh
}
