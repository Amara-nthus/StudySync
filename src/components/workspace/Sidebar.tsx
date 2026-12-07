'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, Calendar, CheckSquare, User, LogOut } from 'lucide-react';

const navItems = [
  { href: '/', icon: LayoutGrid, label: 'Workspace' },
  { href: '/schedule', icon: Calendar, label: 'Schedule' },
  { href: '/tasks', icon: CheckSquare, label: 'Tasks' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* 1. LEFT SIDEBAR (Khusus Desktop / layar >= 768px) */}
      <aside className="hidden md:flex w-20 bg-white border-r border-[#E7E5E4] flex-col items-center justify-between py-6 shrink-0">
        <div className="flex flex-col items-center gap-6">
          <Link
            href="/"
            className="w-11 h-11 rounded-full bg-[#D96C4A] flex items-center justify-center shadow-sm"
          >
          <Image
            src="/images/app_logo.png"
            alt="StudySync"
            width={60}
            height={60}
            className="object-contain"
          />
          </Link>

          <nav className="flex flex-col gap-3 mt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.label}
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition ${
                    isActive
                      ? 'bg-[#3E2723] text-white'
                      : 'bg-[#FAF8F6] text-[#A8A29F] hover:text-[#3E2723] hover:bg-[#F7B98D]/30'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </Link>
              );
            })}
          </nav>
        </div>

        <Link
          href="/login"
          title="Keluar"
          className="w-11 h-11 rounded-full bg-[#FAF8F6] text-[#A8A29F] hover:text-[#D96C4A] flex items-center justify-center transition"
        >
          <LogOut className="w-5 h-5" />
        </Link>
      </aside>

      {/* 2. BOTTOM NAVIGATION BAR (Khusus Mobile / layar < 768px) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-[#E7E5E4] px-2 py-2 flex items-center justify-around z-40">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-1 min-w-[64px]"
            >
              <div
                className={`px-4 py-1.5 rounded-xl transition ${
                  isActive
                    ? 'bg-[#F7B98D]/35 text-[#D96C4A]'
                    : 'text-[#A8A29F]'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`text-[11px] font-semibold ${
                  isActive ? 'text-[#D96C4A]' : 'text-[#A8A29F]'
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}