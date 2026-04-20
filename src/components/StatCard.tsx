import React from "react";
import { interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { easeOutCubic } from "../lib/easing";

const { fontFamily } = loadFont();

interface StatCardProps {
  label: string;
  value: string;
  color: string;
  frame: number;
  startFrame: number;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  color,
  frame,
  startFrame,
}) => {
  const progress = interpolate(frame, [startFrame, startFrame + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });

  const opacity = progress;
  const translateY = interpolate(progress, [0, 1], [20, 0]);

  return (
    <div
      style={{
        background: color,
        borderRadius: 16,
        padding: "28px 32px",
        opacity,
        transform: `translateY(${translateY}px)`,
        marginBottom: 16,
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize: 56,
          fontWeight: 800,
          color: "#fff",
          letterSpacing: "-0.03em",
          lineHeight: 1,
          marginBottom: 8,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily,
          fontSize: 15,
          fontWeight: 500,
          color: "rgba(255,255,255,0.75)",
          letterSpacing: "0.01em",
        }}
      >
        {label}
      </div>
    </div>
  );
};
