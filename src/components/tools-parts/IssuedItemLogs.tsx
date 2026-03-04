"use client";

import { Search, Filter } from "lucide-react";
import { useState } from "react";
import { Pagination, PaginationContent,PaginationItem,PaginationPrevious,PaginationNext } from "../ui/pagination";

interface LogItem {
  id: string;
  workOrder: string;
  item: string;
  technician: string;
  issuedDate: string;
  returnedDate: string;
  status: "Returned" | "Issued" | "Damaged";
}

const logs: LogItem[] = [
  {
    id: "TL-001",
    workOrder: "WO-001",
    item: "Wrench Set",
    technician: "Chris Lee",
    issuedDate: "2024-01-10",
    returnedDate: "2024-01-15",
    status: "Returned",
  },
  {
    id: "TL-002",
    workOrder: "WO-001",
    item: "Safety Goggles",
    technician: "Chris Lee",
    issuedDate: "2024-01-10",
    returnedDate: "2024-01-15",
    status: "Returned",
  },
  {
    id: "TL-003",
    workOrder: "WO-002",
    item: "Multimeter",
    technician: "Emma White",
    issuedDate: "2024-01-11",
    returnedDate: "-",
    status: "Issued",
  },
  {
    id: "TL-004",
    workOrder: "WO-003",
    item: "Drill Machine",
    technician: "Alex Johnson",
    issuedDate: "2024-01-12",
    returnedDate: "-",
    status: "Issued",
  },
  {
    id: "TL-005",
    workOrder: "WO-004",
    item: "Wire Stripper",
    technician: "Sarah Davis",
    issuedDate: "2024-01-13",
    returnedDate: "-",
    status: "Issued",
  },
  {
    id: "TL-006",
    workOrder: "WO-001",
    item: "Hammer",
    technician: "Chris Lee",
    issuedDate: "2024-01-10",
    returnedDate: "2024-01-15",
    status: "Damaged",
  },
];

export default function IssuedItemLogsPage() {
  const [search, setSearch] = useState("");

  const filteredLogs = logs.filter((log) =>
    Object.values(log).some((value) =>
      value.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className=" bg-white-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Issued Item Logs
        </h1>
        <p className="text-sm text-gray-500">
          Complete history of tools and parts issued to technicians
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
      {/* Table Card */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-225 w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left px-6 py-3 font-medium">Log ID</th>
                <th className="text-left px-6 py-3 font-medium">Work Order</th>
                <th className="text-left px-6 py-3 font-medium">Item</th>
                <th className="text-left px-6 py-3 font-medium">Technician</th>
                <th className="text-left px-6 py-3 font-medium">Issued Date</th>
                <th className="text-left px-6 py-3 font-medium">Returned Date</th>
                <th className="text-left px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">{log.id}</td>
                  <td className="px-6 py-4">{log.workOrder}</td>
                  <td className="px-6 py-4">{log.item}</td>
                  <td className="px-6 py-4">{log.technician}</td>
                  <td className="px-6 py-4">{log.issuedDate}</td>
                  <td className="px-6 py-4">{log.returnedDate}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={log.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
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

/* ---------------------------------- */
/* Status Badge */
/* ---------------------------------- */

function StatusBadge({ status }: { status: string }) {
  const base =
    "px-3 py-1 rounded-full text-xs font-medium inline-block";

  if (status === "Returned")
    return (
      <span className={`${base} bg-blue-100 text-blue-700`}>
        Returned
      </span>
    );

  if (status === "Issued")
    return (
      <span className={`${base} bg-gray-100 text-gray-600`}>
        Issued
      </span>
    );

  if (status === "Damaged")
    return (
      <span className={`${base} bg-red-100 text-red-600`}>
        Damaged
      </span>
    );

  return null;
}