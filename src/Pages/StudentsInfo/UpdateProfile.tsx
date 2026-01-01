import React, { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel, // Pagination এর জন্য প্রয়োজনীয়
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';
import { 
  Search, RotateCw, CloudDownload, ChevronLeft, 
  ChevronRight, HelpCircle 
} from 'lucide-react';

// ১. ডাটা ইন্টারফেস
interface Student {
  studentId: string;
  rollNo: string;
  name: string;
  gender: string;
  mobileNo: string;
  religion: string;
}

const UpdateProfile: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedSection, setSelectedSection] = useState<string>("PLAY-Morning-A");

  // ডামি ডাটা (Pagination টেস্ট করার জন্য ১৫টি ডাটা রাখা হয়েছে)
  const [data] = useState<Student[]>(
    Array.from({ length: 15 }, (_, i) => ({
      studentId: `${6556724 + i}`,
      rollNo: `${i + 1}`,
      name: i % 2 === 0 ? 'Rozy akteer' : 'Abdur Rahim',
      gender: i % 2 === 0 ? 'Female' : 'Male',
      mobileNo: `019783443${10 + i}`,
      religion: 'Islam'
    }))
  );

  const sections: string[] = [
    "PLAY-Morning-A", "PLAY-Day-BOYS", "NURSERY-Day-A", 
    "ONE-Morning-A", "SIX-Day-BOYS", "SIX-Day-GIRLS"
  ];

  // ২. TanStack Table কলাম কনফিগারেশন
  const columnHelper = createColumnHelper<Student>();
  const columns = useMemo(() => [
    columnHelper.accessor('studentId', { header: 'Student ID' }),
    columnHelper.accessor('rollNo', { 
      header: 'Roll No.', 
      cell: info => <div className="text-center">{info.getValue()}</div> 
    }),
    columnHelper.accessor('name', { header: 'Name' }),
    columnHelper.accessor('gender', { header: 'Gender' }),
    columnHelper.accessor('mobileNo', { header: 'Mobile No.' }),
    columnHelper.accessor('religion', { header: 'Religion' }),
    columnHelper.display({
      id: 'actions',
      header: 'Action',
      cell: () => (
        <div className="flex gap-1 justify-center">
          <button className="bg-[#2D3192] text-white p-1.5 rounded hover:scale-105 transition">
            <RotateCw size={18} />
          </button>
          <button className="bg-[#5551FF] text-white p-1.5 rounded hover:scale-105 transition">
            <CloudDownload size={18} />
          </button>
        </div>
      ),
    }),
  ], []);

  // ৩. Table Instance (Pagination সহ)
  const table = useReactTable({
    data,
    columns,
    initialState: {
      pagination: {
        pageSize: 5, // প্রতি পেজে ৫টি করে ডাটা দেখাবে
      },
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  // Pagination তথ্যাদি
  const pageIndex = table.getState().pagination.pageIndex;
  const pageSize = table.getState().pagination.pageSize;
  const totalEntries = data.length;
  const startEntry = pageIndex * pageSize + 1;
  const endEntry = Math.min((pageIndex + 1) * pageSize, totalEntries);

  return (
    <section className="bg-white min-h-screen font-sans p-4">
      <div className="container mx-auto">
        
        {/* Header Section */}
        <div className="flex justify-center items-center relative mb-8 border-b-2 border-[#5551FF] pb-4">
          <h1 className="text-[#5551FF] text-2xl font-medium">Student Profile Update</h1>
          <div className="absolute right-0 bg-[#FF0000] text-white rounded-full p-1 cursor-pointer">
            <HelpCircle size={20} fill="white" stroke="#FF0000" />
          </div>
        </div>

        {/* Dropdown Search Section */}
        <div className="flex justify-center mb-12">
          <div className="border-2 rounded-sm border-[#E5E0FF] p-6 w-full max-w-2xl relative flex justify-center items-end gap-4">
            <div className="relative w-64">
              <label className="text-[#5551FF] text-sm mb-1 block">Section<span className="text-red-500">*</span></label>
              <div 
                onClick={() => setIsOpen(!isOpen)}
                className="border border-[#B4B1FF] rounded px-3 py-1.5 flex justify-between items-center cursor-pointer text-gray-600 bg-white h-[38px]"
              >
                {selectedSection}
                <span className={`text-[10px] transition-transform ${isOpen ? 'rotate-180' : ''}`}>▼</span>
              </div>
              {isOpen && (
                <div className="absolute top-full left-0 w-full bg-white border border-gray-300 shadow-lg z-50 mt-1 rounded-sm">
                  <div className="p-2 border-b">
                    <div className="relative">
                      <input type="text" className="w-full border border-gray-400 rounded px-2 py-1 pr-8 outline-none text-sm" />
                      <Search size={14} className="absolute right-2 top-2 text-gray-400" />
                    </div>
                  </div>
                  <ul className="max-h-48 overflow-y-auto custom-scrollbar">
                    {sections.map((item) => (
                      <li key={item} onClick={() => { setSelectedSection(item); setIsOpen(false); }} className={`px-4 py-2 text-sm cursor-pointer ${selectedSection === item ? 'bg-[#3F51B5] text-white' : 'hover:bg-gray-100'}`}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <button className="bg-[#2D3192] text-white px-6 py-2 rounded flex items-center gap-2 hover:bg-opacity-95 shadow-sm h-[38px]">
              <Search size={16} /> Search
            </button>
          </div>
        </div>

        {/* Student List Table */}
        <div className="border border-gray-200 rounded-sm shadow-sm">
          <div className="bg-[#F8F9FE] px-4 py-2 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-[#2D3192] font-bold text-sm">Student List</h2>
            <span className="text-[#5551FF] font-bold text-sm">Total Found : {totalEntries}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="text-[#2D3192] text-sm bg-white">
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => {
                      const isFilterable = ['studentId', 'rollNo', 'name'].includes(header.column.id);
                      return (
                        <th key={header.id} className="border-r border-gray-200 p-0 align-top text-left font-bold">
                          <div className={`p-3 ${isFilterable ? 'pb-1' : ''}`}>
                            {flexRender(header.column.columnDef.header, header.getContext())}
                          </div>
                          {isFilterable && (
                            <div className="p-2 pt-0">
                              <input type="text" className="w-full border border-gray-200 rounded h-10 px-2 outline-none shadow-inner font-normal" />
                            </div>
                          )}
                        </th>
                      );
                    })}
                  </tr>
                ))}
              </thead>
              <tbody className="text-sm text-gray-700 border-t border-gray-200">
                {table.getRowModel().rows.map(row => (
                  <tr key={row.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    {row.getVisibleCells().map(cell => (
                      <td key={cell.id} className="p-4 border-r border-gray-200">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Functional Pagination Section */}
          <div className="flex items-center justify-between px-6 py-4 bg-white border-t border-gray-200">
            <div className="text-sm text-gray-500 italic">
              Showing {startEntry} to {endEntry} of {totalEntries} entries
            </div>
            
            <div className="flex gap-1">
              <button 
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className={`p-2 border border-gray-200 rounded hover:bg-gray-50 ${!table.getCanPreviousPage() ? 'text-gray-300' : 'text-gray-600'}`}
              >
                <ChevronLeft size={16} />
              </button>

              {/* পেজ নম্বর বাটন (ডাইনামিক) */}
              {Array.from({ length: table.getPageCount() }, (_, i) => (
                <button
                  key={i}
                  onClick={() => table.setPageIndex(i)}
                  className={`px-3.5 py-1.5 border rounded font-medium transition-colors ${
                    pageIndex === i 
                      ? 'border-[#2D3192] bg-[#2D3192] text-white' 
                      : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button 
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className={`p-2 border border-gray-200 rounded hover:bg-gray-50 ${!table.getCanNextPage() ? 'text-gray-300' : 'text-gray-600'}`}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpdateProfile;