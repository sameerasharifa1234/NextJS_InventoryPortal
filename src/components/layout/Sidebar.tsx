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
} from "lucide-react";

type MenuItem = {
  name: string;
  icon: React.ElementType;
  href?: string;
  children?: { name: string; href: string; icon: React.ElementType }[];
};

export default function Sidebar() {
  const pathname = usePathname();

  const [openMenu, setOpenMenu] = useState<string | null>("Inventory");

  const menus: MenuItem[] = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      href: "/dashboard",
    },
    {
      name: "Asset Management",
      icon: Boxes,
      children: [
        {
          name: "Pending Deliveries",
          href: "/asset-management/deliveries",
          icon: Truck,
        },
        {
          name: "Pending Returns",
          href: "/asset-management/returns",
          icon: RotateCcw,
        },
        {
          name: "Asset Logs",
          href: "/asset-management/logs",
          icon: FileText,
        },
      ],
    },
    {
      name: "Tools & Parts",
      icon: Wrench,
      children: [
        {
          name: "Issue to Technician",
          href: "/tools-parts/issue",
          icon: Send,
        },
        {
          name: "Receive Returned Items",
          href: "/tools-parts/receive",
          icon: Inbox,
        },
        {
          name: "Issued Item Logs",
          href: "/tools-parts/logs",
          icon: ClipboardList,
        },
      ],
    },
    {
      name: "Inventory",
      icon: Package,
      children: [
        {
          name: "Inactive Assets",
          href: "/inventory/inactive",
          icon: Archive,
        },
        {
          name: "Parts Stock",
          href: "/inventory/parts",
          icon: Boxes,
        },
        {
          name: "Damaged Items",
          href: "/inventory/damaged",
          icon: AlertTriangle,
        },
      ],
    },
    {
      name: "Notifications",
      icon: Bell,
      href: "/notifications",
    },
    {
      name: "Settings",
      icon: Settings,
      href: "/settings",
    },
  ];

  return (
    <aside className="w-70 bg-[#f3f4f6] border-r h-screen flex flex-col justify-between">
      {/* Top Section */}
      <div>
        {/* Logo */}
        <div className="p-6 flex items-center gap-3 border-b">
          <div className="bg-blue-600 text-white p-3 rounded-xl">
            <Package size={22} />
          </div>
          <div>
            <h1 className="font-semibold text-lg">Inventory</h1>
            <p className="text-sm text-gray-500">Issuer Portal</p>
          </div>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-2">
          {menus.map((menu) => {
            const isOpen = openMenu === menu.name;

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
                  onClick={() =>
                    setOpenMenu(isOpen ? null : menu.name)
                  }
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl
                    ${
                      isOpen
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

                {/* Submenu */}
                {isOpen && (
                  <div className="ml-8 mt-2 space-y-1">
                    {menu.children?.map((sub) => {
                      const active = pathname === sub.href;

                      return (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition
                            ${
                              active
                                ? "text-blue-600 font-medium"
                                : "text-gray-600 hover:text-gray-900"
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

      {/* Bottom User Section */}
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
  );
}