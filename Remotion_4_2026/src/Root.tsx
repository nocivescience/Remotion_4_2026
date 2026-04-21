import "./index.css";
import { Composition } from "remotion";
import { Histogram } from "./Histogram";
import { FourierEpiciclesR } from "./FourierCurve";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Histogram"
        component={Histogram}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="FourierR"
        component={FourierEpiciclesR}
        durationInFrames={300}
        fps={30}
        width={800}
        height={600}
      />
    </>
  );
};
