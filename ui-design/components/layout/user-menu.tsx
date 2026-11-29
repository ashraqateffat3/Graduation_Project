"use client";

import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { DropdownMenu } from "radix-ui";
import { ChevronDown, LogOut, Settings } from "lucide-react";

// Shape of the user object that comes from the Google session
export type UserInfo = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

// Role is still a placeholder. It will come from the backend later.
const ROLE = "Admin";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function UserMenu({ user }: { user?: UserInfo }) {
  const router = useRouter();

  // Fall back to the email, then to "Guest", if Google gives no name
  const displayName = user?.name ?? user?.email ?? "Guest";

  function handleLogout() {
    // Clear the session, then go back to the login page
    signOut({ callbackUrl: "/login" });
  }

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className="flex items-center gap-3 rounded-lg border border-transparent px-2 py-1.5 text-left outline-none transition-all hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:border-border data-[state=open]:bg-muted"
        >
          {user?.image ? (
            // Plain <img> is used so we don't need extra next/image config.
            // referrerPolicy avoids Google blocking the avatar request.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.image}
              alt={displayName}
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet/25 text-sm font-semibold text-violet">
              {initials(displayName)}
            </div>
          )}
          <div className="hidden sm:block">
            <p className="text-sm font-semibold leading-tight">{displayName}</p>
            <p className="text-xs text-muted-foreground">{ROLE}</p>
          </div>
          <ChevronDown size={16} className="text-muted-foreground" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-50 min-w-48 rounded-lg border border-border bg-card p-1.5 text-card-foreground shadow-[0_0_20px_rgba(139,92,246,0.2)] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
        >
          <div className="px-2.5 py-2">
            <p className="text-sm font-semibold">{displayName}</p>
            {user?.email && (
              <p className="text-xs text-muted-foreground">{user.email}</p>
            )}
          </div>

          <DropdownMenu.Separator className="my-1.5 h-px bg-border" />

          <DropdownMenu.Item
            onSelect={() => router.push("/settings")}
            className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-muted-foreground outline-none data-[highlighted]:bg-muted data-[highlighted]:text-foreground"
          >
            <Settings size={16} />
            Settings
          </DropdownMenu.Item>

          <DropdownMenu.Separator className="my-1.5 h-px bg-border" />

          <DropdownMenu.Item
            onSelect={handleLogout}
            className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-danger outline-none data-[highlighted]:bg-danger/10"
          >
            <LogOut size={16} />
            Log out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}