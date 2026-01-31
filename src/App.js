import React from "react";
import Calculator from "./Components/Calculator";
import History from "./Components/History";


function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4 md:p-8 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(99, 102, 241, 0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <header className="mb-8 pt-4">
          <div className="border-b border-gray-200/60 pb-6 backdrop-blur-sm">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
              Calculator API
            </h1>
            <p className="text-gray-600 text-sm font-medium">Enterprise-grade calculation service with history tracking</p>
          </div>
        </header>
        <div className="flex flex-col lg:flex-row gap-6">
          <Calculator />
          <History />
        </div>
      </div>
    </div>
  );
}


export default App;