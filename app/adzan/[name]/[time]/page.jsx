"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { ClockIcon } from "lucide-react";

function getCurrentTimeHHMM() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function getRemainingSeconds(targetTimestamp) {
  const now = new Date().getTime();
  const diff = Math.max(0, Math.floor((targetTimestamp - now) / 1000));
  return diff;
}

export default function AdzanPage() {
  const router = useRouter();
  const params = useParams(); // ambil parameter [name]
  const sholatName = params?.name || "-";
  const [time, setTime] = useState(getCurrentTimeHHMM());
  const sholatTime = params?.time || time;
  const sholatDate = new Date();

  const [hours, minutes] = sholatTime.split(".").map(Number);
  sholatDate.setHours(hours);
  sholatDate.setMinutes(minutes);
  sholatDate.setSeconds(0);
  sholatDate.setMilliseconds(0);

  const targetTimestamp = sholatDate.getTime() + 2 * 60 * 1000; // +2 menit
  const [remaining, setRemaining] = useState(
    getRemainingSeconds(targetTimestamp)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getCurrentTimeHHMM());
      const rem = getRemainingSeconds(targetTimestamp);
      setRemaining(rem);
      if (rem <= 0) {
        router.push("/theme6");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [router, targetTimestamp]);

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#022210] bg-repeat">
      <h1 className="text-4xl text-white">Waktunya Adzan</h1>
      <h1 className="text-8xl mt-1 text-[#FFCD29] font-bold uppercase">
        {sholatName}
      </h1>
      <div className="mt-5 flex flex-row items-center gap-4 border border-white rounded-full p-2">
        <span>
          <ClockIcon size={38} color="white" />
        </span>
        <span className="leading-none text-4xl text-white">{time}</span>
      </div>
    </div>
  );
}
