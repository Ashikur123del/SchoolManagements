import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

// Props এর জন্য ইন্টারফেস ডিফাইন করা হয়েছে
interface RootProps {
  sidebarOpen: boolean;
  setSidebarOpen: (isOpen: boolean) => void;
  windowWidth?: number; // যদি App.tsx থেকে এটি পাস করেন
}

const Root: React.FC<RootProps> = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-[#080a11] transition-colors duration-300 overflow-x-hidden">
      {/* Sidebar Component */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div 
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out ${
          sidebarOpen ? 'md:pl-[300px]' : 'md:pl-[80px]'
        }`}
      >
        {/* Navbar Component */}
        <Navbar 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen} 
        />

        {/* Main Content Area */}
        <main className="md:p-2 lg:p-3 flex-1">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="container mx-auto"
          >
            {/* এখানে রাউট অনুযায়ী বিভিন্ন পেজ রেন্ডার হবে */}
            <Outlet />
          </motion.div>
        </main>
      </div>
      
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[45] md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Root;