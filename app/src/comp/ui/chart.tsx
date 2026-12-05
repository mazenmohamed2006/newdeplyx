"use client";

import { createContext, useContext, type CSSProperties, type ComponentProps } from "react";
import { ResponsiveContainer, Tooltip } from "recharts";

export type ChartConfig = Record<string, { label: string; color: string }>;

const ChartContext = createContext<ChartConfig>({});

export function ChartContainer({ config, children, className }: {
  config: ChartConfig;
  children: ComponentProps<typeof ResponsiveContainer>["children"];
  className?: string;
}) {
  const colors = Object.fromEntries(
    Object.entries(config).map(([key, item]) => [`--color-${key}`, item.color]),
  ) as CSSProperties;

  return (
    <ChartContext.Provider value={config}>
      <div data-slot="chart" style={colors}
        className={`flex justify-center text-xs [&_.recharts-layer]:outline-none [&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none ${className ?? ""}`}>
        <ResponsiveContainer initialDimension={{ width: 192, height: 192 }}>
          {children}
        </ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

export const ChartTooltip = Tooltip;

export function ChartTooltipContent({ active, payload }: ComponentProps<typeof Tooltip<number, string>>) {
  const config = useContext(ChartContext);
  const item = payload?.[0];
  const key: string | undefined = item?.payload?.key;
  const category = key ? config[key] : undefined;

  if (!active || !item || !category) return null;

  return (
    <div className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs text-neutral-900 shadow-md">
      <span className="size-2.5 rounded-sm" style={{ backgroundColor: category.color }} />
      <span>{category.label}</span>
      <span className="ml-2 font-mono font-medium tabular-nums">{item.value}</span>
    </div>
  );
}
