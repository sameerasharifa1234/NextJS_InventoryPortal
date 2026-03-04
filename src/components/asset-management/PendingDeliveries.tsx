"use client";

import { Search, Filter, Truck } from "lucide-react";
import { useState } from "react";
import { Pagination, PaginationContent, PaginationItem, PaginationPrevious, PaginationNext } from "@/components/ui/pagination";
export default function PendingDeliveries() {
const [toast, setToast] = useState<any>(null);
  const [selectedAsset, setSelectedAsset] = useState<any>(null);
  const [data,setData] = useState([
    {
      id: "AST-008",
      name: "Dell Laptop XPS 15",
      user: "John Doe",
      location: "Building A, Floor 2",
      date: "2024-01-15",
      status: "Pending",
    },
    {
      id: "AST-012",
      name: 'HP Monitor 27"',
      user: "Jane Smith",
      location: "Building B, Floor 1",
      date: "2024-01-15",
      status: "Pending",
    },
    {
      id: "AST-015",
      name: "Cisco IP Phone",
      user: "Mike Wilson",
      location: "Building A, Floor 3",
      date: "2024-01-14",
      status: "Urgent",
    },
    {
      id: "AST-018",
      name: "Logitech Webcam C920",
      user: "Sarah Davis",
      location: "Building C, Floor 1",
      date: "2024-01-14",
      status: "Pending",
    },
    {
      id: "AST-021",
      name: "Apple Magic Keyboard",
      user: "Tom Brown",
      location: "Building A, Floor 2",
      date: "2024-01-13",
      status: "Pending",
    },
   ]);


  const statusBadge = (status: string) => {
    return status === "Urgent"
      ? "bg-red-100 text-red-600"
      : "bg-gray-200 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-white-50">

      {/* Page Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-semibold">
          Pending Deliveries
        </h2>
        <p className="text-gray-500 mt-1 text-sm sm:text-base">
          Assets assigned to users awaiting delivery
        </p>
      </div>

      {/* Search + Filter */}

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

      {/* ================= Desktop Table ================= */}
      <div className="hidden md:block bg-white rounded-2xl shadow-sm border mt-6 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4">Asset ID</th>
                <th className="p-4">Asset Name</th>
                <th className="p-4">Assigned User</th>
                <th className="p-4">Location</th>
                <th className="p-4">Assigned Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr
                  key={item.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium">{item.id}</td>
                  <td className="p-4">{item.name}</td>
                  <td className="p-4">{item.user}</td>
                  <td className="p-4">{item.location}</td>
                  <td className="p-4">{item.date}</td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadge(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
  onClick={() => setSelectedAsset(item)}
  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-700 transition"
>
<Truck size={16}/> Deliver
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

      {/* ================= Mobile Cards ================= */}
      <div className="md:hidden mt-6 space-y-4">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border p-4 shadow-sm"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-500">{item.id}</p>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadge(
                  item.status
                )}`}
              >
                {item.status}
              </span>
            </div>

            <div className="mt-3 text-sm text-gray-600 space-y-1">
              <p>
                <span className="font-medium">User:</span> {item.user}
              </p>
              <p>
                <span className="font-medium">Location:</span> {item.location}
              </p>
              <p>
                <span className="font-medium">Date:</span> {item.date}
              </p>
            </div>
<button
  onClick={() => setSelectedAsset(item)}
  className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl text-sm hover:bg-blue-700 transition"
>
<Truck size={16}/>  Deliver
</button>
          </div>
        ))}
      </div>
{selectedAsset && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

    <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 relative">

      {/* Close Icon */}
      <button
        onClick={() => setSelectedAsset(null)}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
      >
        ✕
      </button>

      <h2 className="text-lg font-semibold">
        Confirm Delivery
      </h2>

      <p className="text-sm text-gray-500 mt-1">
        Are you sure you want to mark this asset as delivered?
      </p>

      {/* Details Box */}
      <div className="bg-gray-50 rounded-xl p-4 mt-6 space-y-3 text-sm">

        <div className="flex justify-between">
          <span className="text-gray-500">Asset ID</span>
          <span className="font-medium">{selectedAsset.id}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Asset Name</span>
          <span className="font-medium">{selectedAsset.name}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Assigned User</span>
          <span className="font-medium">{selectedAsset.user}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Location</span>
          <span className="font-medium">{selectedAsset.location}</span>
        </div>

      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => setSelectedAsset(null)}
          className="px-4 py-2 rounded-lg border text-sm hover:bg-gray-100 transition"
        >
          Cancel
        </button>

       <button
  onClick={() => {
    const asset=selectedAsset;
    setToast(asset);   // Show toast
    setSelectedAsset(null);    // Close modal

    setData((prev) =>
  prev.filter((item) => item.id !== asset.id)
);
    setTimeout(() => {
      setToast(null);          // Auto hide after 3s
    }, 3000);
  }}
  className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 transition"
>
  Deliver Asset
</button>
      </div>
    </div>
  </div>
)}
{toast && (
  <div className="fixed bottom-6 right-6 z-50">
    <div className="bg-white border shadow-lg rounded-xl px-6 py-4 w-80 animate-slideIn">
      <p className="font-semibold text-sm">
        Asset Delivered
      </p>
      <p className="text-sm text-gray-600 mt-1">
        {toast.name} has been delivered to {toast.user}
      </p>
    </div>
  </div>
)}
    </div>
  );
}