// /services/prayerTimeService.js
import { PrayerTimes, Coordinates, CalculationParameters } from "adhan";

/**
 * Dapatkan waktu sholat hari ini (times = formatted string, prayer = PrayerTimes object)
 * @param {number} lat
 * @param {number} lon
 * @param {number|object} ihtiyati - bisa number (sama semua) atau object {fajr, sunrise, dhuhr, asr, maghrib, isha}
 * @returns {{times: Object, prayer: PrayerTimes}}
 */
export function getTodayPrayerTimes(lat, lon, ihtiyati = 0) {
  const coordinates = new Coordinates(lat, lon);

  // Metode (Kemenag-like)
  const params = new CalculationParameters("Kemenag-Indonesia");
  params.fajrAngle = 20;
  params.ishaAngle = 18;

  // support either number or object adjustments
  const adj =
    typeof ihtiyati === "object"
      ? {
          fajr: ihtiyati.fajr ?? 0,
          sunrise: ihtiyati.sunrise ?? 0,
          dhuhr: ihtiyati.dhuhr ?? 0,
          asr: ihtiyati.asr ?? 0,
          maghrib: ihtiyati.maghrib ?? 0,
          isha: ihtiyati.isha ?? 0,
        }
      : {
          fajr: ihtiyati,
          sunrise: ihtiyati,
          dhuhr: ihtiyati,
          asr: ihtiyati,
          maghrib: ihtiyati,
          isha: ihtiyati,
        };

  params.adjustments = adj;

  const today = new Date();
  const prayer = new PrayerTimes(coordinates, today, params);

  const format = (d) =>
    d.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

  const times = {
    fajr: format(prayer.fajr),
    sunrise: format(prayer.sunrise),
    dhuhr: format(prayer.dhuhr),
    asr: format(prayer.asr),
    maghrib: format(prayer.maghrib),
    isha: format(prayer.isha),
  };

  return { times, prayer };
}

/**
 * Dapatkan sholat berikutnya dari PrayerTimes object
 * @param {PrayerTimes} prayer
 * @returns {{name: string, time: Date}}
 */
export function getNextPrayer(prayer) {
  const now = new Date();

  const list = [
    { name: "Subuh", time: prayer.fajr },
    { name: "Syuruq", time: prayer.sunrise },
    { name: "Dzuhur", time: prayer.dhuhr },
    { name: "Ashar", time: prayer.asr },
    { name: "Maghrib", time: prayer.maghrib },
    { name: "Isya", time: prayer.isha },
  ];

  for (let p of list) {
    if (now < p.time) return p;
  }

  // Jika semua lewat, kembalikan Subuh (besok). Kita kembalikan Subuh hari ini sebagai fallback.
  return list[0];
}

/* =========================
   Tanggal Indonesia
   ========================= */
export function getIndonesianDate(date = new Date()) {
  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/* =========================
   Konversi Gregorian -> Hijri
   (algoritma aritmatik klasik)
   ========================= */

const hijriMonths = [
  "Muharram",
  "Safar",
  "Rabiul Awwal",
  "Rabiul Akhir",
  "Jumadil Ula",
  "Jumadil Akhir",
  "Rajab",
  "Sya'ban",
  "Ramadhan",
  "Syawal",
  "Dzulqa'dah",
  "Dzulhijjah",
];

/**
 * Convert Gregorian date to Julian Day Number (integer JDN)
 * Uses algorithm for Gregorian calendar.
 * @param {number} y year
 * @param {number} m month (1-12)
 * @param {number} d day (1-31)
 * @returns {number} JDN (integer)
 */
function gregorianToJDN(y, m, d) {
  const a = Math.floor((14 - m) / 12);
  const y2 = y + 4800 - a;
  const m2 = m + 12 * a - 3;
  const jdn =
    d +
    Math.floor((153 * m2 + 2) / 5) +
    365 * y2 +
    Math.floor(y2 / 4) -
    Math.floor(y2 / 100) +
    Math.floor(y2 / 400) -
    32045;
  return jdn;
}

/**
 * Convert Gregorian date -> Islamic (Hijri) date (arithmetical method)
 * Returns object { day, month (1-12), year }
 * Based on the algorithm widely used (fits tabular/arithmatic calendar)
 * @param {Date} date
 */
function gregorianToHijriObj(date = new Date()) {
  const d = date.getDate();
  const m = date.getMonth() + 1;
  const y = date.getFullYear();

  const jd = gregorianToJDN(y, m, d);

  // The algorithm below comes from astronomical/arithmetic conversion
  let l = jd - 1948440 + 10632;
  let n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  let j =
    (Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17729) +
      Math.floor(l / 5670) * Math.floor((43 * l) / 15238)) |
    0;
  l =
    l -
    ((Math.floor((30 - j) / 15) * Math.floor((17729 * j) / 50)) | 0) -
    ((Math.floor(j / 16) * Math.floor((15238 * j) / 43)) | 0) +
    29;
  let hijriMonth = Math.floor((24 * l) / 709);
  let hijriDay = l - Math.floor((709 * hijriMonth) / 24);
  let hijriYear = 30 * n + j - 30;

  // ensure positive integers
  hijriDay = Math.max(1, hijriDay);
  hijriMonth = Math.max(1, Math.min(12, hijriMonth));
  hijriYear = Math.max(1, hijriYear);

  return { day: hijriDay, month: hijriMonth, year: hijriYear };
}

/**
 * Dapatkan tanggal Hijri sebagai string, misal "14 Rajab 1446 H"
 * @param {Date} date optional (default = hari ini)
 */
export function getHijriDate(date = new Date()) {
  const obj = gregorianToHijriObj(date);
  return `${hijriMonths[obj.month - 1]} ${obj.day} , ${obj.year}`;
}
