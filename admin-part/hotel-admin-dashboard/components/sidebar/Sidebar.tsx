import React, { useState } from 'react';
import SidebarItem from './SidebarItem';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`bg-purple-500 transition-all duration-300 ${isOpen ? 'w-1/4' : 'w-16'}`}>
      <button onClick={toggleSidebar} className="p-2 text-white">
        {isOpen ? 'Collapse' : 'Expand'}
      </button>
      <div className={`flex flex-col ${isOpen ? 'block' : 'hidden'}`}>
        <SidebarItem label="Dashboard" />
        <SidebarItem label="Settings" />
        <SidebarItem label="Profile" />
        <SidebarItem label="Logout" />
      </div>
    </div>
  );
};

export default Sidebar;