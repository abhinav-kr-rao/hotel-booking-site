import Sidebar from '../components/sidebar';
import { useSidebar } from '../hooks/useSidebar';

export default function HomePage() {
  const { isOpen, toggleSidebar } = useSidebar();

  return (
    <div className="flex">
      <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
      <main className="flex-1 p-4">
        <h1 className="text-2xl font-bold">Welcome to the Hotel Admin Dashboard</h1>
        <p>This is the main content area.</p>
      </main>
    </div>
  );
}