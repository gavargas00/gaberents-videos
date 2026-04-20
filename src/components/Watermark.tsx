import React from "react";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont();

export const Watermark: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily,
        fontSize: 14,
        color: "#a1a1aa",
        letterSpacing: "0.02em",
      }}
    >
      gaberents.com
    </div>
  );
};
