"use client";

import { Bell, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-18 bg-[#f3f4f6] border-b flex items-center justify-between px-8">
      {/* Search Bar */}
      <div className="relative w-105">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search assets, work orders..."
          className="w-full bg-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm  focus:outline-none focus:ring-2 focus:ring-blue-500
                     placeholder:text-gray-500"
        />
      </div>

      {/* Notification */}
      <div className="relative cursor-pointer">
        <Bell size={22} className="text-gray-700" />

        {/* Red Badge */}
        <span className="absolute -top-2 -right-2 bg-red-500 text-white 
                         text-xs font-semibold px-1.5 py-0.5 rounded-full">
          5
        </span>
      </div>
    </header>
  );
}