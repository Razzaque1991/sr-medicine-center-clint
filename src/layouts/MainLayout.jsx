import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Shared/Navbar';
import Footer from '../components/Shared/Footer';
import Sidebar from '../components/Shared/Sidebar';

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  return (
    <div className="flex flex-col min-h-screen">
 
      <Navbar toggleSidebar={toggleSidebar} />

      <div className="flex flex-grow relative bg-gray-50">

        {/* Sidebar */}
        <aside
          className={`
            fixed md:static top-0 left-0 z-30 h-full w-48
            bg-white border-r border-gray-200
            transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            md:translate-x-0
          `}
        >
          <Sidebar />
        </aside>

        
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-20 md:hidden"
            onClick={toggleSidebar}
          />
        )}

        {/* Main Content */}
        <main className="flex-grow w-full overflow-auto p-4 md:ml-48">
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default MainLayout;
