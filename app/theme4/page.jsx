"use client";

import { Sunrise, SunDim, Sun, CloudSun, Sunset, Moon } from "lucide-react";
import { Noto_Serif } from "next/font/google";
import { useEffect, useState } from "react";
import { getTodayPrayerTimes } from "@/services/prayerTimeService";
import { getCurrentTime, getCurrentDate } from "@/services/clockService";
const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-noto-serif",
});
export default function Home() {
  const [clock, setClock] = useState("00:00:00");
  const [date, setDate] = useState("");
  const [prayerTimes, setPrayerTimes] = useState(null);

  // SET LOKASI KAMU DI SINI
  const lat = -6.326;
  const lon = 107.305;

  useEffect(() => {
    // 1. Load pertama → ambil waktu sholat
    loadPrayerTimes();

    // 2. Jalanin jam realtime
    const interval = setInterval(() => {
      setClock(getCurrentTime());
      setDate(getCurrentDate());

      // 3. Kalau waktu tepat jam 00:00:00 → update waktu sholat
      if (getCurrentTime() === "00:00:00") {
        loadPrayerTimes();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  function loadPrayerTimes() {
    const times = getTodayPrayerTimes(lat, lon, 0);
    setPrayerTimes(times);
  }

  if (!prayerTimes) return <div>Loading...</div>;

  const sholatTimes = [
    { name: "Subuh", time: prayerTimes.fajr, icon: Sunrise },
    // { name: "Syuruq", time: prayerTimes.sunrise, icon: SunDim },
    { name: "Dzuhur", time: prayerTimes.dhuhr, icon: Sun },
    { name: "Ashar", time: prayerTimes.asr, icon: CloudSun },
    { name: "Maghrib", time: prayerTimes.maghrib, icon: Sunset },
    { name: "Isya", time: prayerTimes.isha, icon: Moon },
  ];

  return (
    <div
      className="flex h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/masjid3.png')" }}
    >
      {/* SIDEBAR KIRI */}

      {/* AREA KONTEN */}
      <div className="flex-1 flex flex-col">
        {/* NAVBAR ATAS */}
        <nav className="flex gap-y-2 items-center justify-center px-24 z-50 pt-10">
          <div className="flex flex-col items-center">
            <h1
              className="text-3xl  text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
            >
              MASJID AL MUSTAQILLIN - AIIA
            </h1>
            <h1
              className="text-[10rem] font-bold text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
            >
              {clock}
            </h1>
            <h1
              className="text-3xl font-bold text-white mb-20"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
            >
              {date}
            </h1>
            <div>
              <div className="flex w-72 h-14 rounded-full overflow-hidden shadow-lg">
                {/* Bagian Merah (Teks Menuju Ashar) */}
                <div className="flex-1 bg-white flex justify-center items-center">
                  <span className="text-lg font-semibold">Menuju Ashar</span>
                </div>

                {/* Bagian Biru (Teks Waktu/Angka) */}
                <div className="flex-1 bg-[#001731] text-white flex justify-center items-center">
                  <span className="text-3xl font-bold">05:00:21</span>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* ISI UTAMA */}
        <main className="flex-1 p-4 overflow-auto">
          {/* <p>Isi konten disini...</p> */}
        </main>

        {/* NAVBAR BAWAH */}
        <nav className="flex items-center z-40 relative px-2">
          <div className="h-full flex flex-col justify-center items-center w-full rounded-xl ">
            {/* 2. Content (Text) - Placed above the overlay using z-index */}
            <div className="grid grid-cols-5 items-center gap-10 bg-[#001731] w-full pt-4 px-5">
              {sholatTimes.map((item) => (
                <div className="flex flex-col items-center" key={item.name}>
                  <h1 className="text-3xl text-[#F3D16C]">{item.name}</h1>
                  <h1 className="text-6xl text-[#F3D16C] font-bold">
                    {item.time}
                  </h1>
                  <div className="p-4 w-full">
                    <div className="py-2 bg-white flex flex-col items-center rounded-lg">
                      <span className="text-xl">IQAMAH</span>
                      <h1 className="text-4xl font-light">04:28</h1>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="h-10 w-full"></div>
          </div>
        </nav>
      </div>
    </div>
  );
}
