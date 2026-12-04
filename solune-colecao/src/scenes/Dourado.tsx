import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EASE_OUT, FONTS, clampOpts } from "../theme";

// Scene 2: the sun — gold pieces seen through a rising circular window.
export const Dourado: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const D = 860;
  const cx = 540;
  const cy = 930;

  const open = interpolate(frame, [0, 0.9 * fps], [0, 1], { ...clampOpts, easing: EASE_OUT });
  const rays = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const long = i % 3 === 0;
    const r0 = D / 2 + 26;
    const r1 = r0 + (long ? 44 : 22);
    const vis = interpolate(frame, [0.3 * fps + i * 0.35, 0.3 * fps + i * 0.35 + 8], [0, 1], clampOpts);
    return (
      <line
        key={i}
        x1={Math.cos(a) * r0}
        y1={Math.sin(a) * r0}
        x2={Math.cos(a) * (r0 + (r1 - r0) * vis)}
        y2={Math.sin(a) * (r0 + (r1 - r0) * vis)}
        stroke="#f3dca6"
        strokeOpacity={0.85 * vis}
        strokeWidth={long ? 2.4 : 1.4}
        strokeLinecap="round"
      />
    );
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(1100px 1300px at 50% 45%, #b98a47 0%, #8a5f2c 45%, #3d2814 100%)",
      }}
    >
      {/* big word behind the window */}
      <div
        style={{
          position: "absolute",
          top: 150,
          width: "100%",
          textAlign: "center",
          fontFamily: FONTS.display,
          fontSize: 210,
          letterSpacing: "0.04em",
          color: "#f6e3b8",
          opacity: interpolate(frame, [0.2 * fps, 1.1 * fps], [0, 1], clampOpts),
          translate: `${interpolate(frame, [0, 3.8 * fps], [-24, 24], clampOpts)}px 0px`,
          textShadow: "0 6px 30px rgba(60,35,10,.35)",
        }}
      >
        Dourado
      </div>

      {/* rotating ray ring */}
      <svg
        width="1080"
        height="1920"
        viewBox={`${-cx} ${-cy} 1080 1920`}
        style={{ position: "absolute", left: 0, top: 0, rotate: `${frame * 0.25}deg`, transformOrigin: `${cx}px ${cy}px` }}
      >
        {rays}
      </svg>

      {/* photo window */}
      <div
        style={{
          position: "absolute",
          left: cx - D / 2,
          top: cy - D / 2,
          width: D,
          height: D,
          borderRadius: "50%",
          overflow: "hidden",
          clipPath: `circle(${open * 50}% at 50% 50%)`,
          boxShadow: "0 40px 90px rgba(40,22,6,.45)",
        }}
      >
        <Img
          src={staticFile("fotos/7.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "45% 40%",
            scale: String(interpolate(frame, [0, 3.8 * fps], [1.25, 1.06], { ...clampOpts, easing: EASE_OUT })),
          }}
        />
        {/* warm light sweep across the photo */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(115deg, transparent 40%, rgba(255,240,200,.45) 50%, transparent 60%)",
            backgroundSize: "300% 100%",
            backgroundPosition: `${interpolate(frame, [1.4 * fps, 2.6 * fps], [110, -10], clampOpts)}% 0`,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: cx - D / 2 - 6,
          top: cy - D / 2 - 6,
          width: D + 12,
          height: D + 12,
          borderRadius: "50%",
          border: "2px solid rgba(246,227,184,.8)",
          opacity: open,
        }}
      />

      <Caption frame={frame} fps={fps} index="01" title="COLARES" line="o calor do sol na pele" color="#f6e3b8" />
    </AbsoluteFill>
  );
};

export const Caption: React.FC<{
  frame: number;
  fps: number;
  index: string;
  title: string;
  line: string;
  color: string;
  top?: number;
}> = ({ frame, fps, index, title, line, color, top = 1480 }) => {
  const a = interpolate(frame, [0.7 * fps, 1.5 * fps], [0, 1], { ...clampOpts, easing: EASE_OUT });
  const b = interpolate(frame, [1.0 * fps, 1.8 * fps], [0, 1], { ...clampOpts, easing: EASE_OUT });
  return (
    <div style={{ position: "absolute", top, width: "100%", textAlign: "center", color }}>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontWeight: 300,
          fontSize: 30,
          letterSpacing: "0.5em",
          paddingLeft: "0.5em",
          opacity: a,
        }}
      >
        {index} — {title}
      </div>
      <div
        style={{
          width: interpolate(a, [0, 1], [0, 220]),
          height: 1.5,
          background: color,
          margin: "26px auto",
          opacity: 0.7,
        }}
      />
      <div
        style={{
          fontFamily: FONTS.serif,
          fontStyle: "italic",
          fontSize: 62,
          opacity: b,
          translate: `0px ${(1 - b) * 24}px`,
        }}
      >
        {line}
      </div>
    </div>
  );
};
