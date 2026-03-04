"use client";

import { useState } from "react";
import { Search, Filter, Eye } from "lucide-react";
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "../ui/pagination";

export default function InactiveAssetsPage() {
  const [search, setSearch] = useState("");
  const [selectedAsset, setSelectedAsset] = useState<any>(null);

  const assets = [
    {
      id: "AST-001",
      name: "Dell Laptop Inspiron",
      category: "Laptop",
      condition: "Good",
      location: "Store A",
      lastUsed: "2024-01-05",
    },
    {
      id: "AST-003",
      name: "HP Printer LaserJet",
      category: "Printer",
      condition: "Fair",
      location: "Store A",
      lastUsed: "2023-12-20",
    },
    {
      id: "AST-005",
      name: "Cisco Router",
      category: "Network",
      condition: "Good",
      location: "Store B",
      lastUsed: "2024-01-01",
    },
    {
      id: "AST-009",
      name: "Samsung Tablet",
      category: "Tablet",
      condition: "Good",
      location: "Store A",
      lastUsed: "2023-12-15",
    },
    {
      id: "AST-014",
      name: "Logitech Conference Cam",
      category: "AV Equipment",
      condition: "Fair",
      location: "Store B",
      lastUsed: "2023-11-30",
    },
    {
      id: "AST-019",
      name: "Apple iPad Pro",
      category: "Tablet",
      condition: "Good",
      location: "Store A",
      lastUsed: "2024-01-08",
    },
  ];

  const filteredAssets = assets.filter(
    (asset) =>
      asset.id.toLowerCase().includes(search.toLowerCase()) ||
      asset.name.toLowerCase().includes(search.toLowerCase()) ||
      asset.category.toLowerCase().includes(search.toLowerCase())
  );

  const conditionStyle = (condition: string) => {
    if (condition === "Good")
      return "bg-blue-600 text-white";
    return "bg-gray-200 text-gray-700";
  };

  return (
    <div className="">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-semibold">
          Inactive Assets
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Assets currently in storage and not assigned to any user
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
<br/>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 text-left">Asset ID</th>
                <th className="px-6 py-4 text-left">Asset Name</th>
                <th className="px-6 py-4 text-left">Category</th>
                <th className="px-6 py-4 text-left">Condition</th>
                <th className="px-6 py-4 text-left">Location</th>
                <th className="px-6 py-4 text-left">Last Used</th>
                <th className="px-6 py-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredAssets.map((asset, index) => (
                <tr key={index} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4">{asset.id}</td>
                  <td className="px-6 py-4">{asset.name}</td>
                  <td className="px-6 py-4">{asset.category}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 text-xs rounded-full font-medium ${conditionStyle(
                        asset.condition
                      )}`}
                    >
                      {asset.condition}
                    </span>
                  </td>
                  <td className="px-6 py-4">{asset.location}</td>
                  <td className="px-6 py-4">{asset.lastUsed}</td>
                  <td className="px-6 py-4">
                    <button
  onClick={() => setSelectedAsset(asset)}
  className="flex items-center gap-2 border px-3 py-1.5 rounded-lg text-sm hover:bg-teal-100"
>
  <Eye size={14} />
  View
</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
         <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 text-sm text-gray-500 border-t">
                  <p>
                    Showing 1–{filteredAssets.length} of {assets.length} results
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
        {filteredAssets.map((asset, index) => (
          <div
            key={index}
            className="bg-white border rounded-2xl p-4 space-y-2 shadow-sm"
          >
            <div className="flex justify-between items-center">
              <span className="font-medium">{asset.id}</span>
              <span
                className={`px-2 py-1 text-xs rounded-full font-medium ${conditionStyle(
                  asset.condition
                )}`}
              >
                {asset.condition}
              </span>
            </div>

            <div className="text-sm text-gray-600 space-y-1">
              <p><strong>Name:</strong> {asset.name}</p>
              <p><strong>Category:</strong> {asset.category}</p>
              <p><strong>Location:</strong> {asset.location}</p>
              <p><strong>Last Used:</strong> {asset.lastUsed}</p>
            </div>
            <button
  onClick={() => setSelectedAsset(asset)}
  className="w-full flex items-center justify-center gap-2 border py-2 rounded-lg text-sm hover:bg-gray-100"
>
  <Eye size={14} />
  View
</button>
          </div>
        ))}
      </div>
      {selectedAsset && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 relative">

      {/* Close Button */}
      <button
        onClick={() => setSelectedAsset(null)}
        className="absolute top-4 right-4 border rounded-full p-1 text-gray-500 hover:bg-gray-100"
      >
        ✕
      </button>

      <h2 className="text-lg font-semibold mb-6">
        Asset Details
      </h2>

      <div className="space-y-4 text-sm">

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Asset ID</span>
          <span className="font-medium">{selectedAsset.id}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Asset Name</span>
          <span className="font-medium">{selectedAsset.name}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Category</span>
          <span className="font-medium">{selectedAsset.category}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Condition</span>
          <span
            className={`px-3 py-1 text-xs rounded-full font-medium ${conditionStyle(
              selectedAsset.condition
            )}`}
          >
            {selectedAsset.condition}
          </span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="text-gray-500">Storage Location</span>
          <span className="font-medium">{selectedAsset.location}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Last Used Date</span>
          <span className="font-medium">{selectedAsset.lastUsed}</span>
        </div>

      </div>

    </div>
  </div>
)}
    </div>
  );
}