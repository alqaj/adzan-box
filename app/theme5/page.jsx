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
import { usePrayerTimes } from "@/hooks/usePrayerTimes";
import { getHijriDate } from "../../services/prayerTimeServiceNew";

export default function Home() {
  const {
    times,
    nextPrayer,
    countdown,
    currentPrayer,
    nowTime,
    dateID,
    dateHijri,
  } = usePrayerTimes(
    -6.3227,
    107.3375,
    0 // ihtiyati
  );

  const sholatTimes = [
    { name: "Subuh", time: times.fajr, icon: Sunrise },
    // { name: "Syuruq", time: times.sunrise, icon: SunDim },
    { name: "Dzuhur", time: times.dhuhr, icon: Sun },
    { name: "Ashar", time: times.asr, icon: CloudSun },
    { name: "Maghrib", time: times.maghrib, icon: Sunset },
    { name: "Isya", time: times.isha, icon: Moon },
  ];

  return (
    <div className="grid grid-cols-8">
      <div className="col-span-4 h-screen w-full bg-[#F9F8F7] border-r border-[#D5D3D3]">
        <div className="grid grid-cols-3 gap-1 py-5 px-2 items-center justify-center border-b border-[#D5D3D3]">
          <div className="text-center text-[20pt]">{dateHijri}</div>
          <div className="text-center text-[48pt] text-[#204C36] font-bold">
            {nowTime}
          </div>
          <div className="text-center text-[20pt]">{dateID}</div>
        </div>
        <div className="grid grid-cols-1 gap-y-2 mt-12">
          <div className="grid grid-cols-3 px-8">
            <div className="text-center">SHOLAT</div>
            <div className="text-center">ADZAN</div>
            <div className="text-center">IQOMAH</div>
          </div>

          {sholatTimes.map((item) => (
            <div key={item.name} className=" px-8">
              <div
                className={`grid grid-cols-3 items-center  py-5 ${
                  item.name == currentPrayer ? "bg-[#F9F3D7]" : ""
                }`}
              >
                <div className="flex flex-row gap-5 ps-8 items-end">
                  <span className="">
                    <item.icon color="#FFCD29" size={32} />
                  </span>
                  <span className="font-semibold text-[24pt] leading-none text-[#204C36]">
                    {item.name}
                  </span>
                </div>
                <div className="text-center font-semibold text-[24pt] leading-none text-[#204C36]">
                  {item.time}
                </div>
                <div className="text-center font-semibold text-[24pt] text-[#204C36]">
                  {item.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="col-span-4 h-screen w-full bg-pola-custom">
        <div className="flex flex-col items-center justify-center">
          <div className="border-b border-[#204C36] pb-8">
            <h1 className="mt-10 text-[32pt] font-bold text-[#204C36]">
              Masjid Al Mustaqillin - AIIA
            </h1>
          </div>
          <div className="flex flex-row pt-8 gap-3 border-b border-[#d5d3d3] pb-10">
            <MapPinIcon size={28} color="#FFCD29" />
            <span className="leading-none text-[20pt]">
              Karawang, Jawa Barat
            </span>
          </div>
          <div className="mt-12">
            <span className="font-medium text-[28pt]">
              {" Menuju "}
              {nextPrayer ? nextPrayer.name : "-"}
            </span>
          </div>
          <div className="mt-5">
            <span className="font-extrabold text-[48pt]">
              {" -"}
              {`${countdown}`}
            </span>
          </div>
          <div className="text-center font-semibold mt-12 px-20 flex flex-col gap-4 bg-[#F9F8F7]">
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
