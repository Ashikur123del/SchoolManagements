import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';
import { 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight, 
  HelpCircle, 
  RotateCw,
  ChevronDown
} from 'lucide-react';

interface Student {
  id: string;
  roll: string;
  name: string;
  group: string;
  category: string;
}

const UpdateClassInfo: React.FC = () => {
  const [isSectionOpen, setIsSectionOpen] = useState<boolean>(false);
  const [selectedSection, setSelectedSection] = useState<string>("PLAY-Morning-A");
  const [sectionSearch, setSectionSearch] = useState<string>("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [searchId, setSearchId] = useState<string>("");
  const [searchRoll, setSearchRoll] = useState<string>("");
  const [searchName, setSearchName] = useState<string>("");
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const allStudents = useMemo<Student[]>(() => [
    { id: "6556724", roll: "1", name: "Rozy akteer", group: "N/A", category: "General" },
    { id: "6557124", roll: "2", name: "Md. Abdullah", group: "N/A", category: "General" },
    { id: "6560724", roll: "20", name: "Efraj", group: "N/A", category: "General" },
    { id: "6562525", roll: "20", name: "Robin", group: "N/A", category: "General" },
    { id: "6560824", roll: "21", name: "sabbir", group: "N/A", category: "General" },
    { id: "6560924", roll: "22", name: "rita", group: "N/A", category: "General" },
  ], []);

  const sections = ["PLAY-Morning-A", "PLAY-Day-BOYS", "NURSERY-Day-A", "ONE-Morning-A", "SIX-Day-BOYS"];

  const filteredData = useMemo(() => {
    return allStudents.filter(s => 
      s.id.toLowerCase().includes(searchId.toLowerCase()) &&
      s.roll.toLowerCase().includes(searchRoll.toLowerCase()) &&
      s.name.toLowerCase().includes(searchName.toLowerCase())
    );
  }, [allStudents, searchId, searchRoll, searchName]);

  const columnHelper = createColumnHelper<Student>();

  const columns = useMemo(() => [
    columnHelper.display({
      id: 'select',
      header: ({ table }) => (
        <div className="flex justify-center">
          <input
            type="checkbox"
            className="w-4 h-4 rounded accent-[#3F3B9B] cursor-pointer"
            checked={table.getIsAllPageRowsSelected()}
            onChange={table.getToggleAllPageRowsSelectedHandler()}
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex justify-center">
          <input
            type="checkbox"
            className="w-4 h-4 rounded accent-[#3F3B9B] cursor-pointer"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
          />
        </div>
      ),
    }),
    columnHelper.accessor('id', { header: 'Student ID' }),
    columnHelper.accessor('roll', { header: 'Roll No.' }),
    columnHelper.accessor('name', { 
      header: 'Name',
      cell: info => <span className="font-semibold text-slate-700">{info.getValue()}</span>
    }),
    columnHelper.accessor('group', { header: 'Group' }),
    columnHelper.accessor('category', { header: 'Category' }),
  ], [columnHelper]);

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { rowSelection },
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setIsSectionOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen p-6 font-sans text-slate-800">
      <div className="max-w-[1200px] mx-auto bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
             <div className="w-2 h-8 bg-[#3F3B9B] rounded-full"></div>
             <div>
                <h1 className="text-[#3F3B9B] text-2xl font-bold uppercase tracking-tight">Class Info Update</h1>
                <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Academic Management</p>
             </div>
          </div>
          <button className="bg-red-50 text-red-500 hover:bg-red-100 p-2 rounded-full transition-colors border border-red-100 shadow-sm">
            <HelpCircle size={20} />
          </button>
        </div>

        {/* Filter Section */}
        <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl flex flex-col md:flex-row items-end gap-4 justify-center mb-10 shadow-inner">
          <div className="w-full md:w-72 relative" ref={dropdownRef}>
            <label className="text-[11px] font-black text-slate-500 mb-1.5 block uppercase tracking-widest">Section <span className="text-red-500">*</span></label>
            <div 
              onClick={() => setIsSectionOpen(!isSectionOpen)}
              className={`bg-white border rounded-xl px-4 py-2.5 flex justify-between items-center cursor-pointer transition-all shadow-sm ${isSectionOpen ? 'border-[#3F3B9B] ring-2 ring-indigo-50' : 'border-slate-200'}`}
            >
              <span className="text-sm font-semibold text-slate-700">{selectedSection}</span>
              <ChevronDown size={16} className={`text-slate-400 transition-transform ${isSectionOpen ? 'rotate-180' : ''}`} />
            </div>

            {isSectionOpen && (
              <div className="absolute top-full left-0 w-full bg-white border border-slate-200 shadow-xl z-50 mt-2 rounded-xl overflow-hidden ring-1 ring-black ring-opacity-5 animate-in fade-in zoom-in-95 duration-200">
                <div className="p-3 border-b border-slate-100 bg-slate-50/50">
                  <div className="relative">
                    <input 
                      type="text" className="w-full border border-slate-200 rounded-lg px-3 py-1.5 pr-8 outline-none text-xs focus:border-[#3F3B9B] transition-all" 
                      placeholder="Search section..." value={sectionSearch} onChange={(e) => setSectionSearch(e.target.value)}
                    />
                    <Search size={14} className="absolute right-2.5 top-2 text-slate-400" />
                  </div>
                </div>
                <ul className="max-h-48 overflow-y-auto custom-scrollbar">
                  {sections.filter(s => s.toLowerCase().includes(sectionSearch.toLowerCase())).map((item) => (
                    <li key={item} onClick={() => { setSelectedSection(item); setIsSectionOpen(false); }}
                      className={`px-4 py-2.5 text-xs cursor-pointer transition-colors flex justify-between items-center ${selectedSection === item ? 'bg-[#3F3B9B] text-white font-bold' : 'hover:bg-slate-50 text-slate-600'}`}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <button className="bg-[#3F3B9B] text-white px-10 py-2.5 rounded-xl flex items-center gap-2 text-sm font-bold shadow-lg shadow-indigo-100 hover:bg-[#2d2a70] transition-all active:scale-95 h-[44px]">
            <Search size={18} /> Search
          </button>
        </div>

        {/* Table Section */}
        <div className="bg-[#3F3B9B] px-5 py-3 rounded-t-xl flex justify-between items-center">
          <div className="flex items-center gap-2">
            <h2 className="text-white font-bold text-sm tracking-wide uppercase">Student List</h2>
            <span className="text-indigo-100 text-[10px] font-medium bg-white/10 px-2 py-0.5 rounded uppercase">( Select rows to update )</span>
          </div>
          <span className="text-white font-black text-xs bg-black/20 px-3 py-1 rounded-lg border border-white/10 tracking-widest">FOUND: {filteredData.length}</span>
        </div>

        <div className="border border-slate-200 rounded-b-xl overflow-hidden shadow-sm">
          <table className="w-full border-collapse">
            <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase tracking-wider font-black border-b border-slate-200">
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th key={header.id} className="border-r border-slate-100 last:border-0 p-0 text-left align-top">
                      <div className="px-4 py-3 min-h-[40px] flex items-center">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </div>
                      {['id', 'roll', 'name'].includes(header.id) && (
                        <div className="px-3 pb-4">
                          <input 
                            type="text" 
                            placeholder="Filter..."
                            className="w-full bg-white border border-slate-200 rounded-lg h-9 px-3 text-xs outline-none focus:border-[#3F3B9B] focus:ring-2 focus:ring-indigo-50 transition-all font-normal shadow-inner" 
                            onChange={(e) => {
                              const val = e.target.value;
                              if (header.id === 'id') setSearchId(val);
                              else if (header.id === 'roll') setSearchRoll(val);
                              else if (header.id === 'name') setSearchName(val);
                            }}
                          />
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="text-[13px] text-slate-600">
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map(row => (
                  <tr key={row.id} className={`border-b border-slate-100 transition-colors ${row.getIsSelected() ? 'bg-indigo-50/50' : 'hover:bg-slate-50/50'}`}>
                    {row.getVisibleCells().map(cell => (
                      <td key={cell.id} className="px-4 py-3.5 border-r border-slate-50 last:border-r-0">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-20 text-center text-slate-400 italic font-medium bg-slate-50/20">No matching students found...</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
            <button onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()} className="p-2 hover:bg-white rounded-lg disabled:opacity-20 transition-all text-[#3F3B9B]"><ChevronsLeft size={18}/></button>
            <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="p-2 hover:bg-white rounded-lg disabled:opacity-20 transition-all text-[#3F3B9B]"><ChevronLeft size={18}/></button>
            
            <span className="flex items-center gap-2 px-3 text-[11px] font-black text-slate-500">
              PAGE <span className="text-[#3F3B9B] bg-white px-2 py-0.5 rounded shadow-sm">{table.getState().pagination.pageIndex + 1}</span> OF {table.getPageCount() || 1}
            </span>

            <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="p-2 hover:bg-white rounded-lg disabled:opacity-20 transition-all text-[#3F3B9B]"><ChevronRight size={18}/></button>
            <button onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()} className="p-2 hover:bg-white rounded-lg disabled:opacity-20 transition-all text-[#3F3B9B]"><ChevronsRight size={18}/></button>
          </div>

          <div className="flex items-center gap-4">
             <select 
               value={table.getState().pagination.pageSize} 
               onChange={(e) => table.setPageSize(Number(e.target.value))}
               className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs font-bold text-slate-600 outline-none hover:border-[#3F3B9B] transition-colors shadow-sm"
             >
               {[5, 10, 20].map(size => (
                 <option key={size} value={size}>SHOW {size}</option>
               ))}
             </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-end gap-3 mt-10 pt-6 border-t border-slate-100">
          {['Category', 'Group', 'Section'].map((label) => (
            <button 
              key={label} 
              className="bg-white text-[#3F3B9B] border-2 border-indigo-50 hover:border-[#3F3B9B] hover:bg-[#3F3B9B] hover:text-white px-6 py-2.5 rounded-xl flex items-center gap-2 text-xs font-black shadow-sm transition-all active:scale-95 group"
            >
              <RotateCw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
              UPDATE {label.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #3F3B9B; }
      `}</style>
    </div>
  );
};

export default UpdateClassInfo;