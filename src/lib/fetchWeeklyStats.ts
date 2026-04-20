import { supabase } from "./supabase";

export interface WeeklyStats {
  totalListings: number;
  scamCount: number;
  suspiciousCount: number;
  likelyLegitCount: number;
  verifiedCount: number;
  scamPct: number;
  suspiciousPct: number;
  legitPct: number;
  sourceBreakdown: { source: string; count: number }[];
}

export async function fetchWeeklyStats(): Promise<WeeklyStats> {
  const sevenDaysAgo = new Date(
    Date.now() - 7 * 24 * 60 * 60 * 1000
  ).toISOString();

  const { data: listings, error } = await supabase
    .from("listings")
    .select("quality_label, listing_source")
    .gte("date_first_seen", sevenDaysAgo);

  if (error) throw new Error(`Supabase fetch failed: ${error.message}`);

  const rows = listings ?? [];
  const total = rows.length;

  const scamCount = rows.filter((r) => r.quality_label === "scam").length;
  const suspiciousCount = rows.filter(
    (r) => r.quality_label === "suspicious"
  ).length;
  const likelyLegitCount = rows.filter(
    (r) => r.quality_label === "likely_legit"
  ).length;
  const verifiedCount = rows.filter(
    (r) => r.quality_label === "verified"
  ).length;

  const safeTotal = total || 1;
  const scamPct = Math.round((scamCount / safeTotal) * 100);
  const suspiciousPct = Math.round((suspiciousCount / safeTotal) * 100);
  const legitPct = Math.round(
    ((likelyLegitCount + verifiedCount) / safeTotal) * 100
  );

  // Source breakdown
  const sourceCounts: Record<string, number> = {};
  for (const row of rows) {
    const src = row.listing_source ?? "Unknown";
    sourceCounts[src] = (sourceCounts[src] ?? 0) + 1;
  }

  const SOURCE_ORDER = ["Craigslist", "Greystar", "RentSFNow", "Gaetani"];
  const sourceBreakdown = SOURCE_ORDER.map((s) => ({
    source: s,
    count: sourceCounts[s] ?? 0,
  }));

  return {
    totalListings: total,
    scamCount,
    suspiciousCount,
    likelyLegitCount,
    verifiedCount,
    scamPct,
    suspiciousPct,
    legitPct,
    sourceBreakdown,
  };
}
