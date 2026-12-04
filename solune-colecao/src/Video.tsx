import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Grain } from "./components/Grain";
import { Assinatura } from "./scenes/Assinatura";
import { Dourado } from "./scenes/Dourado";
import { Eclipse } from "./scenes/Eclipse";
import { Mix } from "./scenes/Mix";
import { Prateado } from "./scenes/Prateado";
import { EASE_IN_OUT, EASE_OUT, clampOpts } from "./theme";

// Warm light burst used on hard cuts.
const Flash: React.FC<{ color?: string }> = ({ color = "255,244,220" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, rgba(${color},1) 0%, rgba(${color},.85) 40%, rgba(${color},0) 100%)`,
        opacity: interpolate(frame, [0, durationInFrames * 0.4, durationInFrames], [0, 1, 0], clampOpts),
      }}
    />
  );
};

const SlideUp: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        translate: `0px ${interpolate(frame, [0, 0.5 * fps], [100, 0], { ...clampOpts, easing: EASE_IN_OUT })}%`,
        boxShadow: "0 -30px 60px rgba(0,0,0,.25)",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const FadeIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], { ...clampOpts, easing: EASE_OUT }) }}>
      {children}
    </AbsoluteFill>
  );
};

export const SoluneColecao: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#15100c" }}>
      <AbsoluteFill style={{ scale: String(interpolate(frame, [0, durationInFrames], [1, 1.03])) }}>
        <Sequence name="Eclipse" from={0} durationInFrames={80}>
          <Eclipse />
        </Sequence>
        <Sequence name="Dourado" from={72} durationInFrames={120}>
          <Dourado />
        </Sequence>
        <Sequence name="Prateado" from={180} durationInFrames={140}>
          <Prateado />
        </Sequence>
        <Sequence name="Mix" from={300} durationInFrames={110}>
          <SlideUp>
            <Mix />
          </SlideUp>
        </Sequence>
        <Sequence name="Assinatura" from={398} durationInFrames={142}>
          <FadeIn>
            <Assinatura />
          </FadeIn>
        </Sequence>
      </AbsoluteFill>
      <Sequence name="Flash eclipse" from={62} durationInFrames={22}>
        <Flash />
      </Sequence>
      <Grain />
    </AbsoluteFill>
  );
};
