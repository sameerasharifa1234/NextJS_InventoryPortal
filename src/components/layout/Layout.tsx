"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Boxes,
  Truck,
  RotateCcw,
  FileText,
  Wrench,
  Send,
  Inbox,
  ClipboardList,
  Package,
  Archive,
  AlertTriangle,
  Bell,
  Settings,
  ChevronDown,
  Search,
  Menu,
  X,
} from "lucide-react";

type MenuItem = {
  name: string;
  icon: React.ElementType;
  href?: string;
  children?: { name: string; href: string; icon: React.ElementType }[];
};

type Props = {
  children: React.ReactNode;
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menus: MenuItem[] = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    {
      name: "Asset Management",
      icon: Boxes,
      children: [
        { name: "Pending Deliveries", href: "/asset-management/deliveries", icon: Truck },
        { name: "Pending Returns", href: "/asset-management/returns", icon: RotateCcw },
        { name: "Asset Logs", href: "/asset-management/logs", icon: FileText },
      ],
    },
    {
      name: "Tools & Parts",
      icon: Wrench,
      children: [
        { name: "Issue to Technician", href: "/tools-parts/issue", icon: Send },
        { name: "Receive Returned Items", href: "/tools-parts/receive", icon: Inbox },
        { name: "Issued Item Logs", href: "/tools-parts/logs", icon: ClipboardList },
      ],
    },
    {
      name: "Inventory",
      icon: Package,
      children: [
        { name: "Inactive Assets", href: "/inventory/inactive", icon: Archive },
        { name: "Parts Stock", href: "/inventory/parts", icon: Boxes },
        { name: "Damaged Items", href: "/inventory/damaged", icon: AlertTriangle },
      ],
    },
    { name: "Notifications", icon: Bell, href: "/notifications" },
    { name: "Settings", icon: Settings, href: "/settings" },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* ================= MOBILE OVERLAY ================= */}
    {sidebarOpen && (
      <div
        className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        onClick={() => setSidebarOpen(false)}
      />
    )}
<aside
  className={`
    fixed lg:static top-0 left-0 z-50 h-full
    w-72 bg-white border-r border-gray-200
    flex flex-col justify-between
    transform transition-transform duration-300 ease-in-out
    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
    lg:translate-x-0
  `}
>
      {/* ================= SIDEBAR ================= */}
      {/* <aside className="w-70 bg-white border-r border-gray-200 flex flex-col justify-between"> */}
        <div>
          {/* Logo */}
          <div className="h-20 px-6 flex items-center gap-3 border-b border-gray-200">
            <div className="bg-blue-600 text-white p-3 rounded-xl">
              <Package size={22} />
            </div>
            <div>
              <h1 className="font-semibold text-lg">Inventory</h1>
              <p className="text-sm text-gray-500">Issuer Portal</p>
            </div>
          </div>
          {/* Mobile Close Button */}
          <button
  onClick={() => setSidebarOpen(false)}
  className="absolute top-5 right-5 lg:hidden text-gray-600"
>
  <X size={20} />
</button>
          {/* Menu */}
          <nav className="p-4 space-y-2">
            {menus.map((menu) => {
              const isChildActive =
  menu.children?.some((sub) => pathname.startsWith(sub.href)) ?? false;

const isOpen = openMenu === menu.name || isChildActive;
              if (menu.href) {
                const active = pathname === menu.href;

                return (
                  <Link
                    key={menu.name}
                    href={menu.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                      ${
                        active
                          ? "bg-blue-600 text-white"
                          : "text-gray-700 hover:bg-gray-200"
                      }`}
                  >
                    <menu.icon size={20} />
                    <span className="font-medium">{menu.name}</span>
                  </Link>
                );
              }

              return (
                <div key={menu.name}>
                  <button
                    onClick={() => setOpenMenu(isOpen ? null : menu.name)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl
                      ${
                        isChildActive
                            ? "bg-blue-100 text-blue-600"
                            : isOpen
                            ? "bg-gray-200 text-gray-900"
                            : "text-gray-700 hover:bg-gray-200"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <menu.icon size={20} />
                      <span className="font-medium">{menu.name}</span>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="ml-8 mt-2 space-y-1">
                      {menu.children?.map((sub) => {
                        // const active = pathname === sub.href;
                        const active = pathname.startsWith(sub.href);
                        return (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition
                              ${
  
                                active
                                ? "bg-blue-600 text-white font-medium"
                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                              }`}
                          >
                            <sub.icon size={16} />
                            {sub.name}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* User */}
        <div className="p-6 border-t flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
            JD
          </div>
          <div>
            <p className="font-medium">John Doe</p>
            <p className="text-sm text-gray-500">Inventory Issuer</p>
          </div>
        </div>
      </aside>

      {/* ================= MAIN SECTION ================= */}
      <div className="flex-1 flex flex-col bg-white">
        {/* NAVBAR */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-8">

  {/* LEFT SIDE */}
  <div className="flex items-center gap-4 w-full max-w-xl">

    {/* Hamburger - Mobile Only */}
    <button
      onClick={() => setSidebarOpen(true)}
      className="lg:hidden text-gray-700"
    >
      <Menu size={24} />
    </button>

    {/* Search */}
    <div className="relative w-full">
      <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        placeholder="Search assets, work orders..."
        className="w-full bg-gray-100 rounded-xl py-2.5 pl-10 pr-4 text-sm 
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  </div>

  {/* RIGHT SIDE */}
  <div className="relative cursor-pointer">
    <Bell size={22} className="text-gray-700" />
    <span className="absolute -top-2 -right-2 bg-red-500 text-white 
                     text-xs font-semibold px-1.5 py-0.5 rounded-full">
      5
    </span>
  </div>
</header>
        {/* PAGE CONTENT */}
        <main className="flex-1 bg-white p-4 sm:p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
} 
