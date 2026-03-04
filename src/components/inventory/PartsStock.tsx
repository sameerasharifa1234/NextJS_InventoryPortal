"use client";

import { useState } from "react";
import { Search, Filter, Plus, Eye } from "lucide-react";
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "../ui/pagination";

interface Part {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minStock: number;
  location: string;
}

const partsData: Part[] = [
  { id: "PRT-001", name: "Safety Helmet", category: "Safety", quantity: 3, minStock: 10, location: "Shelf A1" },
  { id: "PRT-002", name: "Work Gloves", category: "Safety", quantity: 25, minStock: 20, location: "Shelf A2" },
  { id: "PRT-003", name: "HVAC Filters", category: "HVAC", quantity: 5, minStock: 15, location: "Shelf B1" },
  { id: "PRT-004", name: "Electrical Tape", category: "Electrical", quantity: 50, minStock: 30, location: "Shelf C1" },
  { id: "PRT-005", name: "Pipe Fittings", category: "Plumbing", quantity: 2, minStock: 10, location: "Shelf D1" },
  { id: "PRT-006", name: "Light Bulbs LED", category: "Electrical", quantity: 100, minStock: 50, location: "Shelf C2" },
  { id: "PRT-007", name: "Lubricant Spray", category: "Maintenance", quantity: 15, minStock: 10, location: "Shelf E1" },
];

export default function PartsStockPage() {
  const [selectedPart, setSelectedPart] = useState<Part | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredParts = partsData.filter((part) =>
    part.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Parts Stock
          </h1>
          <p className="text-sm text-gray-500">
            Monitor parts inventory and stock levels
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <Plus size={16} />
          Add Part
        </button>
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
              <th className="px-4 py-3">Part ID</th>
              <th className="px-4 py-3">Part Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Quantity</th>
              <th className="px-4 py-3">Min Stock</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredParts.map((part) => {
              const isLowStock = part.quantity < part.minStock;

              return (
                <tr key={part.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 font-medium">{part.id}</td>
                  <td className="px-4 py-3">{part.name}</td>
                  <td className="px-4 py-3">{part.category}</td>
                  <td
                    className={`px-4 py-3 font-medium ${
                      isLowStock ? "text-red-500" : ""
                    }`}
                  >
                    {part.quantity}
                  </td>
                  <td className="px-4 py-3">{part.minStock}</td>
                  <td className="px-4 py-3">{part.location}</td>
                  <td className="px-4 py-3">
                    {isLowStock ? (
                      <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-600">
                        Low Stock
                      </span>
                    ) : (
                      <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
                        In Stock
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
  onClick={() => {
    setSelectedPart(part);
    setIsModalOpen(true);
  }}
  className="flex items-center gap-2 border px-3 py-1.5 rounded-lg hover:bg-teal-100 transition mx-auto"
>
  <Eye size={14} />
  View
</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Footer */}
         <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 text-sm text-gray-500 border-t">
                  <p>
                    Showing 1–{filteredParts.length} of {partsData.length} results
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
      {isModalOpen && selectedPart && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white w-[420px] rounded-xl shadow-lg p-6 relative">

      {/* Close Button */}
      <button
        onClick={() => setIsModalOpen(false)}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
      >
        ✕
      </button>

      <h2 className="text-lg font-semibold mb-6">Part Details</h2>

      <div className="space-y-4 text-sm">

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Part ID</span>
          <span className="font-medium">{selectedPart.id}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Part Name</span>
          <span className="font-medium">{selectedPart.name}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Category</span>
          <span className="font-medium">{selectedPart.category}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Current Quantity</span>
          <span className="font-medium">{selectedPart.quantity}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Minimum Stock</span>
          <span className="font-medium">{selectedPart.minStock}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Storage Location</span>
          <span className="font-medium">{selectedPart.location}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-500">Status</span>
          {selectedPart.quantity < selectedPart.minStock ? (
            <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-600">
              Low Stock
            </span>
          ) : (
            <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
              In Stock
            </span>
          )}
        </div>

      </div>
    </div>
  </div>
)}
    </div>
  );
}