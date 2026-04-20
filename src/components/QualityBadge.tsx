import React from "react";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont();

const BADGE_STYLES: Record<string, { background: string; color: string }> = {
  SCAM: { background: "#ef4444", color: "#fff" },
  SUSPICIOUS: { background: "#f59e0b", color: "#fff" },
  VERIFIED: { background: "#22c55e", color: "#fff" },
  "LIKELY LEGIT": { background: "#378ADD", color: "#fff" },
};

interface QualityBadgeProps {
  label: string;
}

export const QualityBadge: React.FC<QualityBadgeProps> = ({ label }) => {
  const style = BADGE_STYLES[label.toUpperCase()] ?? {
    background: "#6b7280",
    color: "#fff",
  };

  return (
    <span
      style={{
        fontFamily,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        background: style.background,
        color: style.color,
        padding: "4px 10px",
        borderRadius: 999,
        display: "inline-block",
      }}
    >
      {label}
    </span>
  );
};
