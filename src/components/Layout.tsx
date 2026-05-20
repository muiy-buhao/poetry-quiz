
import { useLocation, Link } from 'react-router-dom';
import { Home as HomeIcon, BookOpen, Play } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { path: '/', icon: HomeIcon, label: '首页' },
  { path: '/practice', icon: Play, label: '练习' },
  { path: '/library', icon: BookOpen, label: '题库' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div className="min-h-screen pb-20">
      {children}
      
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 shadow-lg">
        <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center justify-center w-full h-full transition-colors",
                  isActive ? "text-red-700" : "text-stone-400 hover:text-stone-600"
                )}
              >
                <item.icon
                  size={24}
                  className={cn(
                    "mb-1",
                    isActive ? "text-red-700" : ""
                  )}
                />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
