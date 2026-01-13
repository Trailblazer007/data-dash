"use client";

import { useAuth } from "@/lib/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDashboardData } from "@/lib/useDashboardData";
import dynamic from "next/dynamic";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const { users, revenue, churn, loading: dataLoading } = useDashboardData();
  const [displayName, setDisplayName] = useState("");
  const router = useRouter();

  const RevenueChart = dynamic(() => import("@/components/RevenueChart"), {
    ssr: false,
    loading: () => <p>Loading chart...</p>,
  });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
    // Pull name from localStorage
    const savedName = localStorage.getItem("userName");
    setDisplayName(savedName || "User");
  }, [user, authLoading, router]);

  if (authLoading || dataLoading || !user) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
        Welcome back, {displayName}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-4 rounded shadow">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Monthly Users
          </p>
          <p className="text-2xl font-bold">{users}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-4 rounded shadow">
          <p className="text-sm text-gray-500 dark:text-gray-400">Revenue</p>
          <p className="text-2xl font-bold">${revenue}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-4 rounded shadow">
          <p className="text-sm text-gray-500 dark:text-gray-400">Churn</p>
          <p className="text-2xl font-bold">{churn}</p>
        </div>
      </div>

      <div className="mt-8 bg-white dark:bg-gray-800 p-4 rounded shadow">
        <RevenueChart revenue={revenue} />
      </div>
    </div>
  );
}
