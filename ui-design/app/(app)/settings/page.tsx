"use client";

import { useState } from "react";
import { UserPlus, X, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Role = "admin" | "supervisor" | "viewer";

type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

type Rule = {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
};

const roleLabels: Record<Role, string> = {
  admin: "Admin",
  supervisor: "Supervisor",
  viewer: "Viewer",
};

const roleHints: Record<Role, string> = {
  admin: "Manage users, cameras and rules",
  supervisor: "View events and ask the assistant",
  viewer: "View dashboard only",
};

const initialUsers: User[] = [
  { id: "u1", name: "Ahmed Mohamed", email: "ahmed@college.edu", role: "admin" },
  { id: "u2", name: "Mona Khaled", email: "mona@college.edu", role: "supervisor" },
  { id: "u3", name: "Omar Hassan", email: "omar@college.edu", role: "supervisor" },
  { id: "u4", name: "Sara Adel", email: "sara@college.edu", role: "viewer" },
];

const initialRules: Rule[] = [
  {
    id: "restricted_area_entry",
    label: "Restricted area entry",
    description: "Flag anyone who enters a restricted zone",
    enabled: true,
  },
  {
    id: "after_hours_presence",
    label: "After-hours presence",
    description: "Flag people inside an area outside its working hours",
    enabled: true,
  },
  {
    id: "line_crossing",
    label: "Line crossing",
    description: "Flag people who cross a virtual line",
    enabled: true,
  },
  {
    id: "empty_area_presence",
    label: "Presence in empty area",
    description: "Flag people in areas that should be empty",
    enabled: false,
  },
];

const retentionOptions = [
  { value: "7", label: "7 days" },
  { value: "30", label: "30 days" },
  { value: "90", label: "90 days" },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full border transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring",
        checked
          ? "border-primary bg-primary/30 shadow-[0_0_12px_rgba(217,70,239,0.4)]"
          : "border-border bg-muted"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 h-4.5 w-4.5 rounded-full transition-all",
          checked ? "left-[22px] bg-primary" : "left-0.5 bg-muted-foreground"
        )}
        style={{ height: 18, width: 18 }}
      />
    </button>
  );
}

const selectClass =
  "h-10 rounded-lg border border-input bg-muted px-3 text-sm text-foreground outline-none transition-all focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring";

const fieldClass =
  "h-10 w-full rounded-lg border border-input bg-muted px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring";

export default function SettingsPage() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [rules, setRules] = useState<Rule[]>(initialRules);
  const [threshold, setThreshold] = useState(80);
  const [retention, setRetention] = useState("30");

  const [inviting, setInviting] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState<Role>("viewer");

  function changeRole(id: string, role: Role) {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
  }

  function removeUser(id: string) {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }

  function toggleRule(id: string, enabled: boolean) {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, enabled } : r)));
  }

  function addUser() {
    if (!newName.trim() || !newEmail.trim()) return;
    setUsers((prev) => [
      ...prev,
      {
        id: `u${Date.now()}`,
        name: newName.trim(),
        email: newEmail.trim(),
        role: newRole,
      },
    ]);
    setNewName("");
    setNewEmail("");
    setNewRole("viewer");
    setInviting(false);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage who can use the system, which events are detected, and how long
          data is kept.
        </p>
      </div>

      {/* Users and roles */}
      <Card>
        <CardHeader className="flex-row items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <CardTitle className="text-lg">Users and roles</CardTitle>
            <CardDescription>
              {users.length} people have access.
            </CardDescription>
          </div>
          <Button
            size="sm"
            variant={inviting ? "ghost" : "outline"}
            onClick={() => setInviting((v) => !v)}
          >
            {inviting ? <X size={16} /> : <UserPlus size={16} />}
            {inviting ? "Cancel" : "Add user"}
          </Button>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          {inviting && (
            <div className="grid grid-cols-1 gap-3 rounded-lg border border-accent/40 bg-accent/5 p-4 md:grid-cols-4">
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Full name"
                aria-label="Full name"
                className={fieldClass}
              />
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                className={fieldClass}
              />
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as Role)}
                aria-label="Role"
                className={selectClass}
              >
                {(Object.keys(roleLabels) as Role[]).map((r) => (
                  <option key={r} value={r}>
                    {roleLabels[r]}
                  </option>
                ))}
              </select>
              <Button
                size="sm"
                className="h-10"
                disabled={!newName.trim() || !newEmail.trim()}
                onClick={addUser}
              >
                Add user
              </Button>
            </div>
          )}

          {users.map((user) => (
            <div
              key={user.id}
              className="flex flex-col gap-3 rounded-lg border border-border bg-muted/40 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet/25 text-sm font-semibold text-violet">
                  {initials(user.name)}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex flex-col">
                  <select
                    value={user.role}
                    onChange={(e) => changeRole(user.id, e.target.value as Role)}
                    aria-label={`Role for ${user.name}`}
                    className={selectClass}
                  >
                    {(Object.keys(roleLabels) as Role[]).map((r) => (
                      <option key={r} value={r}>
                        {roleLabels[r]}
                      </option>
                    ))}
                  </select>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Remove ${user.name}`}
                  onClick={() => removeUser(user.id)}
                  className="hover:text-danger"
                >
                  <Trash2 size={18} />
                </Button>
              </div>
            </div>
          ))}

          <p className="text-xs text-muted-foreground">
            Admin: {roleHints.admin}. Supervisor: {roleHints.supervisor}.
            Viewer: {roleHints.viewer}.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Detection rules */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Detection rules</CardTitle>
            <CardDescription>
              Choose which events are recorded during analysis.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex flex-col gap-4">
              {rules.map((rule) => (
                <div
                  key={rule.id}
                  className="flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold">{rule.label}</p>
                    <p className="text-xs text-muted-foreground">
                      {rule.description}
                    </p>
                  </div>
                  <Switch
                    checked={rule.enabled}
                    onChange={(v) => toggleRule(rule.id, v)}
                    label={rule.label}
                  />
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-5">
              <div className="flex items-center justify-between">
                <label htmlFor="threshold" className="text-sm font-semibold">
                  Minimum confidence
                </label>
                <span className="text-sm font-bold text-accent">
                  {threshold}%
                </span>
              </div>
              <input
                id="threshold"
                type="range"
                min={50}
                max={99}
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="mt-3 w-full accent-primary"
              />
              <p className="mt-2 text-xs text-muted-foreground">
                Events below this confidence are ignored. A higher value means
                fewer false alarms but more missed events.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Data retention */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Data retention</CardTitle>
            <CardDescription>
              Videos and snapshots are deleted automatically after this period.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="retention" className="text-sm font-semibold">
                Keep recordings for
              </label>
              <select
                id="retention"
                value={retention}
                onChange={(e) => setRetention(e.target.value)}
                className={selectClass}
              >
                {retentionOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-xs text-muted-foreground">
              Event records stay in the log. Only the video files and snapshots
              are removed.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button size="lg">Save changes</Button>
      </div>
    </div>
  );
}