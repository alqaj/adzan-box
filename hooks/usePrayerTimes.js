"use client";

import { useEffect, useState } from "react";
import {
  getTodayPrayerTimes,
  getNextPrayer,
  getHijriDate,
  getIndonesianDate,
} from "@/services/prayerTimeServiceNew";

export function usePrayerTimes(lat, lon, adj = 2) {
  const [times, setTimes] = useState({});
  const [nextPrayer, setNextPrayer] = useState(null);
  const [countdown, setCountdown] = useState("00:00:00");
  const [currentPrayer, setCurrentPrayer] = useState(null);
  const [nowTime, setNowTime] = useState(
    new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      // second: "2-digit",
      hour12: false,
    })
  );

  const [dateID, setDateID] = useState("");
  const [dateHijri, setDateHijri] = useState("");

  // Load awal + refresh tiap 1 jam
  useEffect(() => {
    const load = () => {
      const { times, prayer } = getTodayPrayerTimes(lat, lon, adj);
      setTimes(times);

      const next = getNextPrayer(prayer);
      setNextPrayer(next);

      detectCurrentPrayer(prayer);

      setDateID(getIndonesianDate());
      setDateHijri(getHijriDate());
    };

    load();
    const interval = setInterval(load, 3600 * 1000); // 1 jam
    return () => clearInterval(interval);
  }, [lat, lon, adj]);

  useEffect(() => {
    const interval = setInterval(() => {
      setNowTime(
        new Date().toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          // second: "2-digit",
          hour12: false,
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // ========== Countdown ke sholat berikutnya ==========
  useEffect(() => {
    if (!nextPrayer) return;

    const interval = setInterval(() => {
      const now = new Date();
      const diff = nextPrayer.time - now;

      if (diff <= 0) {
        setCountdown("00:00:00");
        return;
      }

      const h = String(Math.floor(diff / (1000 * 60 * 60))).padStart(2, "0");
      const m = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0");
      const s = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");

      setCountdown(`${h}:${m}:${s}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [nextPrayer]);

  // ========== Highlight Waktu Sholat Aktif ==========
  function detectCurrentPrayer(prayer) {
    const now = new Date();

    const map = [
      ["Subuh", prayer.fajr],
      ["Syuruq", prayer.sunrise],
      ["Dzuhur", prayer.dhuhr],
      ["Ashar", prayer.asr],
      ["Maghrib", prayer.maghrib],
      ["Isya", prayer.isha],
    ];

    for (let i = 0; i < map.length; i++) {
      if (now >= map[i][1] && now < (map[i + 1]?.[1] ?? Infinity)) {
        setCurrentPrayer(map[i][0]);
        return;
      }
    }
  }

  return {
    times,
    nextPrayer,
    countdown,
    currentPrayer,
    nowTime,
    dateID,
    dateHijri,
  };
}
