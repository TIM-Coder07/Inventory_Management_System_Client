
"use client";

import RevenueCard from "@/components/DashBoardUI/RevenueCard";
import TotalOrdersCard from "@/components/DashBoardUI/TotalOrdersCard";
import { useDashboardSearch } from "@/context/DashboardSearchContext";
import { useEffect, useState } from "react";

// ======================================
// Types
// ======================================

interface RevenueSummary {
  totalRevenue: number;
  previousRevenue: number;
  changePercent: number | null;

  totalSales?: number;
  previousSales?: number;
  salesChangePercent?: number | null;

  totalOrders: number;
  previousOrders: number;
  ordersChangePercent: number | null;

  totalQuantity?: number;
  previousQuantity?: number;
}

interface RevenueResponse {
  success: boolean;
  message?: string;
  summary: RevenueSummary;
}

// ======================================
// Dashboard Page
// ======================================

export default function DashboardPage() {
  const { search } = useDashboardSearch();

  // Revenue states
  const [revenue, setRevenue] = useState(0);
  const [changePercent, setChangePercent] = useState<number | null>(null);

  // Orders states
  const [totalOrders, setTotalOrders] = useState(0);
  const [previousOrders, setPreviousOrders] = useState(0);
  const [ordersChangePercent, setOrdersChangePercent] =
    useState<number | null>(null);

  // Common states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ======================================
  // Fetch Dashboard Revenue & Orders
  // ======================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams();

        if (search?.trim()) {
          params.set("search", search.trim());
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/sales/revenue?${params.toString()}`,
          {
            method: "GET",
            signal: controller.signal,
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load dashboard data");
        }

        const data: RevenueResponse = await response.json();

        if (!data.success || !data.summary) {
          throw new Error(
            data.message || "Invalid dashboard response"
          );
        }

        const summary = data.summary;

        // Update Revenue
        setRevenue(summary.totalRevenue ?? 0);
        setChangePercent(summary.changePercent ?? null);

        // Update Total Orders
        setTotalOrders(summary.totalOrders ?? 0);
        setPreviousOrders(summary.previousOrders ?? 0);
        setOrdersChangePercent(
          summary.ordersChangePercent ?? null
        );
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        console.error("Dashboard fetch error:", err);

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchDashboardData();

    return () => {
      controller.abort();
    };
  }, [search]);

  // ======================================
  // UI
  // ======================================

  return (
    <div className="space-y-6">
      {/* Dashboard Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Dashboard
        </h1>

        <p className="text-sm text-muted-foreground">
          Overview of your inventory and business performance.
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Dashboard Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Revenue Card */}
        <RevenueCard
          title="Total Revenue"
          description="Revenue generated this month"
          revenue={revenue}
          changePercent={changePercent ?? 0}
          loading={loading}
        />

        {/* Total Orders Card */}
        <TotalOrdersCard
          totalOrders={totalOrders}
          previousOrders={previousOrders}
          ordersChangePercent={ordersChangePercent}
          loading={loading}
        />
      </div>
    </div>
  );
}
