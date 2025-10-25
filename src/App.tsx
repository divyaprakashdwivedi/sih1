import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SimulateTrade from './pages/SimulateTrade';
import PricePrediction from './pages/PricePrediction';
import EContracts from './pages/EContracts';
import LearningCenter from './pages/LearningCenter';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 flex flex-col">
          <Header onToggleSidebar={() => setSidebarOpen(v => !v)} />
          {/* main content: stack on small screens, horizontal on md+ */}
          <main className="flex-1 p-4">
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/simulate-trade" element={<SimulateTrade />} />
              <Route path="/price-prediction" element={<PricePrediction />} />
              <Route path="/e-contracts" element={<EContracts />} />
              <Route path="/learning-center" element={<LearningCenter />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
