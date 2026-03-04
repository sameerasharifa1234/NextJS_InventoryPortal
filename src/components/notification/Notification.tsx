"use client";

import { useState } from "react";
import {
  Truck,
  RotateCcw,
  Wrench,
  AlertTriangle,
  Check,
} from "lucide-react";
import { useRouter } from "next/navigation";

type Category = "All" | "Unread" | "Alerts" | "Deliveries";

interface NotificationItem {
  id: number;
  title: string;
  description: string;
  time: string;
  category: Category;
  unread: boolean;
}

const notificationsData: NotificationItem[] = [
  {
    id: 1,
    title: "New Asset Assignment",
    description: "Asset AST-008 assigned to John Doe — deliver now",
    time: "2024-01-15 10:30",
    category: "Deliveries",
    unread: true,
  },
  {
    id: 2,
    title: "Asset Return Pending",
    description: "Asset AST-004 returned — inspect and store",
    time: "2024-01-15 09:15",
    category: "Deliveries",
    unread: true,
  },
  {
    id: 3,
    title: "Work Order Request",
    description: "Issue parts for Work Order WO-003",
    time: "2024-01-15 08:45",
    category: "Alerts",
    unread: true,
  },
  {
    id: 4,
    title: "Tools Return",
    description: "Technician returned items for WO-002",
    time: "2024-01-14 16:00",
    category: "Deliveries",
    unread: false,
  },
  {
    id: 5,
    title: "Low Stock Alert",
    description: "Safety Helmets stock below minimum (3 remaining)",
    time: "2024-01-14 14:30",
    category: "Alerts",
    unread: true,
  },
  {
    id: 6,
    title: "Urgent Work Order",
    description: "Issue parts for Work Order WO-004 (URGENT)",
    time: "2024-01-13 15:30",
    category: "Alerts",
    unread: false,
  },
];

export default function NotificationsPage() {
  
  const router=useRouter();
  const [activeTab, setActiveTab] = useState<Category>("All");
  const [notifications, setNotifications] =
  useState(notificationsData);
const hasUnread = notifications.some((n) => n.unread);

  const filteredNotifications = notifications.filter((n) => {
  if (activeTab === "All") return true;

  if (activeTab === "Unread") return n.unread;

  // 👇 Only show unread items in Alerts & Deliveries tabs
  if (activeTab === "Alerts" || activeTab === "Deliveries") {
    return n.category === activeTab && n.unread;
  }

  return false;
});
  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, unread: false }))
    );
    setActiveTab("All");
  };

  const getIcon = (title: string) => {
    if (title.includes("Assignment")) return <Truck size={18} />;
    if (title.includes("Return")) return <RotateCcw size={18} />;
    if (title.includes("Work")) return <Wrench size={18} />;
    if (title.includes("Stock")) return <AlertTriangle size={18} />;
    return <Truck size={18} />;
  };
  const tabCount = (tab: Category) => {
  if (tab === "All") return notifications.length;

  if (tab === "Unread") {
    return notifications.filter((n) => n.unread).length;
  }

  // 👇 Only count unread inside Alerts & Deliveries
  if (tab === "Alerts" || tab === "Deliveries") {
    return notifications.filter(
      (n) => n.category === tab && n.unread
    ).length;
  }

  return 0;
};
const handleView = (item: NotificationItem) => {
  if (item.title === "New Asset Assignment") {
    router.push("/asset-management/deliveries");
  } 
  else if (item.title === "Asset Return Pending") {
    router.push("/asset-management/returns");
  } 
  else if(item.title === "Work Order Request" ){
    router.push("/tools-parts/issue");
  }
  else if(item.title === "Tools Return" ){
    router.push("/tools-parts/receive");
  }
  else if(item.title === "Low Stock Alert" ){
    router.push("/inventory/parts");
  }
   else if(item.title === "Urgent Work Order" ){
    router.push("/tools-parts/issue");
  }
  else {
    router.push("/");
  }
};

  return (
    <div className=" bg-white-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Notifications
          </h1>
          <p className="text-sm text-gray-500">
            Stay updated with all inventory activities
          </p>
        </div>

       
        <button
  onClick={markAllAsRead}
  disabled={!hasUnread}
  className={`flex items-center gap-2 border px-4 py-2 rounded-lg transition 
    ${
      hasUnread
        ? "bg-white hover:bg-gray-100"
        : "bg-gray-100 text-gray-400 cursor-not-allowed"
    }`}
>
  <Check size={16} />
  Mark all as read
</button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {(["All", "Unread", "Alerts", "Deliveries"] as Category[]).map(
          (tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-white border text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab} ({tabCount(tab)})
            </button>
          )
        )}
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-xl shadow-sm border divide-y">
        {filteredNotifications.map((item) => (
          <div
            key={item.id}
            className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 transition ${
              item.unread ? "bg-blue-50/40" : ""
            }`}
          >
            {/* Left */}
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-gray-100 rounded-lg">
                {getIcon(item.title)}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-gray-800">
                    {item.title}
                  </h3>
                  {item.unread && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  )}
                </div>
                <p className="text-sm text-gray-600">
                  {item.description}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {item.time}
                </p>
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 self-start sm:self-center">
<button
  onClick={() => handleView(item)}
  className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700 transition"
>
  View
</button>
            </div>
          </div>
        ))}

        {filteredNotifications.length === 0 && (
          <div className="p-6 text-center text-gray-500 text-sm">
            No notifications found.
          </div>
        )}
      </div>
    </div>
  );
}