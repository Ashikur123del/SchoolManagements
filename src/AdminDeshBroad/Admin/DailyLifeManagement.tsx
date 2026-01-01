import React, { useState } from "react";
import {
  Facebook,
  Twitter,
  Linkedin,
  ChevronUp,
  Plus,
} from "lucide-react";

// --- Interfaces ---
type ViewOption = "Day" | "Week" | "Month";

interface NoticeProps {
  date: string;
  title: string;
  author: string;
  timeAgo: string;
  color: string;
}

interface TrafficStat {
  label: string;
  value: string;
  percent: string;
  color: string;
  width: string;
}

interface SocialItem {
  id: number;
  title: string;
  count: string;
  bg: string;
  icon: React.ReactNode;
}

// --- Sub-Components ---

// 1. Calendar Card
const CalendarCard: React.FC = () => {
  const [view, setView] = useState<ViewOption>("Month");
  const today = new Date();
  const monthName = today.toLocaleString('default', { month: 'long' });
  const year = today.getFullYear();
  const firstDay = new Date(year, today.getMonth(), 1).getDay();
  const daysInMonth = new Date(year, today.getMonth() + 1, 0).getDate();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
      <h2 className="text-xl font-bold text-gray-800 mb-1">Event Calendar</h2>
      <p className="font-medium mb-4 text-gray-500">{monthName} {year}</p>
      <div className="flex bg-gray-100 rounded-full p-1 w-fit mb-6">
        {(["Day", "Week", "Month"] as ViewOption[]).map((item) => (
          <button
            key={item}
            onClick={() => setView(item)}
            className={`px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
              view === item ? "bg-[#F50057] text-white rounded-full shadow-md" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-7 text-center text-sm gap-y-2">
        {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => (
          <div key={d} className="font-bold text-gray-400 py-2">{d}</div>
        ))}
        {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const isToday = day === today.getDate();
          return (
            <button key={i} className={`h-9 w-9 mx-auto flex items-center justify-center rounded-xl transition-all ${
              isToday ? "bg-pink-50 text-[#F50057] font-bold border border-pink-100" : "text-gray-600 hover:bg-gray-50"
            }`}>
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// 2. Traffic Card
const TrafficCard: React.FC = () => {
  const trafficData: TrafficStat[] = [
    { label: "Direct", value: "12,890", percent: "50%", color: "bg-emerald-400", width: "50%" },
    { label: "Search", value: "7,245", percent: "27%", color: "bg-blue-500", width: "27%" },
    { label: "Referrals", value: "4,256", percent: "8%", color: "bg-yellow-400", width: "8%" },
    { label: "Social", value: "500", percent: "7%", color: "bg-red-500", width: "7%" },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
      <h2 className="text-xl font-bold text-gray-800 mb-1">Website Traffic</h2>
      <p className="text-gray-400 text-sm font-medium">Unique Visitors</p>
      <h1 className="text-3xl font-black text-gray-900 mt-2 mb-6">2,590</h1>
      <div className="flex h-2.5 rounded-full overflow-hidden mb-8 bg-gray-100">
        {trafficData.map((item, index) => (
          <div key={index} className={`${item.color} h-full`} style={{ width: item.width }} />
        ))}
      </div>
      <div className="space-y-5">
        {trafficData.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className={`w-3 h-3 rounded-full ${item.color}`}></span>
              <span className="font-semibold text-gray-600">{item.label}</span>
            </div>
            <div className="flex gap-8 font-bold text-gray-700">
              <span>{item.value}</span>
              <span className="text-gray-400 font-medium">{item.percent}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 3. Notice Board
const NoticeBoard: React.FC = () => {
  const notices = [
    { date: '16 June, 2019', title: 'Great School management system text of the printing.', author: 'Jennyfar Lopez', timeAgo: '5 min ago' },
    { date: '15 June, 2019', title: 'Emergency holiday notice for summer vacation.', author: 'Admin', timeAgo: '1 hour ago' },
    { date: '14 June, 2019', title: 'New teacher recruitment process starting.', author: 'Principal', timeAgo: '2 days ago' },
  ];
  const colors = ['bg-teal-400', 'bg-yellow-400', 'bg-pink-500'];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-[450px] flex flex-col">
      <h2 className="text-xl font-bold text-gray-800 mb-6 shrink-0">Notice Board</h2>
      <div className="overflow-y-auto pr-2 custom-scrollbar flex-1">
        {notices.map((item, index) => (
          <div key={index} className="mb-6 group">
            <span className={`${colors[index % colors.length]} text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase`}>
              {item.date}
            </span>
            <p className="font-bold text-gray-700 mt-3 leading-snug group-hover:text-[#F50057] transition-colors cursor-pointer">
              {item.title}
            </p>
            <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
              <span className="font-medium text-gray-500">{item.author}</span>
              <span>/</span>
              <span>{item.timeAgo}</span>
            </div>
            <hr className="mt-4 border-gray-50" />
          </div>
        ))}
      </div>
    </div>
  );
};

// 4. Social Counter
const SocialSection: React.FC = () => {
  const socials: SocialItem[] = [
    { id: 1, title: "Like us on facebook", count: "30,000", bg: "bg-[#3b5998]", icon: <Facebook size={24} /> },
    { id: 2, title: "Follow us on twitter", count: "1,11,000", bg: "bg-[#1da1f2]", icon: <Twitter size={24} /> },
    { id: 3, title: "Follow us on Google+", count: "19,000", bg: "bg-[#db4437]", icon: <div className="flex items-center">G<Plus size={16}/></div> },
    { id: 4, title: "Follow us on linkedin", count: "45,000", bg: "bg-[#0077b5]", icon: <Linkedin size={24} /> },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
      {socials.map((item) => (
        <div key={item.id} className={`${item.bg} text-white rounded-xl p-6 flex items-center justify-between shadow-lg`}>
          <div className="flex items-center gap-4">
             <div className="p-2 bg-white/20 rounded-lg">{item.icon}</div>
             <span className="text-sm font-medium">{item.title}</span>
          </div>
          <div className="text-xl font-bold border-l border-white/30 pl-4">{item.count}</div>
        </div>
      ))}
    </div>
  );
};

// --- Main Page Component ---
const DailyLifeManagement: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="p-4 md:p-8 bg-[#F0F1F3] min-h-screen flex flex-col relative">
      {/* Upper Grid: Calendar, Traffic, Notice */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <CalendarCard />
        <TrafficCard />
        <NoticeBoard />
      </div>

      {/* Social Media Counter Grid */}
      <SocialSection />

      {/* Footer */}
      <footer className="mt-auto pt-10 pb-4 text-gray-500 text-sm text-center">
        © Copyrights <b>akkhor</b> {new Date().getFullYear()}. All rights reserved. Designed by <b>PsdBosS</b>
      </footer>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-[#0d2b4f] text-white flex items-center justify-center shadow-2xl hover:bg-pink-600 transition-all z-50"
      >
        <ChevronUp size={28} />
      </button>
    </div>
  );
};

export default DailyLifeManagement;