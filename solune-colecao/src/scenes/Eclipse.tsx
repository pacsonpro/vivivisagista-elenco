import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, EASE_IN_OUT, EASE_OUT, FONTS, GOLD_TEXT, clampOpts } from "../theme";

// Scene 1: a gold sun and a silver moon meet and eclipse — "dois brilhos".
export const Eclipse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cx = 540;
  const cy = 820;
  const R = 170;

  const sunX = interpolate(frame, [0, 1.5 * fps], [-260, 0], { ...clampOpts, easing: EASE_OUT });
  const moonX = interpolate(frame, [0.2 * fps, 1.7 * fps], [420, 0], { ...clampOpts, easing: EASE_IN_OUT });
  const eclipse = interpolate(frame, [1.2 * fps, 1.75 * fps], [0, 1], clampOpts);
  const corona = interpolate(frame, [1.5 * fps, 2.0 * fps], [0, 1], { ...clampOpts, easing: EASE_OUT });
  const flare = interpolate(frame, [1.7 * fps, 1.95 * fps, 2.4 * fps], [0, 1, 0.2], clampOpts);
  const wordsIn = interpolate(frame, [0.8 * fps, 1.9 * fps], [0, 1], { ...clampOpts, easing: EASE_OUT });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(900px 900px at 50% 43%, #3a281b 0%, ${COLORS.night} 70%)`,
      }}
    >
      {/* corona glow */}
      <div
        style={{
          position: "absolute",
          left: cx - R * 2.6,
          top: cy - R * 2.6,
          width: R * 5.2,
          height: R * 5.2,
          translate: `${sunX}px 0px`,
          opacity: 0.45 + corona * 0.55,
          background:
            "radial-gradient(circle, rgba(240,210,150,.75) 0%, rgba(233,198,127,.45) 34%, rgba(200,150,80,.12) 52%, rgba(200,150,80,0) 70%)",
        }}
      />
      {/* sun */}
      <div
        style={{
          position: "absolute",
          left: cx - R,
          top: cy - R,
          width: R * 2,
          height: R * 2,
          borderRadius: "50%",
          translate: `${sunX}px 0px`,
          background: "radial-gradient(circle at 40% 35%, #fff3d2 0%, #e9c67f 35%, #b8863f 75%, #8a6331 100%)",
        }}
      />
      {/* diamond-ring flare */}
      <div
        style={{
          position: "absolute",
          left: cx + R * 0.62 - 160,
          top: cy - R * 0.78 - 160,
          width: 320,
          height: 320,
          opacity: flare,
          scale: String(0.4 + flare * 0.8),
          background:
            "radial-gradient(circle, rgba(255,252,240,1) 0%, rgba(255,236,190,.6) 12%, rgba(233,198,127,0) 60%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: cx + R * 0.62 - 300,
          top: cy - R * 0.78 - 2,
          width: 600,
          height: 4,
          opacity: flare,
          background: "linear-gradient(90deg, transparent, #fff8e6, transparent)",
        }}
      />

      {/* moon (silver, darkens as it covers the sun) */}
      <div
        style={{
          position: "absolute",
          left: cx - R - 2,
          top: cy - R - 2,
          width: R * 2 + 4,
          height: R * 2 + 4,
          borderRadius: "50%",
          translate: `${moonX}px 0px`,
          background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,${1 - eclipse}) 0%, rgba(205,205,208,${1 - eclipse}) 45%, rgba(130,131,135,${1 - eclipse}) 100%), ${COLORS.night}`,
          boxShadow: `inset 0 0 0 2px rgba(230,230,232,${0.25 + 0.5 * corona})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: cx + R * 0.64 - 14,
          top: cy - R * 0.77 - 14,
          width: 28,
          height: 28,
          borderRadius: "50%",
          opacity: flare,
          background: "radial-gradient(circle, #fffdf6 0%, rgba(255,240,205,.8) 40%, rgba(255,240,205,0) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 1130,
          width: "100%",
          textAlign: "center",
          fontFamily: FONTS.display,
          fontSize: 118,
          letterSpacing: `${interpolate(wordsIn, [0, 1], [0.5, 0.16])}em`,
          paddingLeft: `${interpolate(wordsIn, [0, 1], [0.5, 0.16])}em`,
          opacity: wordsIn,
          backgroundImage: GOLD_TEXT,
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        DOIS BRILHOS
      </div>
      <div
        style={{
          position: "absolute",
          top: 1290,
          width: "100%",
          textAlign: "center",
          fontFamily: FONTS.serif,
          fontStyle: "italic",
          fontSize: 54,
          color: "#d9c3a0",
          opacity: interpolate(frame, [1.5 * fps, 2.2 * fps], [0, 1], clampOpts),
          translate: `0px ${interpolate(frame, [1.5 * fps, 2.2 * fps], [20, 0], { ...clampOpts, easing: EASE_OUT })}px`,
        }}
      >
        uma só essência
      </div>
    </AbsoluteFill>
  );
};
