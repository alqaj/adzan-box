"use client";

import { useState } from "react";

export default function WaktuSholatLayout() {
  const [message, setMessage] = useState("Silakan pilih waktu sholat");

  const times = [
    { name: "Subuh", time: "04:25" },
    { name: "Dzuhur", time: "12:03" },
    { name: "Ashar", time: "15:18" },
    { name: "Maghrib", time: "17:45" },
    { name: "Isya", time: "19:02" },
    { name: "Jumat", time: "12:15" },
  ];

  const handleClick = (item: any) => {
    setMessage(`Anda memilih waktu ${item.name}: ${item.time}`);
  };

  return (
    <div className="relative min-h-screen bg-gray-50">
      {/* NAV ATAS */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b shadow-sm h-14 flex items-center px-4 z-50">
        <h1 className="text-lg font-semibold text-gray-800">Waktu Sholat</h1>
      </nav>

      {/* Spacer Top */}
      <div className="h-14" />

      {/* KONTEN UTAMA */}
      <main className="p-4 pb-32">
        <p className="text-gray-700">
          Ini area konten. Bisa kamu isi jadwal, lokasi, atau informasi lainnya.
        </p>
      </main>

      {/* GRID 6 KOTAK */}
      <nav className="fixed bottom-16 left-0 right-0 bg-white/90 backdrop-blur-md border-t shadow-lg z-40">
        <div className="grid grid-cols-6">
          {times.map((item) => (
            <div
              key={item.name}
              onClick={() => handleClick(item)}
              className="flex flex-col items-center justify-center h-16 py-2 cursor-pointer hover:bg-gray-100"
            >
              <span className="text-[11px] font-medium text-gray-700">
                {item.name}
              </span>
              <span className="text-sm font-semibold text-gray-900">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </nav>

      {/* NAV PALING BAWAH (MESSAGE BAR) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white h-16 flex items-center px-4 z-50">
        <span className="text-sm">{message}</span>
      </nav>
    </div>
  );
}
