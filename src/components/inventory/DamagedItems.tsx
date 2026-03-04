"use client";

import { useState } from "react";
import { Search, Filter, Wrench, Trash2 } from "lucide-react";
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";

interface DamagedItem {
  id: string;
  name: string;
  type: "Asset" | "Tool" | "Part";
  damageType: string;
  reportedDate: string;
  reportedBy: string;
  status: "Repair Needed" | "Under Repair" | "Write Off";
}

const damagedItems: DamagedItem[] = [
  {
    id: "AST-010",
    name: "Logitech Mouse MX3",
    type: "Asset",
    damageType: "Physical",
    reportedDate: "2024-01-14",
    reportedBy: "Chris Lee",
    status: "Repair Needed",
  },
  {
    id: "TL-006",
    name: "Hammer",
    type: "Tool",
    damageType: "Broken Handle",
    reportedDate: "2024-01-15",
    reportedBy: "Chris Lee",
    status: "Write Off",
  },
  {
    id: "AST-022",
    name: 'Dell Monitor 24"',
    type: "Asset",
    damageType: "Screen Crack",
    reportedDate: "2024-01-10",
    reportedBy: "Jane Smith",
    status: "Repair Needed",
  },
  {
    id: "TL-012",
    name: "Power Drill",
    type: "Tool",
    damageType: "Motor Issue",
    reportedDate: "2024-01-08",
    reportedBy: "Tom Brown",
    status: "Under Repair",
  },
  {
    id: "PRT-008",
    name: "Safety Harness",
    type: "Part",
    damageType: "Worn Out",
    reportedDate: "2024-01-05",
    reportedBy: "Alex Johnson",
    status: "Write Off",
  },
];

