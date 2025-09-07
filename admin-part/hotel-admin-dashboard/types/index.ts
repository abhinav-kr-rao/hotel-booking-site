export type SidebarItem = {
  id: string;
  label: string;
  icon?: React.ReactNode;
  path: string;
};

export type SidebarProps = {
  items: SidebarItem[];
  isOpen: boolean;
  onToggle: () => void;
};