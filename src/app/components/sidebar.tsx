"use client";

import { useState } from "react";
import Link from "next/link";

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  const menu = [
    { label: "Dashboard", url: "/dashboard", icon: "M4 6a2 2..." },
    { label: "Data Siswa", url: "/siswa", icon: "M12 4.354..." },
    { label: "Pembayaran", url: "/pembayaran", icon: "M17 9V7..." },
    { label: "Tunggakan", url: "/tunggakan", icon: "M12 8v4..." },
    { label: "Laporan", url: "/laporan", icon: "M9 17v-2..." },
    { label: "Notifikasi", url: "/notifikasi", icon: "M15 17h5..." },
  ];

  return (
    <div
      className={`h-screen fixed bg-white shadow-xl flex flex-col transition-all duration-300 ease-in-out z-50 ${
        open ? "w-64" : "w-20"
      }`}
    >

      {/* Branding */}
      <div className="px-4 py-3 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-2 rounded-lg shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3..."
              />
            </svg>
          </div>
          {open && (
            <div>
              <span className="text-xl font-bold text-gray-800">Admin</span>
              <p className="text-xs text-gray-500 mt-0.5">SMK Taruna Bhakti</p>
            </div>
          )}
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {menu.map((item, idx) => (
          <Link
            key={idx}
            href={item.url}
            className={`flex items-center px-3 py-2.5 text-sm rounded-lg transition-all duration-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
            </svg>
            {open && <span className="ml-3 whitespace-nowrap">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center">
          <div className="h-9 w-9 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-blue-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          {open && (
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">Admin</p>
              <button className="text-xs text-gray-500 hover:text-gray-700 flex items-center mt-1 transition-colors duration-200">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3 w-3 mr-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
