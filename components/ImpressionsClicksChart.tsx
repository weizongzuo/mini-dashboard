"use client";

import { useMemo } from "react";
import type { DailyMetric } from "@/lib/types";
import { useEChart, type ChartOption } from "./useEChart";

const fmt = new Intl.NumberFormat("zh-CN");

export default function ImpressionsClicksChart({ data }: { data: DailyMetric[] }) {
  const option = useMemo<ChartOption>(
    () => ({
      color: ["#4c7bf4", "#f08c3a"],
      tooltip: {
        trigger: "axis",
        valueFormatter: (v: unknown) => fmt.format(Number(v)),
      },
      legend: { data: ["曝光量", "点击量"], top: 0 },
      grid: { left: 56, right: 56, top: 40, bottom: 32 },
      xAxis: {
        type: "category",
        data: data.map((d) => d.date.slice(5)),
        axisTick: { alignWithLabel: true },
      },
      yAxis: [
        {
          type: "value",
          name: "曝光量",
          axisLabel: { formatter: (v: number) => `${v / 1000}k` },
        },
        {
          type: "value",
          name: "点击量",
          splitLine: { show: false },
        },
      ],
      series: [
        {
          name: "曝光量",
          type: "bar",
          yAxisIndex: 0,
          barMaxWidth: 18,
          data: data.map((d) => d.impressions),
        },
        {
          name: "点击量",
          type: "line",
          yAxisIndex: 1,
          smooth: true,
          symbolSize: 5,
          data: data.map((d) => d.clicks),
        },
      ],
    }),
    [data],
  );

  const ref = useEChart(option);
  return <div ref={ref} style={{ width: "100%", height: 340 }} />;
}
