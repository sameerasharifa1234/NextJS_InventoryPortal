"use client";
import { useRouter } from "next/navigation"; 
import {
  Truck,
  RotateCcw,
  Send,
  Inbox,
  AlertTriangle,
  Bell,
  ArrowRight,
  Wrench,

} from "lucide-react";

type StatCard = {
  title: string;
  value: number;
  icon: React.ElementType;
  color: string;
  route?: string; 
};

export default function DashboardPage() {
  const router=useRouter();
  
const notifications = [
  {
    message: "Asset AST-008 assigned to John Doe — deliver now",
    route: "/asset-management/deliveries",
    time: "2 min ago",
    icon: Truck,
    bg: "bg-blue-100",
    color: "text-blue-600",
  },
  {
    message: "Asset AST-004 returned — inspect and store",
    route: "/asset-management/returns",
    time: "15 min ago",
    icon: RotateCcw,
    bg: "bg-yellow-100",
    color: "text-yellow-600",
  },
  {
    message: "Issue parts for Work Order WO-003",
    route: "/tools-parts/issue",
    time: "32 min ago",
    icon: Wrench,
    bg: "bg-cyan-100",
    color: "text-cyan-600",
  },
  {
    message: "Technician returned items for WO-002",
    route: "/tools-parts/receive",
    time: "1 hour ago",
    icon: Bell,
    bg: "bg-green-100",
    color: "text-green-600",
  },
  {
    message: "Low stock alert: Safety Helmets (3 remaining)",
    route: "/inventory/parts",
    time: "2 hours ago",
    icon: AlertTriangle,
    bg: "bg-red-100",
    color: "text-red-600",
  },
];
  return (
    <div className="space-y-8 px-2 sm:px-0">

      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-800">
          Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          Welcome back! Here's an overview of your inventory operations.
        </p>
      </div>

      {/* ================= STATS CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {[
          {
            title: "Pending Deliveries",
            value: 8,
            icon: Truck,
            color: "bg-orange-500",
            route: "/asset-management/deliveries"
          },
          {
            title: "Pending Returns",
            value: 5,
            icon: RotateCcw,
            color: "bg-blue-600",
            route: "/asset-management/returns"
          },
          {
            title: "Pending Tool/Part Issuance",
            value: 12,
            icon: Send,
            color: "bg-yellow-500",
            route: "/tools-parts/issue"
          },
          {
            title: "Pending Tool Returns",
            value: 7,
            icon: Inbox,
            color: "bg-blue-600",
            route: "/tools-parts/receive"
          },
          {
            title: "Low Stock Parts",
            value: 3,
            icon: AlertTriangle,
            color: "bg-red-500",
            route: "/inventory/parts"
          },
        ].map((card, index) => (
          <div
             key={index}
             onClick={() => card.route && router.push(card.route)}
             className={`bg-white rounded-2xl shadow-sm border p-6 flex justify-between items-start 
             ${card.route ? "cursor-pointer hover:shadow-md transition" : ""}`}
>
            <div>
              <p className="text-gray-500 text-sm">
                {card.title}
              </p>
              <h2 className="text-3xl font-semibold mt-3 text-gray-800">
                {card.value}
              </h2>
              <p className="text-cyan-600 text-sm mt-4 flex items-center gap-1 cursor-pointer">
                View details <ArrowRight size={16} />
              </p>
            </div>
            <div
              className={`${card.color} text-white p-4 rounded-xl`}
            >
              <card.icon size={20} />
            </div>
          </div>
        ))}
      </div>

      {/* ================= QUICK ACTIONS ================= */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-6">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

  {/* Deliver Asset */}
  <div
    onClick={() => router.push("/asset-management/deliveries")}
    className="bg-blue-600 text-white rounded-xl p-6 cursor-pointer 
               hover:bg-sky-500 transition duration-300"
  >
    <Truck size={22} />
    <h3 className="mt-4 font-semibold">
      Deliver Asset
    </h3>
    <p className="text-sm mt-2 opacity-90">
      Process asset delivery to assigned user
    </p>
  </div>

  {/* Receive Returned Asset */}
  <div
    onClick={() => router.push("/asset-management/returns")}
    className="bg-gray-100 rounded-xl p-6 cursor-pointer 
               hover:bg-teal-500 hover:text-white transition duration-300"
  >
    <RotateCcw size={22} className="text-cyan-600 group-hover:text-white" />
    <h3 className="mt-4 font-semibold">
      Receive Returned Asset
    </h3>
    <p className="text-sm mt-2">
      Accept and inspect returned assets
    </p>
  </div>

  {/* Issue Tools & Parts */}
  <div
    onClick={() => router.push("/tools-parts/issue")}
    className="bg-gray-100 rounded-xl p-6 cursor-pointer 
               hover:bg-teal-500 hover:text-white transition duration-300"
  >
    <Send size={22} className="text-cyan-600" />
    <h3 className="mt-4 font-semibold">
      Issue Tools & Parts
    </h3>
    <p className="text-sm mt-2">
      Issue items for work orders
    </p>
  </div>

</div>
      </div>

      {/* ================= 2 COLUMN SECTION ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
<div className="bg-white border rounded-2xl shadow-sm">
  {/* Header */}
  <div className="flex justify-between items-center p-6 border-b">
    <div className="flex items-center gap-3">
      <Bell className="text-cyan-600" size={20} />
      <h2 className="text-lg font-semibold">
        Recent Notifications
      </h2>
      <span className="bg-gray-200 text-sm px-3 py-1 rounded-full">
        {notifications.length}
      </span>
    </div>

    <button
      onClick={() => router.push("/notifications")}
      className="text-cyan-600 px-3 py-1 rounded-lg flex items-center gap-1 
                 transition-all duration-300
                 hover:bg-cyan-600 hover:text-white"
    >
      View All <ArrowRight size={16} />
    </button>
  </div>
  <div className="divide-y">
  {notifications.map((item, i) => {
    const Icon = item.icon;   // ✅ Inside map

    return (
      <div
        key={i}
        className="p-4 flex justify-between items-center hover:bg-gray-50 transition"
      >
        {/* Left Section */}
        <div className="flex items-start gap-4">
          
          {/* Icon Box */}
          <div className={`p-3 rounded-xl ${item.bg}`}>
            <Icon size={18} className={item.color} />
          </div>

          {/* Message */}
          <div>
            <p className="text-sm text-gray-800">
              {item.message}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {item.time}
            </p>
          </div>
        </div>

        {/* View Button */}
        <button
          onClick={() => router.push(item.route)}
          className="border border-gray-300 px-4 py-1 rounded-lg text-sm 
                     hover:bg-cyan-600 hover:text-white hover:border-cyan-600 
                     transition"
        >
          View
        </button>
      </div>
    );
  })}
</div>
</div>
  

        {/* Pending Deliveries */}
        <div className="bg-white border rounded-2xl shadow-sm">
          <div className="flex justify-between items-center p-6 border-b">
            <h2 className="text-lg font-semibold">
              Pending Asset Deliveries
            </h2>
<button
  onClick={() => router.push("/asset-management/deliveries")}
  className="text-cyan-600 border border-transparent 
             px-3 py-1 rounded-lg
             flex items-center gap-1
             transition-all duration-300
             hover:bg-cyan-600 hover:text-white hover:border-cyan-600"
>
  View All <ArrowRight size={16} />
</button>
          </div>

        <div className="overflow-x-auto">
          <table className="min-w-175 w-full text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4 text-left">Asset ID</th>
                <th className="p-4 text-left">Asset Name</th>
                <th className="p-4 text-left">Assigned User</th>
                <th className="p-4 text-left">Location</th>
                <th className="p-4 text-left">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {[
                ["AST-008", "Dell Laptop XPS 15", "John Doe", "Building A, Floor 2"],
                ["AST-012", 'HP Monitor 27"', "Jane Smith", "Building B, Floor 1"],
                ["AST-015", "Cisco IP Phone", "Mike Wilson", "Building A, Floor 3"],
              ].map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className="p-4">
                      {cell}
                    </td>
                  ))}
                  <td className="p-4">
                    <button
  onClick={() => router.push("/asset-management/deliveries")}
  className="border border-cyan-600 text-cyan-600 px-4 py-1 rounded-lg hover:bg-cyan-600 hover:text-white transition"
>
  Deliver
</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </div>
      {/* ================= TOOL ISSUANCE & RETURNS ================= */}
<div className="grid grid-cols-2 gap-6">

  {/* Pending Tool/Part Issuance */}
  <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
    <div className="flex justify-between items-center p-6 border-b">
      <h2 className="text-lg font-semibold">
        Pending Tool/Part Issuance
      </h2>
    
      <button
  onClick={() => router.push("/tools-parts/issue")}
  className="text-cyan-600 border border-transparent 
             px-3 py-1 rounded-lg
             flex items-center gap-1
             transition-all duration-300
             hover:bg-cyan-600 hover:text-white hover:border-cyan-600"
>
  View All <ArrowRight size={16} />
</button>
    </div>
    <div className="overflow-x-auto">
    <table className="min-w-175 w-full text-sm">
      <thead className="bg-gray-50 text-gray-500">
        <tr>
          <th className="p-4 text-left">Work Order ID</th>
          <th className="p-4 text-left">Technician</th>
          <th className="p-4 text-left">Items Count</th>
          <th className="p-4 text-left">Status</th>
          <th className="p-4 text-left">Action</th>
        </tr>
      </thead>

      <tbody className="divide-y">
        <tr>
          <td className="p-4">WO-003</td>
          <td className="p-4">Alex Johnson</td>
          <td className="p-4">5</td>
          <td className="p-4">
            <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full">
              Urgent
            </span>
          </td>
          <td className="p-4">
              <button
  onClick={() => router.push("/tools-parts/issue")}
  className="border border-cyan-600 text-cyan-600 px-4 py-1 rounded-lg hover:bg-cyan-600 hover:text-white transition"
>
  Issue Items
</button>
          </td>
        </tr>

        <tr>
          <td className="p-4">WO-004</td>
          <td className="p-4">Sarah Davis</td>
          <td className="p-4">3</td>
          <td className="p-4">
            <span className="bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full">
              Pending
            </span>
          </td>
          <td className="p-4">
              <button
  onClick={() => router.push("/tools-parts/issue")}
  className="border border-cyan-600 text-cyan-600 px-4 py-1 rounded-lg hover:bg-cyan-600 hover:text-white transition"
>
Issue Items
</button>
          </td>
        </tr>

        <tr>
          <td className="p-4">WO-005</td>
          <td className="p-4">Tom Brown</td>
          <td className="p-4">8</td>
          <td className="p-4">
            <span className="bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full">
              Pending
            </span>
          </td>
          <td className="p-4">
              <button
  onClick={() => router.push("/tools-parts/issue")}
  className="border border-cyan-600 text-cyan-600 px-4 py-1 rounded-lg hover:bg-cyan-600 hover:text-white transition"
>
Issue Items
</button>
          </td>
        </tr>
      </tbody>
    </table>
    </div>
  </div>

  {/* Pending Tool Returns */}
  <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
    <div className="flex justify-between items-center p-6 border-b">
      <h2 className="text-lg font-semibold">
        Pending Tool Returns
      </h2>
      <button
  onClick={() => router.push("/tools-parts/receive")}
  className="text-cyan-600 border border-transparent 
             px-3 py-1 rounded-lg
             flex items-center gap-1
             transition-all duration-300
             hover:bg-cyan-600 hover:text-white hover:border-cyan-600"
>
  View All <ArrowRight size={16} />
</button>
    </div>

    <div className="overflow-x-auto">
    <table className="min-w-175 w-full text-sm">
      <thead className="bg-gray-50 text-gray-500">
        <tr>
          <th className="p-4 text-left">Work Order ID</th>
          <th className="p-4 text-left">Technician</th>
          <th className="p-4 text-left">Items Issued</th>
          <th className="p-4 text-left">Status</th>
          <th className="p-4 text-left">Action</th>
        </tr>
      </thead>

      <tbody className="divide-y">
        <tr>
          <td className="p-4">WO-001</td>
          <td className="p-4">Chris Lee</td>
          <td className="p-4">4</td>
          <td className="p-4">
            <span className="bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full">
              Pending
            </span>
          </td>
          <td className="p-4">
              <button
  onClick={() => router.push("/tools-parts/receive")}
  className="border border-cyan-600 text-cyan-600 px-4 py-1 rounded-lg hover:bg-cyan-600 hover:text-white transition"
>
Receive Return
</button>
          </td>
        </tr>

        <tr>
          <td className="p-4">WO-002</td>
          <td className="p-4">Emma White</td>
          <td className="p-4">6</td>
          <td className="p-4">
            <span className="bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full">
              Pending
            </span>
          </td>
          <td className="p-4">
               <button
  onClick={() => router.push("/tools-parts/receive")}
  className="border border-cyan-600 text-cyan-600 px-4 py-1 rounded-lg hover:bg-cyan-600 hover:text-white transition"
>
Receive Return
</button>
          </td>
        </tr>
      </tbody>
    </table>
    </div>
  </div>
</div>
    </div>
  );
}