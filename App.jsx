import React, { useEffect, useState } from "react";

export default function App() {
  const [data, setData] = useState({
    totalWaste: "2.4T",
    recyclingRate: "89%",
    co2Reduction: "342kg",
    binStatus: "Active",
    lastUpdated: "5 min ago",
    fillLevel: "85%",
  });

  useEffect(() => {
    // Example: fetch data from Flask/Firebase backend
    // fetch("https://your-api-endpoint.com/api/dashboard")
    //   .then(res => res.json())
    //   .then(setData);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500 text-white p-2 rounded-full font-bold">♻️</div>
          <h1 className="text-xl font-semibold text-gray-800">EcoSmart</h1>
          <p className="text-gray-500 ml-2">Waste Management Dashboard</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-400">🔔</span>
          <span className="text-gray-400">👤</span>
        </div>
      </header>

      {/* Summary Card */}
      <section className="bg-emerald-100 m-6 p-6 rounded-2xl shadow-md text-center">
        <h2 className="text-2xl font-semibold text-emerald-800">
          🌍 You saved <b>{data.co2Reduction}</b> of waste!
        </h2>
        <p className="text-gray-700 mt-1">
          Keep making our planet cleaner every day ✨
        </p>

        <div className="flex justify-center gap-8 mt-4">
          <div>
            <p className="text-2xl font-bold text-emerald-700">
              {data.recyclingRate}
            </p>
            <p className="text-gray-600 text-sm">Recycling Rate</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-emerald-700">
              {data.totalWaste}
            </p>
            <p className="text-gray-600 text-sm">This Month</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-emerald-700">-15%</p>
            <p className="text-gray-600 text-sm">CO₂ Reduced</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
        <div className="bg-white p-5 rounded-xl shadow text-center">
          <p className="text-gray-500">Total Waste Collected</p>
          <h3 className="text-2xl font-bold text-emerald-700">{data.totalWaste}</h3>
          <p className="text-emerald-500 text-sm mt-1">↑ +12% vs last month</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow text-center">
          <p className="text-gray-500">Recycling Rate</p>
          <h3 className="text-2xl font-bold text-emerald-700">{data.recyclingRate}</h3>
          <p className="text-emerald-500 text-sm mt-1">↑ +5% improvement</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow text-center">
          <p className="text-gray-500">CO₂ Reduction</p>
          <h3 className="text-2xl font-bold text-emerald-700">{data.co2Reduction}</h3>
          <p className="text-emerald-500 text-sm mt-1">↑ This month</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow text-center">
          <p className="text-gray-500">Bin Status</p>
          <h3 className="text-2xl font-bold text-emerald-700">{data.binStatus}</h3>
          <p className="text-amber-500 text-sm mt-1">↓ Last updated {data.lastUpdated}</p>
        </div>
      </section>

      {/* Bin List */}
      <section className="m-6 bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">Smart Bin Overview</h2>
        <div className="flex justify-between items-center bg-red-50 p-4 rounded-xl">
          <div>
            <h3 className="font-bold text-gray-700">🗑 Bin 001 — Park Avenue</h3>
            <p className="text-gray-500 text-sm">Fill Level: {data.fillLevel}</p>
          </div>
          <div className="bg-red-500 w-4 h-4 rounded-full animate-pulse"></div>
        </div>
      </section>
    </div>
  );
}
