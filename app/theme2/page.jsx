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
    { name: "Syuruq", time: prayerTimes.sunrise, icon: SunDim },
    { name: "Dzuhur", time: prayerTimes.dhuhr, icon: Sun },
    { name: "Ashar", time: prayerTimes.asr, icon: CloudSun },
    { name: "Maghrib", time: prayerTimes.maghrib, icon: Sunset },
    { name: "Isya", time: prayerTimes.isha, icon: Moon },
  ];

  return (
    <div
      className="flex h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/masjid2.png')" }}
    >
      {/* SIDEBAR KIRI */}
      <aside className="flex flex-col h-screen">
        {sholatTimes.map((item) => (
          <div
            key={item.name}
            className="flex flex-row bg-gradient-to-b from-[#950168] to-[#A42182] w-96 text-white"
            style={{
              height: `calc(100vh/6)`, // 6 kotak, 5 gap 0.5rem
            }}
          >
            {/* TEXT 2/3 */}

            <div className="basis-1/3 flex justify-center items-center">
              <item.icon size={48} />
            </div>
            <div className="flex flex-col justify-center items-start h-full basis-2/3">
              <p className="text-2xl font-medium">{item.name}</p>
              <p className="font-semibold text-6xl">{item.time}</p>
            </div>
          </div>
        ))}
      </aside>

      {/* AREA KONTEN */}
      <div className="flex-1 flex flex-col">
        {/* NAVBAR ATAS */}
        <nav className="flex gap-y-2 items-center justify-end px-24 z-50 relative">
          <div className="flex flex-col items-center">
            <h1
              className={`text-[10rem] text-white font-semibold`}
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
            >
              {clock}
            </h1>
            <h1
              className="text-3xl font-bold mb-10 text-white"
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
                <div className="flex-1 bg-[#A42182] text-white flex justify-center items-center">
                  <span className="text-2xl font-bold">05:00:21</span>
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
        <nav className="flex items-center z-40 relative">
          <div className="h-full flex justify-center items-center w-full rounded-lg">
            {/* 2. Content (Text) - Placed above the overlay using z-index */}
            <div className="flex flex-col items-end gap-2 bg-white w-full pt-4">
              <h1 className="font-bold text-6xl z-10 px-4">
                Masjid Al Mustaqillin
              </h1>
              <h2 className="text-xl px-4">PT AISIN INDONESIA AUTOMOTIVE</h2>
              <h2 className="text-lg px-4">
                Jln Harapan VIII, Lot LL No 9-10, Kawasan Industri KIIC,
                Karawang
              </h2>
              <div className="w-full h-16 bg-black text-white text-3xl flex items-center">
                <marquee>Lurus dan Rapatkan Shaf. Isi shaf terdepan</marquee>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
