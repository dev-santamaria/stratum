"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, FileText, Briefcase, Mail, Layers } from "lucide-react";

export function MobilePwaBar() {
  const pathname = usePathname();

  const items = [
    {
      label: "Home",
      href: "/",
      icon: Compass,
      isActive: pathname === "/",
    },
    {
      label: "Services",
      href: "/services",
      icon: Layers,
      isActive: pathname.startsWith("/services"),
    },
    {
      label: "Our Work",
      href: "/portfolio",
      icon: Briefcase,
      isActive: pathname.startsWith("/portfolio"),
    },
    {
      label: "Insights",
      href: "/insights",
      icon: FileText,
      isActive: pathname.startsWith("/insights") || pathname.startsWith("/blogs"),
    },
    {
      label: "Contact",
      href: "/contact",
      icon: Mail,
      isActive: pathname.startsWith("/contact"),
      highlight: true,
    },
  ];

  return (
    <aside
      aria-label="Mobile Navigation"
      className="fixed bottom-0 inset-x-0 z-40 sm:hidden border-t border-[#C2D2E2] bg-[#E5EDF5]/98 dark:bg-[#091D30]/98 backdrop-blur-md px-2 py-1.5 shadow-lg"
    >
      <nav className="flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          if (item.highlight) {
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex flex-col items-center justify-center px-3 py-1 rounded-[2px] bg-[#167D3C] text-white font-semibold text-[10px]"
              >
                <Icon className="size-4 mb-0.5" />
                <span>{item.label}</span>
              </Link>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center px-2 py-1 text-[10px] transition-colors ${
                item.isActive
                  ? "text-[#061E34] dark:text-white font-bold"
                  : "text-[#35526E] dark:text-slate-300"
              }`}
            >
              <Icon className="size-4 mb-0.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
