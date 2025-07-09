import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Shared/Navbar';
import Footer from '../components/Shared/Footer';
import Sidebar from '../components/Shared/Sidebar';
 

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="flex flex-grow">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-100 border-r border-gray-300">
          <Sidebar />
        </aside>

        {/* Main content */}
        <main className="flex-grow p-6 bg-white">
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default MainLayout;
