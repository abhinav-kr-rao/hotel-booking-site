import React from 'react';

interface SidebarItemProps {
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ label, icon, onClick }) => {
  return (
    <div className="flex items-center p-2 cursor-pointer hover:bg-purple-600" onClick={onClick}>
      {icon && <span className="mr-2">{icon}</span>}
      <span>{label}</span>
    </div>
  );
};

export default SidebarItem;