"use client";

import { useState } from "react";
import { Search, Filter, Inbox } from "lucide-react";
import { Pagination,PaginationContent,PaginationItem,PaginationPrevious,PaginationNext } from "../ui/pagination";

interface WorkOrder {
  id: string;
  technician: string;
  department: string;
  items: number;
  date: string;
  status: string;
}

export default function ReceiveReturnedItemsPage() {
  const [search, setSearch] = useState("");

  const data = [
    {
      id: "WO-001",
      technician: "Chris Lee",
      department: "Maintenance",
      items: 4,
      date: "2024-01-15",
      status: "Pending",
    },
    {
      id: "WO-002",
      technician: "Emma White",
      department: "Electrical",
      items: 6,
      date: "2024-01-15",
      status: "Pending",
    },
    {
      id: "WO-008",
      technician: "Mark Taylor",
      department: "Plumbing",
      items: 3,
      date: "2024-01-14",
      status: "Pending",
    },
    {
      id: "WO-009",
      technician: "Anna Black",
      department: "HVAC",
      items: 5,
      date: "2024-01-14",
      status: "Pending",
    },
  ];
  const returnedItemsMock = [
  { id: "TL-001", name: "Power Drill" },
  { id: "TL-002", name: "Screwdriver Set" },
  { id: "PRT-001", name: "Pipe Fittings (2 used)" },
  { id: "TL-003", name: "Safety Helmet" },
];

  const filteredData = data.filter(
    (item) =>
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.technician.toLowerCase().includes(search.toLowerCase()) ||
      item.department.toLowerCase().includes(search.toLowerCase())
  );
  const handleConfirmReceipt = (id: string, technician: string, count: number) => {
  // Remove row from table
  setWorkOrders((prev) => prev.filter((order) => order.id !== id));

  // Show notification
  setNotification({
    message: `${count} items received from ${technician}`,
    visible: true,
  });

  // Auto hide notification after 3 seconds
  setTimeout(() => {
    setNotification(null);
  }, 3000);
};

const [workOrders, setWorkOrders] = useState<WorkOrder[]>(data);
const [notification, setNotification] = useState<{
  message: string;
  visible: boolean;
} | null>(null);
const [selectedOrder, setSelectedOrder] = useState<WorkOrder | null>(null);
const [isOpen, setIsOpen] = useState(false);
const [itemConditions, setItemConditions] = useState<Record<string, string>>({});

  return (
    <div className="">

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-semibold">
          Receive Returned Items
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Accept tools and parts returned by technicians after work completion
        </p>
      </div>

      {/* Search & Filters */}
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
<br/>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 text-left">Work Order ID</th>
                <th className="px-6 py-4 text-left">Technician</th>
                <th className="px-6 py-4 text-left">Department</th>
                <th className="px-6 py-4 text-left">Items Issued</th>
                <th className="px-6 py-4 text-left">Completed Date</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {workOrders.map((order, index) => (
                <tr key={index} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4">{order.id}</td>
                  <td className="px-6 py-4">{order.technician}</td>
                  <td className="px-6 py-4">{order.department}</td>
                  <td className="px-6 py-4">{order.items}</td>
                  <td className="px-6 py-4">{order.date}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 text-xs rounded-full bg-gray-200 text-gray-700">
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
  onClick={() => {
    setSelectedOrder(order);
    setIsOpen(true);
  }}
  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition"
>
<Inbox size={16}/>  Receive
</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 text-sm text-gray-500 border-t">
                  <p>
                    Showing 1–{filteredData.length} of {data.length} results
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

      {/* Mobile Card Layout */}
      <div className="md:hidden space-y-4">
        {filteredData.map((item, index) => (
          <div
            key={index}
            className="bg-white border rounded-2xl p-4 space-y-2 shadow-sm"
          >
            <div className="flex justify-between">
              <span className="font-medium">{item.id}</span>
              <span className="px-2 py-1 text-xs rounded-full bg-gray-200 text-gray-700">
                {item.status}
              </span>
            </div>

            <div className="text-sm text-gray-600">
              <p><strong>Technician:</strong> {item.technician}</p>
              <p><strong>Department:</strong> {item.department}</p>
              <p><strong>Items:</strong> {item.items}</p>
              <p><strong>Date:</strong> {item.date}</p>
            </div>

            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl text-sm hover:bg-blue-700 transition">
            <Inbox size={16} />  Receive
            </button>
          </div>
        ))}
      </div>
{/* ================= RECEIVE MODAL ================= */}
{isOpen && selectedOrder && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 relative">

      {/* Close */}
      <button
        onClick={() => setIsOpen(false)}
        className="absolute top-4 right-4 text-gray-500"
      >
        ✕
      </button>

      <h2 className="text-lg font-semibold">
        Receive Returned Items
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Inspect and record condition of returned items
      </p>

      {/* Order Info */}
      <div className="bg-gray-50 p-4 rounded-lg text-sm mb-4 space-y-2">
        <div className="flex justify-between">
          <span>Work Order</span>
          <span>{selectedOrder.id}</span>
        </div>
        <div className="flex justify-between">
          <span>Technician</span>
          <span>{selectedOrder.technician}</span>
        </div>
      </div>

      {/* Returned Items */}
      <div className="border rounded-lg p-4 max-h-60 overflow-y-auto space-y-4">
        {returnedItemsMock.map((item) => (
          <div key={item.id} className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium">{item.name}</p>
              <p className="text-xs text-gray-500">{item.id}</p>
            </div>

            <select
              value={itemConditions[item.id] || "Good"}
              onChange={(e) =>
                setItemConditions((prev) => ({
                  ...prev,
                  [item.id]: e.target.value,
                }))
              }
              className="border rounded-lg px-3 py-1 text-sm"
            >
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Damaged">Damaged</option>
            </select>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => setIsOpen(false)}
          className="px-4 py-2 border rounded-lg"
        >
          Cancel
        </button>
<button
  onClick={() => {
    if (!selectedOrder) return;

    handleConfirmReceipt(
      selectedOrder.id,
      selectedOrder.technician,
      selectedOrder.items
    );

    setIsOpen(false);
  }}
  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-700 transition"
>
  Confirm Receipt
</button>
      </div>
    </div>
  </div>
)}
{notification && (
  <div className="fixed bottom-6 right-6 bg-white shadow-xl border rounded-xl p-4 w-80 animate-slide-in">
    <h4 className="font-semibold text-gray-800">Items Received</h4>
    <p className="text-sm text-gray-600 mt-1">
      {notification.message}
    </p>
  </div>
)}
    </div>
  );
}