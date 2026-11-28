"use client";

import { Area, Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { BlockOf } from "@/lib/schemas";
import { useMemo } from "react";
import { useLocale } from "next-intl";
import { COLORS } from "@/lib/theme";
import { toRows } from "./toRows";

type Props = Pick<BlockOf<"chart">, "kind" | "series" | "xLabel" | "yLabel">;

const AXIS = { fontSize: 12, fill: "currentColor" };
/** Series colors, in order. */
const colors = [COLORS.accent, COLORS.ink, COLORS.muted];

/** The recharts part — loaded lazily, only in the browser. */
export default function ChartCanvas({ kind, series, xLabel, yLabel }: Props) {
  // The guide's language (ContentLocale), not the browser's: "1,5 тис." in a Ukrainian guide.
  const locale = useLocale();
  const compact = useMemo(() => new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }), [locale]);
  const rows = toRows(series);

  return (
    <div className="h-64 text-muted sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={rows} margin={{ top: 8, right: 8, bottom: 4, left: -8 }}>
          <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.15} />
          <XAxis dataKey="x" tick={AXIS} tickLine={false} axisLine={false} name={xLabel} />
          <YAxis tick={AXIS} tickLine={false} axisLine={false} width={48} tickFormatter={(v: number) => compact.format(v)} name={yLabel} />
          <Tooltip formatter={(v) => (typeof v === "number" ? v.toLocaleString(locale) : v)} />
          {series.length > 1 && <Legend iconType="circle" wrapperStyle={{ fontSize: 13 }} />}
          {series.map((s, i) => {
            const key = `s${i}`;
            const common = { dataKey: key, name: s.name, stroke: colors[i % colors.length], fill: colors[i % colors.length] };
            if (kind === "bar") return <Bar key={key} {...common} radius={[4, 4, 0, 0]} />;
            if (kind === "area") return <Area key={key} {...common} type="monotone" fillOpacity={0.15} strokeWidth={2} />;
            return <Line key={key} {...common} type="monotone" strokeWidth={2.5} dot={false} />;
          })}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
