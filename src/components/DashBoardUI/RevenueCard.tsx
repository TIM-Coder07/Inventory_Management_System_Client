
import { Card, CardContent } from "@/components/ui/card";
import {
  TrendingUp,
  TrendingDown,
} from "lucide-react";

interface RevenueCardProps {
  revenue: number;
  changePercent: number | null;
  title?: string;
  description?: string;
  loading?: boolean;
}

export default function RevenueCard({
  revenue,
  changePercent = 0,
  title = "Total Revenue",
  description = "Total revenue from completed sales",
  loading = false,
}: RevenueCardProps) {
  const safeRevenue = Number.isFinite(Number(revenue))
    ? Number(revenue)
    : 0;

  const safeChangePercent = Number.isFinite(Number(changePercent))
    ? Number(changePercent)
    : 0;

  const isIncrease = safeChangePercent > 0;

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              {title}
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              {loading
                ? "Loading..."
                : `৳${safeRevenue.toLocaleString("en-BD", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}`}
            </h2>

            <div className="mt-3 flex items-center gap-2">
              {loading ? (
                <span className="text-xs text-muted-foreground">
                  Loading...
                </span>
              ) : (
                <>
                  {isIncrease ? (
                    <TrendingUp className="size-4 text-green-600" />
                  ) : (
                    <TrendingDown className="size-4 text-red-600" />
                  )}

                  <span
                    className={`text-xs font-semibold ${
                      isIncrease
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {Math.abs(safeChangePercent).toFixed(2)}%
                  </span>

                  <span className="text-xs text-muted-foreground">
                    {safeChangePercent > 0
                      ? "Increase"
                      : safeChangePercent < 0
                        ? "Decrease"
                        : "No change"}{" "}
                    from last period
                  </span>
                </>
              )}
            </div>

            <p className="mt-2 text-xs text-muted-foreground">
              {description}
            </p>
          </div>

          <div className="rounded-full bg-primary/10 p-3">
            {isIncrease ? (
              <TrendingUp className="size-6 text-primary" />
            ) : (
              <TrendingDown className="size-6 text-red-600" />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
