'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import Cookies from 'js-cookie';
import toast from 'react-hot-toast';
import {
  LayoutDashboard, Wrench, FolderOpen, Users, MessageSquare,
  Star, FileText, Settings, LogOut, X, Menu,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard, exact: true },
  { label: 'Dịch vụ', href: '/admin/dich-vu', icon: Wrench },
  { label: 'Dự án', href: '/admin/du-an', icon: FolderOpen },
  { label: 'Nhân công', href: '/admin/nhan-cong', icon: Users },
  { label: 'Liên hệ', href: '/admin/lien-he', icon: MessageSquare },
  { label: 'Đánh giá', href: '/admin/testimonials', icon: Star },
  { label: 'Blog', href: '/admin/blog', icon: FileText },
  { label: 'Cài đặt', href: '/admin/cai-dat', icon: Settings },
];

function SidebarContent({ onClose }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    Cookies.remove('admin_token');
    toast.success('Đã đăng xuất');
    router.push('/admin/login');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-5 border-b border-dark-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-black text-sm">TG</span>
          </div>
          <div>
            <p className="font-heading font-bold text-white text-sm">Admin CMS</p>
            <p className="text-dark-400 text-xs">Thợ Giỏi</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-dark-400 hover:text-white lg:hidden">
            <X size={20} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn('admin-sidebar-link', isActive && 'active')}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-dark-700">
        <Link
          href="/"
          target="_blank"
          className="admin-sidebar-link text-dark-400 hover:text-white mb-1 block text-xs"
        >
          Xem website →
        </Link>
        <button onClick={handleLogout} className="admin-sidebar-link text-dark-400 w-full hover:bg-red-900/20 hover:text-red-400">
          <LogOut size={18} />
          Đăng xuất
        </button>
      </div>
    </div>
  );
}

export default function AdminSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-60 bg-dark-800 border-r border-dark-700 min-h-screen flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 w-10 h-10 bg-dark-800 border border-dark-700 rounded-lg flex items-center justify-center text-white shadow-lg"
      >
        <Menu size={20} />
      </button>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-64 bg-dark-800 h-full shadow-2xl">
            <SidebarContent onClose={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
