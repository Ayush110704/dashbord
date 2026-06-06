import React from 'react';

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Accounts</p>
              <p className="text-2xl font-bold text-gray-800">1,234</p>
            </div>
            <span className="text-3xl">📊</span>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Active Leads</p>
              <p className="text-2xl font-bold text-gray-800">56</p>
            </div>
            <span className="text-3xl">🎯</span>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Closed Deals</p>
              <p className="text-2xl font-bold text-gray-800">23</p>
            </div>
            <span className="text-3xl">🤝</span>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Feedback</p>
              <p className="text-2xl font-bold text-gray-800">128</p>
            </div>
            <span className="text-3xl">💬</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;