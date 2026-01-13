"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar({
  collapsed,
  setCollapsed,
}: {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) {
  const pathname = usePathname();

  const links = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Analytics", href: "/dashboard/analytics" },
    { name: "Settings", href: "/dashboard/settings" },
  ];

  return (
    <div
      className={`border-r transition-all ${
        collapsed ? "w-16" : "w-64"
      } bg-white dark:bg-gray-800`}
    >
      <div className="p-4 flex justify-between items-center">
        {!collapsed && <span className="font-bold">DataDash</span>}
        <button onClick={() => setCollapsed(!collapsed)}>☰</button>
      </div>

      <nav className="mt-4">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`block px-4 py-2 ${
                active
                  ? "bg-black text-white"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              {!collapsed && link.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
