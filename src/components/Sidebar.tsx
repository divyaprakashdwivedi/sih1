import React from 'react';
import { Home, TrendingUp, Repeat, FileText, BookOpen, HelpCircle, LogOut, Sprout } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

type Props = {
  open?: boolean;
  onClose?: () => void;
};

const Sidebar = ({ open = false, onClose }: Props) => {
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: TrendingUp, label: 'Price Prediction', path: '/price-prediction' },
    { icon: Repeat, label: 'Simulated Hedging', path: '/simulate-trade' },
    { icon: FileText, label: 'E-Contracts', path: '/e-contracts' },
    { icon: BookOpen, label: 'Learning Center', path: '/learning-center' },
  ];

  const bottomItems = [
    { icon: HelpCircle, label: 'Help & Support', path: '/help' },
    { icon: LogOut, label: 'Logout', path: '/login' },
  ];

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:block w-64 bg-gray-50 border-r">
        <div className="p-6 border-b border-green-700">
          <div className="flex items-center gap-2">
            <Sprout className="w-8 h-8" />
            <h1 className="text-2xl font-bold">AgriHedge</h1>
          </div>
        </div>

        <nav className="flex-1 py-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-6 py-3 transition-all ${
                  isActive
                    ? 'bg-green-700 border-l-4 border-green-400'
                    : 'hover:bg-green-700/50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-green-700">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center gap-3 px-6 py-3 hover:bg-green-700/50 transition-all"
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </aside>

      {/* Mobile sliding drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transform ${open ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-200`}
        aria-hidden={!open}
      >
        {/* backdrop */}
        <div className="absolute inset-0 bg-black/40" onClick={onClose} />
        {/* drawer */}
        <nav className="relative w-64 h-full bg-white border-r p-4">
          <button className="mb-4 p-2 rounded hover:bg-gray-100" onClick={onClose} aria-label="Close sidebar">
            Close
          </button>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-6 py-3 transition-all ${
                  isActive
                    ? 'bg-green-700 text-white'
                    : 'text-gray-700 hover:bg-green-100'
                }`}
                onClick={onClose}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
