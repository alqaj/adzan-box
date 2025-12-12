"use client";

import {
  Sunrise,
  SunDim,
  Sun,
  CloudSun,
  Sunset,
  Moon,
  MapPinIcon,
} from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { usePrayerTimes } from "@/hooks/usePrayerTimes";

// 🔧 FIX: Penambahan menit TANPA ikut tanggal & TZ browser
function addMinutesToTime(time, minutesToAdd) {
  if (!time) return "-";

  const [h, m] = time.split(".").map(Number);
  if (isNaN(h) || isNaN(m)) return "-";

  let total = h * 60 + m + minutesToAdd;
  if (total < 0) total = 0; // safety

  const newH = String(Math.floor(total / 60)).padStart(2, "0");
  const newM = String(total % 60).padStart(2, "0");

  return `${newH}:${newM}`;
}

export default function Home() {
  const router = useRouter();
  const {
    times,
    nextPrayer,
    countdown,
    currentPrayer,
    nowTime,
    dateID,
    dateHijri,
  } = usePrayerTimes(-6.3227, 107.3375, 0);

  useEffect(() => {
    if (!countdown || !nextPrayer) return;

    if (countdown === "00:00:01") {
      router.push(`adzan/${nextPrayer.name}/${nextPrayer.time}`);
    }
  }, [countdown, nextPrayer, router]);

  const isLoading =
    !times || Object.values(times).some((v) => !v || typeof v !== "string");

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#022210]">
        <span className="text-white text-[32pt] animate-pulse">Loading...</span>
      </div>
    );
  }

  // 🔧 List sholat (lebih aman)
  const sholatTimes = [
    { name: "Subuh", key: "fajr", icon: Sunrise, iqomah: 3 },
    { name: "Dzuhur", key: "dhuhr", icon: Sun, iqomah: 8 },
    { name: "Ashar", key: "asr", icon: CloudSun, iqomah: 1 },
    { name: "Maghrib", key: "maghrib", icon: Sunset, iqomah: 3 },
    { name: "Isya", key: "isha", icon: Moon, iqomah: 8 },
  ];

  return (
    <div className="grid grid-cols-8">
      {/* ===================== LEFT SIDE ===================== */}
      <div className="col-span-4 h-screen w-full bg-[#022210] border-r border-[#D5D3D3]">
        {/* Header: Tanggal, Jam, Tanggal */}
        <div className="grid grid-cols-3 gap-1 py-5 px-2 items-center border-b border-[#D5D3D3] text-white">
          <div className="text-center text-[20pt]">{dateHijri}</div>
          <div className="text-center text-[48pt] font-bold">{nowTime}</div>
          <div className="text-center text-[20pt]">{dateID}</div>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-1 gap-y-2 mt-12 text-white">
          <div className="grid grid-cols-3 px-8">
            <div className="text-center">SHOLAT</div>
            <div className="text-center">ADZAN</div>
            <div className="text-center">IQOMAH</div>
          </div>

          {/* ===================== ROWS ===================== */}
          {sholatTimes.map((item) => {
            const adzan = times[item.key];
            const iqomah = addMinutesToTime(adzan, item.iqomah);

            return (
              <div key={item.name} className="px-8">
                <div
                  className={`grid grid-cols-3 items-center py-5 ${
                    item.name === currentPrayer ? "bg-[#114027]" : ""
                  }`}
                >
                  {/* Name & Icon */}
                  <div className="flex flex-row gap-5 ps-8 items-end">
                    <item.icon color="#FFCD29" size={32} />
                    <span className="font-semibold text-[24pt] text-white leading-none">
                      {item.name}
                    </span>
                  </div>

                  {/* Adzan */}
                  <div className="text-center font-semibold text-[24pt] text-white leading-none">
                    {adzan}
                  </div>

                  {/* Iqomah */}
                  <div className="text-center font-semibold text-[24pt] text-white leading-none">
                    {iqomah}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ===================== RIGHT SIDE ===================== */}
      <div className="col-span-4 h-screen w-full bg-pola-custom">
        <div className="flex flex-col items-center justify-center">
          <div className="border-b border-[#204C36] pb-8">
            <h1 className="mt-10 text-[32pt] font-bold text-[#204C36]">
              Masjid Al Mustaqillin - AIIA
            </h1>
          </div>

          <div className="flex flex-row pt-8 gap-3 border-b border-[#D5D3D3] pb-10">
            <MapPinIcon size={28} color="#FFCD29" />
            <span className="text-[20pt] leading-none">
              Karawang, Jawa Barat
            </span>
          </div>

          <div className="mt-12">
            <span className="font-medium text-[28pt]">
              Menuju {nextPrayer ? nextPrayer.name : "-"}
            </span>
          </div>

          <div className="mt-5">
            <span className="font-extrabold text-[48pt]">-{countdown}</span>
          </div>

          <div className="text-center font-semibold mt-12 px-20 flex flex-col gap-4 ">
            <span className="text-4xl leading-snug py-4">
              Luruskanlah shaf-shaf kalian, sesungguhnya meluruskan shaf
              termasuk kesempurnaan shalat.
            </span>
            <span className="text-4xl pb-4">(HR. Bukhari-Muslim)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
