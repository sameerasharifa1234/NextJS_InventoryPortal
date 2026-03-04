"use client";

import { Search, Filter, RotateCw } from "lucide-react";
import { useState } from "react";
import { Pagination, PaginationContent, PaginationItem, PaginationPrevious, PaginationNext } from "@/components/ui/pagination";

export default function PendingReturnsPage() {
const [toast,setToast]=useState<{
  name: string,
  condition: string;
} | null>(null);
const [selectedAsset, setSelectedAsset] = useState<any>(null);
const [inspectionCondition, setInspectionCondition] = useState("Good");
const [notes, setNotes] = useState("");
  const [data,setData] =useState([
    {
      id: "AST-004",
      name: "Dell Laptop Latitude",
      user: "Alex Johnson",
      date: "2024-01-15",
      condition: "Good",
    },
    {
      id: "AST-007",
      name: "HP Docking Station",
      user: "Emma White",
      date: "2024-01-15",
      condition: "Fair",
    },
    {
      id: "AST-010",
      name: "Logitech Mouse MX3",
      user: "Chris Lee",
      date: "2024-01-14",
      condition: "Damaged",
    },
    {
      id: "AST-013",
      name: "Samsung Monitor 24",
      user: "Lisa Green",
      date: "2024-01-14",
      condition: "Good",
    },
    {
      id: "AST-016",
      name: "Jabra Headset",
      user: "Mark Taylor",
      date: "2024-01-13",
      condition: "Good",
    },
  ]);

  const conditionBadge = (condition: string) => {
    switch (condition) {
      case "Good":
        return "bg-blue-600 text-white";
      case "Fair":
        return "bg-gray-200 text-gray-700";
      case "Damaged":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-white-50">

      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold">
          Pending Returns
        </h1>
        <p className="text-gray-500 mt-1 text-sm sm:text-base">
          Assets returned by users awaiting inspection and storage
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

      {/* ================= Desktop Table ================= */}
      <div className="hidden md:block mt-6 bg-white rounded-2xl border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 text-left">Asset ID</th>
                <th className="px-6 py-4 text-left">Asset Name</th>
                <th className="px-6 py-4 text-left">Returned By</th>
                <th className="px-6 py-4 text-left">Return Date</th>
                <th className="px-6 py-4 text-left">Condition</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr
                  key={item.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 font-medium">{item.id}</td>
                  <td className="px-6 py-4">{item.name}</td>
                  <td className="px-6 py-4">{item.user}</td>
                  <td className="px-6 py-4">{item.date}</td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${conditionBadge(
                        item.condition
                      )}`}
                    >
                      {item.condition}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span className="bg-gray-200 px-3 py-1 rounded-full text-xs">
                      Pending
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <button
  onClick={() => {
    setSelectedAsset(item);
    setInspectionCondition(item.condition);
    setNotes("");
  }}
  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-700 transition"
>
  <RotateCw size={16} /> Receive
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
                className={`px-3 py-1 rounded-full text-xs font-medium ${conditionBadge(
                  item.condition
                )}`}
              >
                {item.condition}
              </span>
            </div>

            <div className="mt-3 text-sm text-gray-600 space-y-1">
              <p><span className="font-medium">Returned By:</span> {item.user}</p>
              <p><span className="font-medium">Date:</span> {item.date}</p>
              <p>
                <span className="font-medium">Status:</span>{" "}
                <span className="bg-gray-200 px-2 py-0.5 rounded-full text-xs">
                  Pending
                </span>
              </p>
            </div>
            <button
  onClick={() => {
    setSelectedAsset(item);
    setInspectionCondition(item.condition);
    setNotes("");
  }}
className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl text-sm hover:bg-blue-700 transition"
>
  <RotateCw size={16} /> Receive
</button>
          </div>
        ))}
      </div>
{selectedAsset && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 relative">

      {/* Close */}
      <button
        onClick={() => setSelectedAsset(null)}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
      >
        ✕
      </button>

      <h2 className="text-lg font-semibold">
        Receive & Inspect Asset
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Inspect the returned asset and update its condition
      </p>

      {/* Asset Details */}
      <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Asset ID</span>
          <span className="font-medium">{selectedAsset.id}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Asset Name</span>
          <span className="font-medium">{selectedAsset.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Returned By</span>
          <span className="font-medium">{selectedAsset.user}</span>
        </div>
      </div>

      {/* Condition Dropdown */}
      <div className="mt-4">
        <label className="text-sm font-medium">
          Inspection Condition
        </label>
        <select
          value={inspectionCondition}
          onChange={(e) => setInspectionCondition(e.target.value)}
          className="mt-2 w-full border rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
        >
          <option>Good</option>
          <option>Fair</option>
          <option>Damaged</option>
        </select>
      </div>

      {/* Notes */}
      <div className="mt-4">
        <label className="text-sm font-medium">
          Notes (Optional)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add any inspection notes..."
          className="mt-2 w-full border rounded-xl px-3 py-2 text-sm resize-none h-20 focus:ring-2 focus:ring-teal-500 outline-none"
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => setSelectedAsset(null)}
          className="px-4 py-2 rounded-xl border text-sm"
        >
          Cancel
        </button>
        <button
  onClick={() => {
    if (!selectedAsset) return;

    // Remove item from table
    setData((prev) =>
      prev.filter((item) => item.id !== selectedAsset.id)
    );

    // Show toast
    setToast({
      name: selectedAsset.name,
      condition: inspectionCondition,
    });

    // Close modal
    setSelectedAsset(null);

    // Auto hide after 3 seconds
    setTimeout(() => setToast(null), 3000);
  }}
  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm hover:bg-blue-700"
>
  Confirm Receipt
</button>
      </div>

    </div>
  </div>
)}
{toast && (
  <div className="fixed bottom-6 right-6 z-50">
    <div className="bg-white shadow-xl border rounded-xl p-4 w-80 animate-slide-in">
      <p className="font-semibold text-sm mb-1">
        Asset Received
      </p>
      <p className="text-sm text-gray-600">
        {toast.name} has been received and stored.
        Condition: <span className="font-medium">{toast.condition}</span>
      </p>
    </div>
  </div>
)}
{toast && (
  <div className="fixed bottom-6 right-6 z-50">
    <div className="bg-white shadow-xl border rounded-xl p-4 w-80 animate-slide-in">
      <p className="font-semibold text-sm mb-1">
        Asset Received
      </p>
      <p className="text-sm text-gray-600">
        {toast.name} has been received and stored.
        Condition: <span className="font-medium">{toast.condition}</span>
      </p>
    </div>
  </div>
)}
    </div>
  );
}