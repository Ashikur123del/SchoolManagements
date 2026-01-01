import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// Components & Layouts
import Root from './RootLayout/Root';
import RegistrationForm from './Pages/StudentsInfo/RegistrationForm';
import RegistrationExcel from './Pages/StudentsInfo/RegistrationEexcel';
import Dashboard from './Pages/Dashboards/Dashboard';
import UpdateProfile from './Pages/StudentsInfo/UpdateProfile';
import UpdateBasicInfo from './Pages/StudentsInfo/UpdateBasicInfo';
import UpdateClassInfo from './Pages/StudentsInfo/UpdateClassInfo';
import UpdateStatus from './Pages/StudentsInfo/UpdateStatus';


const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [windowWidth, setWindowWidth] = useState<number>(window.innerWidth);

  useEffect(() => {
    const handleResize = (): void => {
      const currentWidth = window.innerWidth;
      setWindowWidth(currentWidth);
      
      // ব্রেকিং পয়েন্ট: ১০২৪ পিক্সেলের নিচে থাকলে অটোমেটিক সাইডবার বন্ধ হবে
      if (currentWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    window.addEventListener('resize', handleResize);
    
    // ইনিশিয়াল চেক
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Router>
      <AnimatePresence>
        {/* মোবাইল বা ছোট স্ক্রিনে সাইডবার খোলা থাকলে ব্যাকড্রপ ওভারলে */}
        {sidebarOpen && windowWidth < 1024 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[45] lg:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <Routes>
        <Route 
          path="/" 
          element={
            <Root 
              sidebarOpen={sidebarOpen} 
              setSidebarOpen={setSidebarOpen} 
              windowWidth={windowWidth} 
            />
          }
        >
          {/* Dashboard */}
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />

          {/* Student Information Section */}
          <Route path="students">
            <Route path="registration/form" element={<RegistrationForm/>} />
            <Route path="registration/excel" element={<RegistrationExcel />} />
            <Route path="update/profile" element={<UpdateProfile />} />
            <Route path="update/basic-info" element={<UpdateBasicInfo />} />
            <Route path="update/class-info" element={<UpdateClassInfo />} />
            <Route path="update/status" element={<UpdateStatus />} />
            <Route path="migration/with-merit" element={<div>Migration With Merit</div>} />
            <Route path="migration/without-merit" element={<div>Migration Without Merit</div>} />
            <Route path="migration/pushback" element={<div>Migration Pushback</div>} />
            <Route path="summary/view" element={<div>Student Summary View</div>} />
            <Route path="details/list" element={<div>Student List</div>} />
            <Route path="details/taught" element={<div>Taught List</div>} />
            <Route path="details/migrated" element={<div>Migrated List</div>} />
            <Route path="details/glance" element={<div>At a Glance</div>} />
            <Route path="details/search" element={<div>Quick Search</div>} />
          </Route>

          {/* Teacher Information Section */}
          <Route path="teachers">
            <Route path="registration/form" element={<div>Teacher Registration Form</div>} />
            <Route path="registration/excel" element={<div>Teacher Excel Form</div>} />
            <Route path="assign/shift" element={<div>Shift Assign</div>} />
            <Route path="assign/class" element={<div>Class Teacher Assign</div>} />
            <Route path="assign/subject" element={<div>Subject Teacher Assign</div>} />
            <Route path="update/profile" element={<div>Teacher Profile Update</div>} />
            <Route path="update/basic" element={<div>Teacher Basic Info</div>} />
            <Route path="update/status" element={<div>Teacher Status</div>} />
            <Route path="details/list" element={<div>Teacher List</div>} />
          </Route>

          {/* Student Attendance Section */}
          <Route path="attendance/student">
            <Route path="mapping" element={<div>Device Mapping</div>} />
            <Route path="time-config" element={<div>Time Config</div>} />
            <Route path="sms-template" element={<div>SMS Template</div>} />
            <Route path="take/section" element={<div>Section Attendance</div>} />
            <Route path="take/exam" element={<div>Exam Attendance</div>} />
            <Route path="report/sheet" element={<div>Attendance Sheet</div>} />
            <Route path="report/status" element={<div>Attendance Status</div>} />
          </Route>

          {/* Exams Section */}
          <Route path="exams">
            <Route path="setting/startup" element={<div>Exam Startup</div>} />
            <Route path="input/section" element={<div>Mark Input Section Wise</div>} />
            <Route path="result/merit" element={<div>Merit Position Process</div>} />
            <Route path="details/marksheet" element={<div>Mark Sheet View</div>} />
          </Route>

          {/* Class Test Section */}
          <Route path="class-text">
            <Route path="setting/create" element={<div>Create Class Test</div>} />
            <Route path="input/section" element={<div>CT Mark Input</div>} />
          </Route>

          {/* Fees Management Section */}
          <Route path="fees">
            <Route path="setting/startup" element={<div>Fees Startup</div>} />
            <Route path="collection/quick" element={<div>Quick Collection</div>} />
            <Route path="details/payment-info" element={<div>Payment Info</div>} />
          </Route>

          {/* Accounts Management Section */}
          <Route path="accounts">
            <Route path="setting/ledger" element={<div>Create Ledger</div>} />
            <Route path="voucher/payment" element={<div>Payment Voucher</div>} />
            <Route path="reports/balance-sheet" element={<div>Balance Sheet</div>} />
          </Route>

          {/* Settings & Support */}
          <Route path="settings/core/basic" element={<div>Basic Configuration</div>} />
          <Route path="support/token/submit" element={<div>Submit Support Token</div>} />

          {/* 404 - Not Found */}
          <Route 
            path="*" 
            element={
              <div className="flex items-center justify-center min-h-[60vh] text-center p-10">
                <div>
                  <h1 className="text-9xl font-black text-gray-200">404</h1>
                  <p className="text-xl font-bold text-red-500 mt-4 uppercase tracking-widest">
                    Page Not Found
                  </p>
                </div>
              </div>
            } 
          />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;