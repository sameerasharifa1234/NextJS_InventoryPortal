"use client";
import { useState } from "react";
import { Search, Send, Filter,X } from "lucide-react";
import { Pagination,PaginationContent,PaginationItem,PaginationPrevious,PaginationNext } from "../ui/pagination";

export default function IssueToTechnicianPage() { 

const items = [
  { id: 1, name: "Power Drill", qty: 1 },
  { id: 2, name: "Screwdriver Set", qty: 1 },
  { id: 3, name: "Safety Helmet", qty: 2 },
  { id: 4, name: "Pipe Fittings", qty: 5 },
  { id: 5, name: "Electrical Tape", qty: 3 },
];

const openModal = (order: any) => {
  setSelectedOrder(order);
  setSelectedItems([]);
  setIsOpen(true);
};

const toggleItem = (id: number) => {
  setSelectedItems((prev) =>
    prev.includes(id)
      ? prev.filter((item) => item !== id)
      : [...prev, id]
  );
};
const handleIssueItems = () => {
  if (!selectedOrder) return;

  // Show notification
  setNotification(
    `${selectedItems.length} items issued to ${selectedOrder.tech} for ${selectedOrder.id}`
  );

  // Remove work order from table
  setWorkOrderList((prev) =>
    prev.filter((order) => order.id !== selectedOrder.id)
  );

  // Close modal
  setIsOpen(false);

  // Auto hide notification after 3 seconds
  setTimeout(() => {
    setNotification(null);
  }, 3000);
};
  const workOrders = [
    {
      id: "WO-003",
      tech: "Alex Johnson",
      dept: "Maintenance",
      count: 5,
      date: "2024-01-15",
      status: "Urgent",
    },
    {
      id: "WO-004",
      tech: "Sarah Davis",
      dept: "Electrical",
      count: 3,
      date: "2024-01-15",
      status: "Pending",
    },
    {
      id: "WO-005",
      tech: "Tom Brown",
      dept: "Plumbing",
      count: 8,
      date: "2024-01-14",
      status: "Pending",
    },
    {
      id: "WO-006",
      tech: "Mike Wilson",
      dept: "HVAC",
      count: 4,
      date: "2024-01-14",
      status: "Pending",
    },
    {
      id: "WO-007",
      tech: "Lisa Green",
      dept: "Maintenance",
      count: 2,
      date: "2024-01-13",
      status: "Pending",
    },
  ];
   const [isOpen, setIsOpen] = useState(false);
const [selectedOrder, setSelectedOrder] = useState<any>(null);
const [selectedItems, setSelectedItems] = useState<number[]>([]);

const [workOrderList, setWorkOrderList] = useState(workOrders);
const [notification, setNotification] = useState<string | null>(null);

  const statusBadge = (status: string) => {
    return status === "Urgent"
      ? "bg-red-500 text-white"
      : "bg-gray-200 text-gray-700";
  };

  return (
    <div className="bg-white-50 min-h-screen">

      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold">
          Issue to Technician
        </h1>
        <p className="text-gray-500 mt-1 text-sm sm:text-base">
          Issue tools and parts for work orders
        </p>
      </div>

      {/* Search & Filter */}
      

<div className="flex items-center gap-3 mt-6">

  {/* Search */}
  <div className="relative w-80">
    <Search
      size={16}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
    />
    <input
      placeholder="Search..."
      className="w-full bg-white border border-gray-300 
                 rounded-xl pl-9 pr-4 py-2 text-sm
                 focus:outline-none focus:ring-2 focus:ring-teal-500"
    />
  </div>

  {/* Filter Button */}
  <button
    className="flex items-center gap-2 border border-gray-300 
               bg-white rounded-xl px-4 py-2 text-sm font-medium 
               text-gray-700 transition-all duration-300
               hover:bg-teal-600 hover:text-white hover:border-teal-600"
  >
    <Filter size={16} />
    Filters
  </button>

</div>

      {/* Desktop Table */}
      <div className="hidden md:block mt-6 bg-white rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 text-left">Work Order ID</th>
                <th className="px-6 py-4 text-left">Technician</th>
                <th className="px-6 py-4 text-left">Department</th>
                <th className="px-6 py-4 text-left">Items Count</th>
                <th className="px-6 py-4 text-left">Request Date</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {workOrderList.map((order, i) => (
                <tr key={i} className="border-t hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-medium">{order.id}</td>
                  <td className="px-6 py-4">{order.tech}</td>
                  <td className="px-6 py-4">{order.dept}</td>
                  <td className="px-6 py-4">{order.count}</td>
                  <td className="px-6 py-4">{order.date}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadge(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
  onClick={() => openModal(order)}
  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition flex items-center gap-2"
>
                      <Send size={14} /> Issue Items
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      
 <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 text-sm text-gray-500 border-t">
                  <p>
                    Showing 1–5 of 5 results
                  </p>
                   <Pagination className="mx-0 w-auto justify-end">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
        
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
                </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden mt-6 space-y-4">
        {workOrderList.map((order, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl border p-4 shadow-sm"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold">{order.id}</p>
                <p className="text-sm text-gray-500">{order.tech}</p>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadge(
                  order.status
                )}`}
              >
                {order.status}
              </span>
            </div>

            <div className="mt-3 text-sm text-gray-600 space-y-1">
              <p><span className="font-medium">Department:</span> {order.dept}</p>
              <p><span className="font-medium">Items:</span> {order.count}</p>
              <p><span className="font-medium">Date:</span> {order.date}</p>
            </div>
            <button
  onClick={() => openModal(order)}
  className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl text-sm hover:bg-blue-700 transition flex items-center justify-center gap-2"
>
              <Send size={14} /> Issue Items
            </button>
          </div>
        ))}
      </div>
      {/* ================= ISSUE ITEMS MODAL ================= */}
{isOpen && selectedOrder && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-8 relative">

      {/* Close Button */}
      <button
        onClick={() => setIsOpen(false)}
        className="absolute top-5 right-5 text-gray-400 hover:text-black"
      >
        <X size={20} />
      </button>

      <h2 className="text-xl font-semibold">
        Issue Tools & Parts
      </h2>
      <p className="text-gray-500 text-sm mt-1 mb-6">
        Select items to issue to the technician
      </p>

      {/* Work Order Details */}
      <div className="bg-gray-50 rounded-xl p-4 mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-gray-500">Work Order</span>
          <span className="font-medium">{selectedOrder.id}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-gray-500">Technician</span>
          <span className="font-medium">{selectedOrder.tech}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Department</span>
          <span className="font-medium">{selectedOrder.dept}</span>
        </div>
      </div>

      {/* Items */}
      <div className="border rounded-xl max-h-64 overflow-y-auto mb-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center px-4 py-3 border-b last:border-none"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={selectedItems.includes(item.id)}
                onChange={() => toggleItem(item.id)}
                className="w-4 h-4"
              />
              <span>{item.name}</span>
            </div>
            <span className="text-gray-500 text-sm">
              Qty: {item.qty}
            </span>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-4">
        <button
          onClick={() => setIsOpen(false)}
          className="px-6 py-2 border rounded-lg hover:bg-gray-100"
        >
          Cancel
        </button>

        <button
          onClick={handleIssueItems}
          disabled={selectedItems.length === 0}
          className={`px-6 py-2 rounded-lg text-white ${
            selectedItems.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          Issue Selected Items
        </button>
      </div>
    </div>
  </div>
)}
{/* ================= NOTIFICATION ================= */}
{notification && (
  <div className="fixed bottom-6 right-6 bg-white border shadow-lg rounded-xl p-5 w-80 animate-slide-in">
    <h3 className="font-semibold mb-1">Items Issued</h3>
    <p className="text-sm text-gray-600">{notification}</p>
  </div>
)}
    </div>
  );
}