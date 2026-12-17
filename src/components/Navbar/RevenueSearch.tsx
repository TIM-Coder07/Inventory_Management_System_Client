
"use client";

import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface RevenueSearchProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export default function RevenueSearch({
  search,
  onSearchChange,
}: RevenueSearchProps) {
  return (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

      <Input
        type="search"
        placeholder="Search by product name or SKU..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="h-10 pl-9 pr-10"
      />

      {search && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 size-8 -translate-y-1/2"
          onClick={() => onSearchChange("")}
          aria-label="Clear search"
        >
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}
