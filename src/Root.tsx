import React from "react";
import { Composition } from "remotion";
import { Test } from "./compositions/Test";
import { WeeklyScamReport } from "./compositions/WeeklyScamReport";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WeeklyScamReport"
        component={WeeklyScamReport}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      <Composition
        id="Test"
        component={Test}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
