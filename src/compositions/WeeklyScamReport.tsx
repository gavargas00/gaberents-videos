import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  delayRender,
  continueRender,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { fetchWeeklyStats, WeeklyStats } from "../lib/fetchWeeklyStats";
import { useAnimatedCounter } from "../components/AnimatedCounter";
import { StatCard } from "../components/StatCard";
import { Watermark } from "../components/Watermark";
import { easeOutCubic } from "../lib/easing";

const { fontFamily } = loadFont();

const SAFE = 80;
const WIDTH = 1080;

function fade(
  frame: number,
  start: number,
  duration = 20
): { opacity: number } {
  return {
    opacity: interpolate(frame, [start, start + duration], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeOutCubic,
    }),
  };
}

function fadeUp(
  frame: number,
  start: number,
  duration = 20
): { opacity: number; transform: string } {
  const progress = interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  return {
    opacity: progress,
    transform: `translateY(${interpolate(progress, [0, 1], [20, 0])}px)`,
  };
}

function weekLabel(): string {
  const d = new Date();
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export const WeeklyScamReport: React.FC = () => {
  const frame = useCurrentFrame();
  const [stats, setStats] = useState<WeeklyStats | null>(null);
  const [handle] = useState(() => delayRender("Fetching weekly stats"));

  useEffect(() => {
    fetchWeeklyStats()
      .then((data) => {
        setStats(data);
        continueRender(handle);
      })
      .catch((err) => {
        console.error("fetchWeeklyStats failed:", err);
        // Use fallback data so the composition still previews
        setStats({
          totalListings: 0,
          scamCount: 0,
          suspiciousCount: 0,
          likelyLegitCount: 0,
          verifiedCount: 0,
          scamPct: 0,
          suspiciousPct: 0,
          legitPct: 0,
          sourceBreakdown: [
            { source: "Craigslist", count: 0 },
            { source: "Greystar", count: 0 },
            { source: "RentSFNow", count: 0 },
            { source: "Gaetani", count: 0 },
          ],
        });
        continueRender(handle);
      });
  }, [handle]);

  const counter = useAnimatedCounter({
    from: 0,
    to: stats?.totalListings ?? 0,
    frame,
    startFrame: 15,
    duration: 45,
  });

  if (!stats) return null;

  const maxSource = Math.max(...stats.sourceBreakdown.map((s) => s.count), 1);

  // Divider line width animation
  const dividerWidth = interpolate(frame, [65, 90], [0, WIDTH - SAFE * 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  return (
    <AbsoluteFill style={{ background: "#0f0f0f" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: `${SAFE}px`,
          display: "flex",
          flexDirection: "column",
          gap: 0,
        }}
      >
        {/* Frame 0-20: Week pill */}
        <div style={{ ...fadeUp(frame, 0, 20), marginBottom: 24 }}>
          <span
            style={{
              fontFamily,
              fontSize: 12,
              fontWeight: 600,
              color: "#0f0f0f",
              background: "#f59e0b",
              padding: "5px 14px",
              borderRadius: 999,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            SF Rental Report · Week of {weekLabel()}
          </span>
        </div>

        {/* Frame 15-60: Animated counter */}
        <div
          style={{
            fontFamily,
            fontSize: 96,
            fontWeight: 800,
            color: "#fff",
            letterSpacing: "-0.04em",
            lineHeight: 1,
            fontVariantNumeric: "tabular-nums",
            ...fade(frame, 15, 45),
            marginBottom: 0,
          }}
        >
          {counter.toLocaleString()}
        </div>

        {/* Frame 55-70: Subtext */}
        <div
          style={{
            fontFamily,
            fontSize: 18,
            color: "#a1a1aa",
            fontWeight: 400,
            marginTop: 10,
            marginBottom: 28,
            ...fade(frame, 55, 15),
          }}
        >
          listings scanned this week
        </div>

        {/* Frame 65-90: Divider */}
        <div
          style={{
            height: 1,
            width: dividerWidth,
            background: "#f97316",
            marginBottom: 32,
          }}
        />

        {/* Frame 85-150: Stat cards */}
        <StatCard
          label="flagged as scam"
          value={`${stats.scamPct}%`}
          color="#ef4444"
          frame={frame}
          startFrame={85}
        />
        <StatCard
          label="marked suspicious"
          value={`${stats.suspiciousPct}%`}
          color="#f59e0b"
          frame={frame}
          startFrame={105}
        />
        <StatCard
          label="verified or likely legit"
          value={`${stats.legitPct}%`}
          color="#22c55e"
          frame={frame}
          startFrame={125}
        />

        {/* Frame 145-240: Source breakdown bars */}
        <div style={{ marginTop: 8, ...fade(frame, 145, 20) }}>
          <div
            style={{
              fontFamily,
              fontSize: 11,
              fontWeight: 600,
              color: "#6b7280",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            By source
          </div>
          {stats.sourceBreakdown.map((src, i) => {
            const barStart = 165 + i * 18;
            const targetWidth = (src.count / maxSource) * (WIDTH - SAFE * 2 - 120);
            const barWidth = interpolate(
              frame,
              [barStart, barStart + 30],
              [0, targetWidth],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: easeOutCubic,
              }
            );
            return (
              <div key={src.source} style={{ marginBottom: 16 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily,
                    fontSize: 14,
                    color: "#d4d4d8",
                    marginBottom: 6,
                  }}
                >
                  <span>{src.source}</span>
                  <span style={{ color: "#a1a1aa" }}>{src.count}</span>
                </div>
                <div
                  style={{
                    height: 6,
                    background: "#1f1f1f",
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: barWidth,
                      background: "#f97316",
                      borderRadius: 3,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Frame 235-300: CTA */}
        <div
          style={{
            marginTop: "auto",
            textAlign: "center",
            ...fade(frame, 235, 20),
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 16,
              color: "#fff",
              fontWeight: 500,
              letterSpacing: "-0.01em",
            }}
          >
            Find verified listings at gaberents.com
          </div>
        </div>
      </div>

      <Watermark />
    </AbsoluteFill>
  );
};
