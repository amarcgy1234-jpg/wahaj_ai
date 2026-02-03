import React from "react";
import Sidebar from "../components/Sidebar.jsx";
import Header from "../components/Header.jsx";

const DashboardLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-white">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[260px_1fr]">
        <Sidebar />
        <main className="flex flex-col">
          <Header title={title} subtitle={subtitle} />
          <div className="flex-1 space-y-8 bg-white px-6 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
