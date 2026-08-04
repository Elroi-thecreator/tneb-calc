"use client";
import dynamic from "next/dynamic";
import React from "react";

const RechartsWrapper = dynamic(() => import("./RechartsClient"), { ssr: false });

export default function UsageCharts({ data }: { data?: any }) {
  return <RechartsWrapper data={data} />;
}
