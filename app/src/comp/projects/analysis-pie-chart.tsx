"use client";

import { useState, type ComponentProps } from "react";
import { Pie, PieChart, Sector } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "../ui/chart";

const colors = ["#5aafe9", "#0097f7", "#088de1", "#1070c5", "#15345c", "#2678ad", "#82c7f4"];

function ActiveSlice(props: unknown) {
  const sector = props as ComponentProps<typeof Sector>;
  return (
    <Sector
      {...sector}
      innerRadius={Math.max(0, (sector.innerRadius ?? 0) - 4)}
      outerRadius={(sector.outerRadius ?? 0) + 6}
      data-active-slice=""
    />
  );
}

export function AnalysisPieChart({ technologies }: { technologies: readonly [name: string, count: number][] }) {
  const [hovered, setHovered] = useState<number>();
  const [focused, setFocused] = useState<number>();
  const [selected, setSelected] = useState<number>();
  const activeIndex = hovered ?? focused ?? selected;

  const data = technologies.map(([name, count], index) => ({
    key: `technology-${index}`,
    name,
    count,
    fill: `var(--color-technology-${index})`,
  }));
  const config: ChartConfig = Object.fromEntries(data.map(({ key, name }, index) => [
    key,
    { label: name, color: colors[index % colors.length] },
  ]));
  const total = data.reduce((sum, item) => sum + item.count, 0);
  const active = activeIndex === undefined ? undefined : data[activeIndex];

  function toggleSelection(index: number) {
    setSelected((previous) => previous === index ? undefined : index);
  }

  return (
    <figure aria-label="Detected technology distribution"
      className="mx-auto flex max-w-xl flex-col items-center justify-center gap-5 py-7 sm:flex-row sm:gap-10">
      <div className="shrink-0 text-center">
        <ChartContainer config={config} className="mx-auto size-36 sm:size-48">
          <PieChart accessibilityLayer margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Pie
              data={data}
              dataKey="count"
              nameKey="name"
              innerRadius="57%"
              outerRadius="91%"
              startAngle={108}
              endAngle={468}
              stroke="none"
              isAnimationActive={false}
              activeIndex={activeIndex}
              activeShape={ActiveSlice}
              onMouseEnter={(_, index) => setHovered(index)}
              onMouseLeave={() => setHovered(undefined)}
              onClick={(_, index) => toggleSelection(index)}
            />
          </PieChart>
        </ChartContainer>
        <p aria-live="polite" className="mt-2 min-h-5 max-w-48 text-sm font-medium tabular-nums">
          {active && total > 0 ? `${active.name} · ${Math.round(active.count * 100 / total)}%` : `${total} technology occurrences`}
        </p>
      </div>
      <figcaption className="w-full max-w-60 sm:w-auto sm:border-l sm:border-neutral-300 sm:py-4 sm:pl-8">
        <h3 className="mb-2 text-sm font-semibold">Detected technologies</h3>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-neutral-600 sm:grid-cols-1 sm:text-sm">
          {data.map(({ key, name, count }, index) => (
            <li key={key}>
              <button
                type="button"
                aria-pressed={selected === index}
                data-active={activeIndex === index}
                className="flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-left hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-indigo-600 data-[active=true]:bg-indigo-50 data-[active=true]:text-indigo-950"
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(undefined)}
                onFocus={() => setFocused(index)}
                onBlur={() => setFocused(undefined)}
                onClick={() => toggleSelection(index)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setSelected(undefined);
                    setFocused(undefined);
                    setHovered(undefined);
                  }
                }}
              >
                <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: config[key].color }} aria-hidden="true" />
                <span>{name}<span className="sr-only">, {count} occurrences</span></span>
              </button>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
