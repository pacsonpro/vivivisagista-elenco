import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EASE_IN_OUT, EASE_OUT, FONTS, clampOpts } from "../theme";
import { Caption } from "./Dourado";

// Scene 3: the moon — silver pieces in a lunar arch.
// The whole scene enters through an expanding moon-disc wipe over the gold scene.
export const Prateado: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const wipe = interpolate(frame, [0, 0.6 * fps], [0, 1], { ...clampOpts, easing: EASE_IN_OUT });
  const archIn = interpolate(frame, [0.3 * fps, 1.2 * fps], [0, 1], { ...clampOpts, easing: EASE_OUT });

  return (
    <AbsoluteFill style={{ clipPath: `circle(${wipe * 120}% at 50% 48%)` }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(1100px 1300px at 50% 40%, #f4f4f3 0%, #d3d3d1 50%, #9d9ea0 100%)",
        }}
      />
      {/* moon rim on the wipe edge */}
      <AbsoluteFill
        style={{
          borderRadius: "50%",
          opacity: 1 - wipe,
          boxShadow: "inset 0 0 0 6px rgba(255,255,255,.9)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 120,
          width: "100%",
          textAlign: "center",
          fontFamily: FONTS.display,
          fontSize: 184,
          letterSpacing: "0.04em",
          color: "#5d5e62",
          opacity: interpolate(frame, [0.3 * fps, 1.1 * fps], [0, 1], clampOpts),
          translate: `${interpolate(frame, [0, 3.8 * fps], [24, -24], clampOpts)}px 0px`,
        }}
      >
        Prateado
      </div>

      {/* lunar arch */}
      <div
        style={{
          position: "absolute",
          left: 130,
          top: 340,
          width: 820,
          height: 1100,
          borderRadius: "410px 410px 28px 28px",
          overflow: "hidden",
          boxShadow: "0 40px 90px rgba(40,40,48,.35)",
          clipPath: `inset(0 0 ${(1 - archIn) * 100}% 0 round 410px 410px 28px 28px)`,
        }}
      >
        <Img
          src={staticFile("fotos/5.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "55% 55%",
            scale: String(interpolate(frame, [0, 3.8 * fps], [1.18, 1.04], clampOpts)),
            translate: `0px ${interpolate(frame, [0, 3.8 * fps], [-30, 10], clampOpts)}px`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(115deg, transparent 40%, rgba(255,255,255,.5) 50%, transparent 60%)",
            backgroundSize: "300% 100%",
            backgroundPosition: `${interpolate(frame, [1.5 * fps, 2.7 * fps], [110, -10], clampOpts)}% 0`,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 116,
          top: 326,
          width: 848,
          height: 1128,
          borderRadius: "424px 424px 36px 36px",
          border: "2px solid rgba(255,255,255,.9)",
          opacity: archIn,
        }}
      />

      <Caption frame={frame} fps={fps} index="02" title="PULSEIRAS" line="a luz da lua no pulso" color="#4f5054" top={1490} />
    </AbsoluteFill>
  );
};
