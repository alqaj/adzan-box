"use client";
import React, { useState } from "react";
import { Home, Users, Settings, Send } from "lucide-react";

export default function App() {
  const [activeMenu, setActiveMenu] = useState("Pengaturan");

  const menuItems = [
    { name: "Pengaturan", icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-6 text-2xl font-bold ">Admin Panel</div>
        <nav className="mt-6 px-4">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveMenu(item.name)}
              className={`flex items-center w-full p-3 my-1 text-left rounded-lg hover:bg-gray-200 ${
                activeMenu === item.name ? "bg-gray-200 font-semibold" : ""
              }`}
            >
              {item.icon}
              <span className="ml-3">{item.name}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="h-20 bg-white shadow-md flex items-center px-6 justify-between z-20">
          <h1 className="text-xl font-semibold">{activeMenu}</h1>
          <div className="flex items-center space-x-4">
            <button className="btn-primary inline-flex items-center gap-2">
              <Send size={18} />
              Simpan
            </button>
          </div>
        </header>

        {/* Content area */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="bg-white rounded-lg shadow mb-3">
            <h2 className="text-lg font-semibold px-6 py-3 border-gray-200 border-b">
              Informasi Masjid
            </h2>
            <div className="p-6">
              <div className="flex flex-col gap-2">
                <div className="grid grid-cols-3 items-center gap-4">
                  <label className="label text-lg text-right">
                    Nama Masjid
                  </label>
                  <input type="text" className="form-control col-span-2" />
                </div>
                <div className="grid grid-cols-3 items-center gap-4">
                  <label className="label text-lg text-right">Alamat</label>
                  <input type="text" className="form-control col-span-2" />
                </div>
                <div className="grid grid-cols-3 items-center gap-4">
                  <label className="label text-lg text-right">
                    Pin Lokasi (Lat,Long)
                  </label>
                  <input type="text" className="form-control" />
                  <input type="text" className="form-control" />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow mb-3">
            <h2 className="text-lg font-semibold px-6 py-3 border-gray-200 border-b">
              Adzan & Iqomah
            </h2>
            <div className="p-6">
              <table className="table">
                <thead>
                  <tr>
                    <th>Nama Sholat</th>
                    <th>Jeda Iqomah (menit)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Subuh</td>
                    <td>
                      <input
                        className="form-control"
                        type="number"
                        onInput={(e) => {
                          const value = parseInt(e.target.value);
                          if (value > 10) e.target.value = 10;
                          if (value < 1) e.target.value = 1;
                        }}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>Dhuhur</td>
                    <td>
                      <input
                        className="form-control"
                        type="number"
                        onInput={(e) => {
                          const value = parseInt(e.target.value);
                          if (value > 10) e.target.value = 10;
                          if (value < 1) e.target.value = 1;
                        }}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>Ashar</td>
                    <td>
                      <input
                        className="form-control"
                        type="number"
                        onInput={(e) => {
                          const value = parseInt(e.target.value);
                          if (value > 10) e.target.value = 10;
                          if (value < 1) e.target.value = 1;
                        }}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>Maghrib</td>
                    <td>
                      <input
                        className="form-control"
                        type="number"
                        onInput={(e) => {
                          const value = parseInt(e.target.value);
                          if (value > 10) e.target.value = 10;
                          if (value < 1) e.target.value = 1;
                        }}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>Isya</td>
                    <td>
                      <input
                        className="form-control"
                        type="number"
                        onInput={(e) => {
                          const value = parseInt(e.target.value);
                          if (value > 10) e.target.value = 10;
                          if (value < 1) e.target.value = 1;
                        }}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>Durasi Adzan</td>
                    <td>
                      <input
                        className="form-control"
                        type="number"
                        onInput={(e) => {
                          const value = parseInt(e.target.value);
                          if (value > 10) e.target.value = 10;
                          if (value < 1) e.target.value = 1;
                        }}
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="flex justify-center"></div>
        </main>
      </div>
    </div>
  );
}
