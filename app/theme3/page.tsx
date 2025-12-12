"use client";

import { Sunrise, SunDim, Sun, CloudSun, Sunset, Moon } from "lucide-react";
import { Noto_Serif } from "next/font/google";
const notoSerif = Noto_Serif({
  subsets: ["latin"], // ganti kalau butuh subset lain
  //   weight: ["400", "700"], // pilih weight yang diperlukan
  // display: "swap", // opsional, safe default
  variable: "--font-noto-serif", // opsional: buat CSS variable
});
export default function Home() {
  const sholatTimes = [
    { name: "Subuh", time: "04:25", icon: Sunrise },
    { name: "Syuruq", time: "05:57", icon: SunDim },
    { name: "Dzuhur", time: "12:03", icon: Sun },
    { name: "Ashar", time: "15:18", icon: CloudSun },
    { name: "Maghrib", time: "17:45", icon: Sunset },
    { name: "Isya", time: "19:02", icon: Moon },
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
            className="flex flex-row bg-gradient-to-b from-[#024F99]  via-[#024F99] to-[#1F5DA6] w-96 text-white"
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
              className={`text-9xl text-white font-semibold mt-12`}
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
            >
              12:14
            </h1>
            <h1
              className="text-3xl font-bold mb-10 text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
            >
              Jum'at 5 Desember 2025
            </h1>
            <div>
              <div className="flex w-72 h-14 rounded-full overflow-hidden shadow-lg">
                {/* Bagian Merah (Teks Menuju Ashar) */}
                <div className="flex-1 bg-white flex justify-center items-center">
                  <span className="text-lg font-semibold">Menuju Ashar</span>
                </div>

                {/* Bagian Biru (Teks Waktu/Angka) */}
                <div className="flex-1 bg-[#024F99] text-white flex justify-center items-center">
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
