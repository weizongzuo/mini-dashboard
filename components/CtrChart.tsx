"use client";

import { useMemo } from "react";
import type { DailyMetric } from "@/lib/types";
import { useEChart, type ChartOption } from "./useEChart";

const pct = (v: number) => `${(v * 100).toFixed(2)}%`;

export default function CtrChart({ data }: { data: DailyMetric[] }) {
  const option = useMemo<ChartOption>(
    () => ({
      color: ["#2a9d8f"],
      tooltip: {
        trigger: "axis",
        valueFormatter: (v: unknown) => pct(Number(v)),
      },
      grid: { left: 56, right: 24, top: 24, bottom: 32 },
      xAxis: {
        type: "category",
        data: data.map((d) => d.date.slice(5)),
        boundaryGap: false,
      },
      yAxis: {
        type: "value",
        scale: true,
        axisLabel: { formatter: (v: number) => `${(v * 100).toFixed(1)}%` },
      },
      series: [
        {
          name: "CTR",
          type: "line",
          smooth: true,
          symbolSize: 5,
          areaStyle: { opacity: 0.12 },
          data: data.map((d) => d.ctr),
        },
      ],
    }),
    [data],
  );

  const ref = useEChart(option);
  return <div ref={ref} style={{ width: "100%", height: 300 }} />;
}
