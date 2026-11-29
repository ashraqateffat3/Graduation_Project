"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  ShieldAlert,
  Upload,
  MessageSquare,
  Settings,
  History as HistoryIcon,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/areas", label: "Areas", icon: Building2 },
  { href: "/events", label: "Events", icon: ShieldAlert },
  { href: "/upload", label: "Upload Video", icon: Upload },
  { href: "/chat", label: "AI Assistant", icon: MessageSquare },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/occupancy", label: "Occupancy History", icon: HistoryIcon },
];

export function Sidebar() {
  const pathname = usePathname();
  // Whether the sidebar is collapsed to icons only
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "flex shrink-0 flex-col border-r border-border bg-[#07041a] p-3 transition-all duration-200",
        collapsed ? "w-[72px]" : "w-60"
      )}
    >
      {/* Logo + name (the text is hidden when collapsed) */}
      <div className="flex items-center gap-3 px-2 pb-6">
        <Logo size={34} />
        {!collapsed && (
          <div>
            <p className="font-bold text-white">Ain Al-Makan</p>
            <p className="text-[11px] text-muted-foreground">Eye of the Place</p>
          </div>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              // Native tooltip, useful when only icons are visible
              title={label}
              className={cn(
                "flex items-center gap-3 rounded-lg border border-transparent px-3.5 py-2.5 text-sm text-muted-foreground transition-all hover:bg-muted hover:text-foreground",
                collapsed && "justify-center px-0",
                active &&
                  "border-primary bg-primary/15 text-white shadow-[0_0_14px_rgba(217,70,239,0.35)]"
              )}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && label}
            </Link>
          );
        })}
      </nav>

      {/* Collapse / expand button */}
      <button
        onClick={() => setCollapsed((prev) => !prev)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={cn(
          "mt-2 flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm text-muted-foreground transition-all hover:bg-muted hover:text-foreground",
          collapsed && "justify-center px-0"
        )}
      >
        {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        {!collapsed && "Collapse"}
      </button>
    </aside>
  );
}