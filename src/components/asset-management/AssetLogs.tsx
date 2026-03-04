"use client";

import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { Pagination,PaginationContent,PaginationItem,PaginationPrevious,PaginationNext } from "../ui/pagination";

export default function AssetLogsPage() {
  const [search, setSearch] = useState("");

  const logs = [
    {
      id: "LOG-001",
      asset: "AST-004",
      action: "Delivered",
      user: "John Doe",
      time: "2024-01-15 10:30",
      notes: "Delivered to Building A",
    },
    {
      id: "LOG-002",
      asset: "AST-007",
      action: "Returned",
      user: "Emma White",
      time: "2024-01-15 09:15",
      notes: "Minor scratches noted",
    },
    {
      id: "LOG-003",
      asset: "AST-012",
      action: "Delivered",
      user: "Jane Smith",
      time: "2024-01-14 14:45",
      notes: "Setup completed",
    },
    {
      id: "LOG-004",
      asset: "AST-010",
      action: "Inspected",
      user: "Admin",
      time: "2024-01-14 11:00",
      notes: "Marked as damaged",
    },
    {
      id: "LOG-005",
      asset: "AST-018",
      action: "Returned",
      user: "Sarah Davis",
      time: "2024-01-13 16:30",
      notes: "Good condition",
    },
    {
      id: "LOG-006",
      asset: "AST-021",
      action: "Delivered",
      user: "Tom Brown",
      time: "2024-01-13 10:00",
      notes: "Delivered successfully",
    },
  ];

  const badgeStyle = (action: string) => {
    if (action === "Delivered")
      return "bg-blue-600 text-white";
    if (action === "Returned")
      return "bg-gray-200 text-gray-700";
    return "border border-gray-300 text-gray-700 bg-white";
  };

  const filteredLogs = logs.filter(
    (log) =>
      log.id.toLowerCase().includes(search.toLowerCase()) ||
      log.asset.toLowerCase().includes(search.toLowerCase()) ||
      log.user.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white-50 min-h-screen">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-semibold">Asset Logs</h1>
        <p className="text-gray-500 text-sm mt-1">
          Complete history of asset transactions and activities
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
      <div className="bg-white rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 text-left">Log ID</th>
                <th className="px-6 py-4 text-left">Asset ID</th>
                <th className="px-6 py-4 text-left">Action</th>
                <th className="px-6 py-4 text-left hidden sm:table-cell">
                  User
                </th>
                <th className="px-6 py-4 text-left hidden md:table-cell">
                  Timestamp
                </th>
                <th className="px-6 py-4 text-left hidden lg:table-cell">
                  Notes
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredLogs.map((log, i) => (
                <tr key={i} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4">{log.id}</td>
                  <td className="px-6 py-4">{log.asset}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${badgeStyle(
                        log.action
                      )}`}
                    >
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    {log.user}
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    {log.time}
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell whitespace-nowrap">
                    {log.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
         <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 text-sm text-gray-500 border-t">
                  <p>
                    Showing 1–{filteredLogs.length} of {logs.length} results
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
      </div>
   );
}