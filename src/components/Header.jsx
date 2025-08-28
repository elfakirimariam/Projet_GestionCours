import React from 'react';
import { Menu, Search, Bell, ChevronDown } from 'lucide-react';

const Header = ({ toggleSidebar }) => {
  return (
    <header className="bg-slate-900/95 backdrop-blur-lg border-b border-purple-500/20 px-6 py-4 sticky top-0 z-30">
      <div className="flex items-center justify-between">
        {/* Left section - Menu and Search */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={toggleSidebar}
            className="lg:hidden text-gray-400 hover:text-white focus:outline-none"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          {/* Search Bar */}
          <div className="relative hidden md:block">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Rechercher cours, étudiants..."
              className="block w-full md:w-64 lg:w-80 bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition duration-150"
            />
          </div>
        </div>

        {/* Right section - Notifications and Profile */}
        <div className="flex items-center space-x-4">
          {/* Notification Button */}
          <button 
            className="p-1 rounded-full text-gray-400 hover:text-white hover:bg-slate-700 focus:outline-none relative"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-slate-900"></span>
          </button>
          
          {/* User Profile Dropdown */}
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white text-sm font-medium">PM</span>
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-white">Prof. Martin</p>
            </div>
            <button className="text-gray-400 hover:text-white focus:outline-none">
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search - Only visible on small screens */}
      <div className="mt-3 md:hidden">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Rechercher..."
            className="block w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition duration-150"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;