export default function DamagedItemsPage() {
  const [toast, setToast] = useState<{
  type: "repair" | "writeoff";
  message: string;
} | null>(null);
const [items, setItems] = useState<DamagedItem[]>(damagedItems);
  const [search, setSearch] = useState("");
const [selectedItem, setSelectedItem] = useState<DamagedItem | null>(null);
const [modalType, setModalType] = useState<"repair" | "writeoff" | null>(null);

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Repair Needed":
        return "bg-gray-100 text-gray-700";
      case "Under Repair":
        return "bg-blue-100 text-blue-600";
      case "Write Off":
        return "bg-red-100 text-red-600";
      default:
        return "";
    }
  };

  return (
    <div className=" bg-white-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Damaged Items
        </h1>
        <p className="text-sm text-gray-500">
          Track damaged assets, tools, and parts requiring attention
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
<br/>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Item ID</th>
              <th className="px-4 py-3">Item Name</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Damage Type</th>
              <th className="px-4 py-3">Reported Date</th>
              <th className="px-4 py-3">Reported By</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredItems.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition">
                <td className="px-4 py-3 font-medium">{item.id}</td>
                <td className="px-4 py-3">{item.name}</td>
                <td className="px-4 py-3">
                  <span className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700">
                    {item.type}
                  </span>
                </td>
                <td className="px-4 py-3">{item.damageType}</td>
                <td className="px-4 py-3">{item.reportedDate}</td>
                <td className="px-4 py-3">{item.reportedBy}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-3 py-1 text-xs rounded-full ${getStatusStyle(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
  <div className="flex justify-center gap-2">
    {item.status === "Repair Needed" && (
      <button
        onClick={() => {
          setSelectedItem(item);
          setModalType("repair");
        }}
        className="flex items-center gap-1 px-3 py-1 text-sm border rounded-lg hover:bg-teal-600 transition"
      >
        <Wrench size={14} />
        Repair
      </button>
    )}

    <button
      onClick={() => {
        setSelectedItem(item);
        setModalType("writeoff");
      }}
      className="p-2 border rounded-lg hover:bg-teal-600 text-red-500 transition"
    >
      <Trash2 size={14} />
    </button>
  </div>
</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
         <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 text-sm text-gray-500 border-t">
                  <p>
                    Showing 1–{filteredItems.length} of {items.length} results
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
      {modalType === "repair" && selectedItem && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white w-full max-w-md rounded-xl shadow-xl p-6 relative">

      <button
        onClick={() => setModalType(null)}
        className="absolute top-3 right-3 text-gray-500"
      >
        ✕
      </button>

      <h2 className="text-lg font-semibold mb-1">Send for Repair</h2>
      <p className="text-sm text-gray-500 mb-4">
        Send this item for repair
      </p>

      <div className="bg-gray-50 p-4 rounded-lg text-sm space-y-2">
        <div className="flex justify-between">
          <span>Item ID</span>
          <span>{selectedItem.id}</span>
        </div>
        <div className="flex justify-between">
          <span>Item Name</span>
          <span>{selectedItem.name}</span>
        </div>
        <div className="flex justify-between">
          <span>Damage Type</span>
          <span>{selectedItem.damageType}</span>
        </div>
      </div>

      <div className="mt-4">
        <label className="text-sm">Repair Notes (Optional)</label>
        <textarea
          placeholder="Add any notes for the repair technician..."
          className="w-full mt-2 border rounded-lg p-2 text-sm"
        />
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => setModalType(null)}
          className="px-4 py-2 border rounded-lg"
        >
          Cancel
        </button>
        <button
  onClick={() => {
  if (!selectedItem) return;

  setToast({
    type: "repair",
    message: `${selectedItem.name} has been sent for repair`,
  });

  // 🔥 REMOVE ITEM FROM TABLE
  setItems((prev) =>
    prev.filter((item) => item.id !== selectedItem.id)
  );

  setModalType(null);

  setTimeout(() => {
    setToast(null);
  }, 3000);
}}
  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
>
  Send for Repair
</button>
      </div>
    </div>
  </div>
)}
{toast && (
  <div className="fixed bottom-6 right-6 z-50">
    <div
      className={`min-w-[320px] max-w-sm rounded-xl shadow-lg p-4 text-sm text-black transition-all duration-300 ${
        toast.type === "repair"
          ? "bg-gray-100 text-gray-800 border"
          : "bg-red-600"
      }`}
    >
      <p className="font-semibold mb-1">
        {toast.type === "repair"
          ? "Sent for Repair"
          : "Item Written Off"}
      </p>
      <p>{toast.message}</p>
    </div>
  </div>
)}
{modalType === "writeoff" && selectedItem && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white w-full max-w-md rounded-xl shadow-xl p-6 relative">

      <button
        onClick={() => setModalType(null)}
        className="absolute top-3 right-3 text-gray-500"
      >
        ✕
      </button>

      <h2 className="text-lg font-semibold mb-1">Write Off Item</h2>
      <p className="text-sm text-gray-500 mb-4">
        This will permanently remove the item from inventory
      </p>

      <div className="bg-gray-50 p-4 rounded-lg text-sm space-y-2">
        <div className="flex justify-between">
          <span>Item ID</span>
          <span>{selectedItem.id}</span>
        </div>
        <div className="flex justify-between">
          <span>Item Name</span>
          <span>{selectedItem.name}</span>
        </div>
        <div className="flex justify-between">
          <span>Damage Type</span>
          <span>{selectedItem.damageType}</span>
        </div>
      </div>

      <div className="mt-4">
        <label className="text-sm">Reason for Write Off</label>
        <textarea
          placeholder="Enter reason for writing off this item..."
          className="w-full mt-2 border rounded-lg p-2 text-sm"
        />
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => setModalType(null)}
          className="px-4 py-2 border rounded-lg"
        >
          Cancel
        </button>
        <button
  onClick={() => {
  if (!selectedItem) return;

  setToast({
    type: "writeoff",
    message: `${selectedItem.name} has been removed from inventory`,
  });

  // 🔥 REMOVE ITEM FROM TABLE
  setItems((prev) =>
    prev.filter((item) => item.id !== selectedItem.id)
  );

  setModalType(null);

  setTimeout(() => {
    setToast(null);
  }, 3000);
}}
  className="px-4 py-2 bg-red-600 text-white rounded-lg"
>
  Write Off
</button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}