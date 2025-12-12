"use client";

import { Noto_Serif } from "next/font/google";
const notoSerif = Noto_Serif({
  subsets: ["latin"], // ganti kalau butuh subset lain
  //   weight: ["400", "700"], // pilih weight yang diperlukan
  // display: "swap", // opsional, safe default
  variable: "--font-noto-serif", // opsional: buat CSS variable
});
export default function Home() {
  const sholatTimes = [
    { name: "Subuh", time: "04:25" },
    { name: "Syuruq", time: "05:57" },
    { name: "Dzuhur", time: "12:03" },
    { name: "Ashar", time: "15:18" },
    { name: "Maghrib", time: "17:45" },
    { name: "Isya", time: "19:02" },
  ];
  return (
    <div
      className="flex h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/masjid.png')" }}
    >
      {/* SIDEBAR KIRI */}
      <aside className="flex flex-col h-screen p-2 gap-2">
        {sholatTimes.map((item) => (
          <div
            key={item.name}
            className="rounded-lg bg-[#001731] w-64 text-white"
            style={{
              height: `calc((100vh - ${5 * 0.5}rem) / 6)`, // 6 kotak, 5 gap 0.5rem
            }}
          >
            {/* TEXT 2/3 */}
            <div className="flex flex-col justify-center items-center basis-2/3 h-full">
              <p className="mb-1 text-xl font-medium">{item.name}</p>
              <p className="font-semibold text-4xl">{item.time}</p>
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
              className={` ${notoSerif.className} text-9xl font-semibold mt-12`}
            >
              12:14
            </h1>
            <h1 className="text-2xl mb-10">Jum'at 5 Desember 2025</h1>
            <div>
              <div className="flex w-64 h-10 rounded-full overflow-hidden shadow-lg">
                {/* Bagian Merah (Teks Menuju Ashar) */}
                <div className="flex-1 bg-white flex justify-center items-center">
                  <span className="text-md font-semibold">Menuju Ashar</span>
                </div>

                {/* Bagian Biru (Teks Waktu/Angka) */}
                <div className="flex-1 bg-[#001731] text-white flex justify-center items-center">
                  <span className="text-lg font-bold">05:00:21</span>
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
        <nav className="h-32 flex items-center px-4 z-40 relative p-2">
          <div className="h-full flex justify-center items-center w-full rounded-lg">
            {/* 1. Background Overlay (White with 50% Opacity) */}
            <div className="absolute inset-2 bg-white opacity-50 rounded-lg"></div>

            {/* 2. Content (Text) - Placed above the overlay using z-index */}
            <div className="flex flex-col items-center gap-3">
              <h1 className="font-bold text-5xl z-10">Masjid Al Mustqillin</h1>
              <h2 className="text-xl">PT AISIN INDONESIA AUTOMOTIVE</h2>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
