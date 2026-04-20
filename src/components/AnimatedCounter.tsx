import { interpolate } from "remotion";
import { easeOutCubic } from "../lib/easing";

interface AnimatedCounterProps {
  from: number;
  to: number;
  frame: number;
  startFrame: number;
  duration: number;
}

export function useAnimatedCounter({
  from,
  to,
  frame,
  startFrame,
  duration,
}: AnimatedCounterProps): number {
  const progress = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutCubic,
  });
  return Math.round(from + (to - from) * progress);
}
