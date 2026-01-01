import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';
import { 
  Settings, HelpCircle, Save, RotateCcw, 
  ChevronDown,  Users, LayoutGrid 
} from 'lucide-react';

// ১. ডাটা টাইপ ইন্টারফেস
interface StudentRow {
  id: string;
  roll: string;
  name: string;
  gender: string;
  religion: string;
  fatherName: string;
  motherName: string;
  mobile: string;
}

const StudentRegistration: React.FC = () => {
  const [rowCount, setRowCount] = useState<number>(1);
  const [sendSms, setSendSms] = useState<boolean>(false);
  
  // টেবিল ডাটা স্টেট
  const [data, setData] = useState<StudentRow[]>([createEmptyRow()]);

  function createEmptyRow(): StudentRow {
    return {
      id: Math.random().toString(36).substr(2, 9),
      roll: '', name: '', gender: '', religion: '', fatherName: '', motherName: '', mobile: ''
    };
  }

  // ২. ডাটা আপডেট করার ফাংশন (Smart Update)
  const updateData = (rowIndex: number, columnId: string, value: string) => {
    setData(old =>
      old.map((row, index) => {
        if (index === rowIndex) {
          return { ...row, [columnId]: value };
        }
        return row;
      })
    );
  };

  const columnHelper = createColumnHelper<StudentRow>();

  // ৩. কলাম ডেফিনিশন
  const columns = useMemo(() => [
    columnHelper.display({
      id: 'select',
      header: () => <input type="checkbox" className="w-4 h-4 accent-[#FF9606] cursor-pointer" />,
      cell: () => <input type="checkbox" className="w-4 h-4 accent-[#FF9606] cursor-pointer" />,
    }),
    columnHelper.accessor('roll', {
      header: 'Roll No.*',
      cell: ({ row, column }) => (
        <input
          type="text"
          placeholder="Roll"
          value={row.original.roll}
          onChange={(e) => updateData(row.index, column.id, e.target.value)}
          className="w-full bg-transparent p-2 text-xs border border-transparent hover:border-slate-200 rounded focus:bg-white focus:border-[#FF9606] outline-none transition-all"
        />
      ),
    }),
    columnHelper.accessor('name', {
      header: 'Student Name*',
      cell: ({ row, column }) => (
        <input
          type="text"
          placeholder="Full Name"
          value={row.original.name}
          onChange={(e) => updateData(row.index, column.id, e.target.value)}
          className="w-full bg-transparent p-2 text-xs font-semibold border border-transparent hover:border-slate-200 rounded focus:bg-white focus:border-[#FF9606] outline-none transition-all"
        />
      ),
    }),
    columnHelper.accessor('gender', {
      header: 'Gender*',
      cell: ({ row, column }) => (
        <SearchableSelect 
          isTable 
          options={['Male', 'Female', 'Other']} 
          value={row.original.gender}
          onChange={(val) => updateData(row.index, column.id, val)}
          placeholder="Select" 
        />
      ),
    }),
    columnHelper.accessor('religion', {
      header: 'Religion*',
      cell: ({ row, column }) => (
        <SearchableSelect 
          isTable 
          options={['Islam', 'Hindu', 'Christian', 'Buddhism']} 
          value={row.original.religion}
          onChange={(val) => updateData(row.index, column.id, val)}
          placeholder="Select" 
        />
      ),
    }),
    columnHelper.accessor('fatherName', {
      header: "Father's Name*",
      cell: ({ row, column }) => (
        <input
          type="text"
          value={row.original.fatherName}
          onChange={(e) => updateData(row.index, column.id, e.target.value)}
          className="w-full bg-transparent p-2 text-xs border border-transparent hover:border-slate-200 rounded focus:bg-white focus:border-[#FF9606] outline-none"
        />
      ),
    }),
    columnHelper.accessor('motherName', {
      header: "Mother's Name*",
      cell: ({ row, column }) => (
        <input
          type="text"
          value={row.original.motherName}
          onChange={(e) => updateData(row.index, column.id, e.target.value)}
          className="w-full bg-transparent p-2 text-xs border border-transparent hover:border-slate-200 rounded focus:bg-white focus:border-[#FF9606] outline-none"
        />
      ),
    }),
    columnHelper.accessor('mobile', {
      header: 'Mobile No.*',
      cell: ({ row, column }) => (
        <input
          type="text"
          placeholder="01XXX-XXXXXX"
          value={row.original.mobile}
          onChange={(e) => updateData(row.index, column.id, e.target.value)}
          className="w-full bg-transparent p-2 text-xs font-black text-[#FF9606] border border-transparent hover:border-slate-200 rounded focus:bg-white outline-none"
        />
      ),
    }),
  ], [data]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleProcess = () => {
    const count = Math.min(Math.max(Number(rowCount), 1), 50);
    setData(Array.from({ length: count }, () => createEmptyRow()));
  };

  const handleSave = () => {
    console.log("Saving Student Data:", data);
    alert("Data check complete. See console for student objects!");
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] p-2 md:p-6 font-sans antialiased text-slate-900">
      <div className="max-w-[1400px] mx-auto bg-white shadow-xl rounded-xl border border-slate-200 overflow-visible relative">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-white to-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#2D3192] rounded-lg shadow-md shadow-indigo-100">
              <LayoutGrid size={20} className="text-white" />
            </div>
            <h1 className="text-lg font-bold tracking-tight text-[#2D3192]">Student Registration Enrollment</h1>
          </div>
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm">
            <HelpCircle size={18} />
          </button>
        </div>

        {/* Configuration Section */}
        <div className="p-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm relative overflow-visible">
            <div className="absolute -top-3 left-4 bg-white px-3 text-[11px] font-black uppercase tracking-widest text-[#2D3192]">
              Enrollment Parameters
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">
              <SearchableSelect label="Academic Year" options={['2025', '2024', '2023']} value="2025" onChange={()=>{}} />
              <SearchableSelect label="Category" options={['A', 'General', 'BGB']} value="A" onChange={()=>{}} />
              <SearchableSelect label="Section" options={['PLAY-Morning-A', 'PLAY-Day-B']} value="PLAY-Morning-A" onChange={()=>{}} />
              <SearchableSelect label="Group" options={['N/A', 'Science', 'Arts']} value="N/A" onChange={()=>{}} />

              <div className="space-y-1.5 group">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[12px] font-bold text-slate-600 group-focus-within:text-[#FF9606]">No. of Rows *</label>
                  <span className="text-[10px] font-bold text-slate-400">Max 50</span>
                </div>
                <input 
                  type="number" 
                  value={rowCount}
                  onChange={(e) => setRowCount(Number(e.target.value))}
                  className="w-full h-11 border border-slate-200 rounded-lg px-4 text-sm font-medium focus:border-[#FF9606] outline-none transition-all bg-slate-50/30 focus:bg-white" 
                />
              </div>

              <div className="flex items-end">
                <button 
                  onClick={handleProcess}
                  className="w-full h-11 bg-gradient-to-r from-[#3368f1] to-[#4247a1] hover:bg-[#1e2163] text-white rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-all shadow-lg active:scale-95"
                >
                  <Settings size={18} className="animate-spin-slow" /> PROCESS DATA
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="px-6 pb-28">
          <div className="flex items-center gap-2 mb-3 px-1">
            <Users size={16} className="text-slate-400" />
            <h2 className="text-[13px] font-bold text-slate-500 uppercase">Student Information Sheet</h2>
          </div>
          
          <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
            <table className="w-full border-separate border-spacing-0">
              <thead>
                <tr className="bg-slate-50">
                  {table.getHeaderGroups().map(headerGroup => (
                    headerGroup.headers.map(header => (
                      <th key={header.id} className="p-4 border-b border-r last:border-r-0 border-slate-200 text-left text-[11px] font-extrabold text-slate-600 uppercase tracking-wider">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </th>
                    ))
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.getRowModel().rows.map(row => (
                  <tr key={row.id} className="group hover:bg-slate-50/50 transition-colors">
                    {row.getVisibleCells().map(cell => (
                      <td key={cell.id} className="p-2 border-b border-r last:border-r-0 border-slate-100">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200 px-8 py-4 flex flex-row-reverse justify-between items-center rounded-b-xl">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 bg-gradient-to-r from-[#3368f1] to-[#4247a1] text-white px-10 py-3 rounded-lg font-bold text-xs transition-all shadow-lg active:scale-95 uppercase tracking-widest"
            >
              <Save size={16}/> Save Enrollment
            </button>
            <button 
              onClick={() => setData([createEmptyRow()])}
              className="flex items-center gap-2 py-3 px-6 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-600 font-bold text-xs transition-all uppercase tracking-widest"
            >
              <RotateCcw size={14}/> Reset
            </button>
          </div>
          
          <div className="flex gap-4 items-center">
            <span className="text-[12px] font-black text-slate-500 uppercase tracking-widest">Auto SMS</span>
            <div 
              className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-all duration-300 ${sendSms ? 'bg-[#FF9606]' : 'bg-slate-300'}`}
              onClick={() => setSendSms(!sendSms)}
            >
              <div className={`bg-white w-4 h-4 rounded-full shadow-md transition-transform duration-300 ${sendSms ? 'translate-x-6' : 'translate-x-0'}`} />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .animate-spin-slow { animation: spin 4s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

// --- সাব কম্পোনেন্ট: ড্রপডাউন (Searchable Select) ---
interface SelectProps {
  label?: string;
  options: string[];
  placeholder?: string;
  isTable?: boolean;
  value?: string;
  onChange: (val: string) => void;
}

const SearchableSelect: React.FC<SelectProps> = ({ label, options, placeholder, isTable, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => { if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setIsOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const filtered = options.filter(opt => opt.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {label && <label className="text-[12px] font-bold text-slate-600 mb-1.5 block px-1">{label} *</label>}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-between bg-slate-50/50 border border-slate-200 rounded-lg px-4 py-2.5 cursor-pointer text-xs transition-all 
          ${isOpen ? 'ring-2 ring-orange-100 border-[#FF9606] bg-white' : ''} 
          ${isTable ? 'py-1 px-2 bg-transparent border-transparent' : ''}`}
      >
        <span className={`font-medium ${value ? 'text-slate-900' : 'text-slate-400'}`}>
          {value || placeholder || "Select"}
        </span>
        <ChevronDown size={14} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-[#FF9606]' : ''}`} />
      </div>

      {isOpen && (
        <div className="absolute z-[100] w-full mt-2 bg-white border border-slate-200 shadow-2xl rounded-xl overflow-hidden min-w-[160px]">
          <div className="p-2 border-b bg-slate-50">
            <input
              autoFocus
              className="w-full px-3 py-1.5 text-xs border rounded-md outline-none focus:border-[#2D3192]"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="max-h-48 overflow-y-auto p-1">
            {filtered.map(opt => (
              <div
                key={opt}
                onClick={() => { onChange(opt); setIsOpen(false); setSearchTerm(""); }}
                className={`px-3 py-2 text-xs rounded-lg cursor-pointer mb-0.5 ${value === opt ? 'bg-[#2D3192] text-white font-bold' : 'hover:bg-slate-100 text-slate-700'}`}
              >
                {opt}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentRegistration;