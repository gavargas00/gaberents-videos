import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont();

export const Test: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "#000",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          fontFamily,
          fontSize: 80,
          fontWeight: 700,
          color: "#fff",
          letterSpacing: "-0.04em",
        }}
      >
        GabeRents
      </span>
    </AbsoluteFill>
  );
};
