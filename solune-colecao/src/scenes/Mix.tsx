import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EASE_IN_OUT, EASE_OUT, FONTS, clampOpts } from "../theme";

const PANELS = [
  { src: "fotos/6.jpg", pos: "50% 45%", label: "Pingentes", from: -1 },
  { src: "fotos/8.jpg", pos: "50% 35%", label: "Anéis", from: 1 },
  { src: "fotos/5.jpg", pos: "35% 60%", label: "Braceletes", from: -1 },
];

// Scene 4: editorial mosaic — "Monte o seu mix".
export const Mix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const exit = interpolate(frame, [durationInFrames - 0.5 * fps, durationInFrames], [0, 1], {
    ...clampOpts,
    easing: EASE_IN_OUT,
  });
  const head = interpolate(frame, [0.1 * fps, 0.9 * fps], [0, 1], { ...clampOpts, easing: EASE_OUT });

  return (
    <AbsoluteFill style={{ background: "#efe3d4" }}>
      <div
        style={{
          position: "absolute",
          top: 150,
          width: "100%",
          textAlign: "center",
          opacity: head * (1 - exit),
        }}
      >
        <span
          style={{
            fontFamily: FONTS.serif,
            fontStyle: "italic",
            fontSize: 64,
            color: "#9a7647",
          }}
        >
          monte o seu
        </span>
        <span
          style={{
            fontFamily: FONTS.display,
            fontSize: 120,
            color: "#7d5c37",
            marginLeft: 22,
            letterSpacing: "0.06em",
          }}
        >
          MIX
        </span>
      </div>

      {PANELS.map((p, i) => {
        const st = 0.25 * fps + i * 0.22 * fps;
        const inn = interpolate(frame, [st, st + 0.8 * fps], [0, 1], { ...clampOpts, easing: EASE_OUT });
        const top = 330 + i * 500;
        const label = interpolate(frame, [st + 0.5 * fps, st + 1.1 * fps], [0, 1], { ...clampOpts, easing: EASE_OUT });
        return (
          <div
            key={p.src + i}
            style={{
              position: "absolute",
              left: 80,
              top,
              width: 920,
              height: 470,
              borderRadius: 26,
              overflow: "hidden",
              translate: `${(1 - inn) * p.from * 1100 + exit * -p.from * 1100}px 0px`,
              boxShadow: "0 24px 50px rgba(90,60,30,.22)",
            }}
          >
            <Img
              src={staticFile(p.src)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: p.pos,
                scale: String(interpolate(frame, [st, durationInFrames], [1.18, 1.04], clampOpts)),
                translate: `${interpolate(frame, [st, durationInFrames], [p.from * -30, p.from * 30], clampOpts)}px 0px`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 200,
                background: "linear-gradient(180deg, transparent, rgba(40,25,12,.55))",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 40,
                bottom: 34,
                fontFamily: FONTS.serif,
                fontStyle: "italic",
                fontSize: 64,
                color: "#fff8ec",
                opacity: label,
                translate: `${(1 - label) * -30}px 0px`,
              }}
            >
              {p.label}
            </div>
            <div
              style={{
                position: "absolute",
                right: 40,
                bottom: 50,
                fontFamily: FONTS.sans,
                fontWeight: 300,
                fontSize: 28,
                letterSpacing: "0.3em",
                color: "#fff8ec",
                opacity: label * 0.9,
              }}
            >
              0{i + 3}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
