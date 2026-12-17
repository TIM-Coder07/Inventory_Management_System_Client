
interface TotalOrdersCardProps {
  totalOrders: number;
  previousOrders: number;
  ordersChangePercent: number | null;
  loading?: boolean;
}

export default function TotalOrdersCard({
  totalOrders,
  previousOrders,
  ordersChangePercent,
  loading = false,
}: TotalOrdersCardProps) {
  const isPositive =
    ordersChangePercent !== null && ordersChangePercent >= 0;

  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Total Orders
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {loading ? (
              <span className="inline-block h-9 w-20 animate-pulse rounded bg-muted" />
            ) : (
              totalOrders.toLocaleString()
            )}
          </h2>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
          <span className="text-xl">📦</span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm">
        {loading ? (
          <span className="h-4 w-32 animate-pulse rounded bg-muted" />
        ) : (
          <>
            {ordersChangePercent === null ? (
              <span className="font-medium text-muted-foreground">
                No previous month data
              </span>
            ) : (
              <span
                className={
                  isPositive
                    ? "font-semibold text-green-600"
                    : "font-semibold text-red-600"
                }
              >
                {isPositive ? "+" : ""}
                {ordersChangePercent}%
              </span>
            )}

            <span className="text-muted-foreground">
              vs last month
            </span>
          </>
        )}
      </div>

      {!loading && (
        <p className="mt-2 text-xs text-muted-foreground">
          Previous month: {previousOrders.toLocaleString()} orders
        </p>
      )}
    </div>
  );
}
