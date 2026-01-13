"use client";

import { useTheme } from "@/lib/ThemeProvider";
import { useState, useSyncExternalStore } from "react";
import { Switch } from "@/components/ui/switch";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export default function SettingsPage() {
  const [name, setName] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("userName") || "Joe";
    }
    return "Joe";
  });

  const { theme, toggleTheme } = useTheme();

  const isClient = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (!isClient) return null;

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold mb-6">Settings</h1>

      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow mb-6">
        <p className="mb-2 dark:text-gray-200">Let us know your nickname</p>
        <input
          className="w-full border px-3 py-2 rounded dark:bg-gray-700 dark:text-white dark:border-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
          value={name}
          onChange={(e) => {
            const newName = e.target.value;
            setName(newName);
            localStorage.setItem("userName", newName);
          }}
        />
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
        <p className="mb-4 dark:text-gray-200">Theme</p>
        <div className="flex items-center justify-between">
          <span className="text-sm dark:text-gray-200">
            {theme === "dark" ? "Dark mode" : "Light mode"}
          </span>
          <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
        </div>
      </div>
    </div>
  );
}
