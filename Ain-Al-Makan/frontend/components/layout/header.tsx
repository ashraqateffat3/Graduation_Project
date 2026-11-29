"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { UserMenu, type UserInfo } from "@/components/layout/user-menu";

export function Header({ user }: { user?: UserInfo })  {
  const router = useRouter();
  const [value, setValue] = useState("");

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = value.trim();
    router.push(q ? `/events?q=${encodeURIComponent(q)}` : "/events");
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-border px-7">
      <form
        onSubmit={handleSearch}
        className="neon-panel flex w-96 items-center gap-2 px-4 py-2.5 text-sm text-muted-foreground"
      >
        <Search size={16} />
        <input
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search events or areas..."
          aria-label="Search events or areas"
          className="flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
        />
      </form>

      <div className="flex items-center gap-4">
        <button aria-label="Notifications" className="relative text-muted-foreground hover:text-foreground">
          <Bell size={20} />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-danger shadow-[0_0_8px_#fb3b6b]" />
        </button>

      <UserMenu user={user} />
      </div>
    </header>
  );
}