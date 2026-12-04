import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { LogoMark } from "../components/Logo";
import { EASE_IN_OUT, EASE_OUT, FONTS, GOLD_TEXT, clampOpts } from "../theme";

// Masked line: text slides up from behind an invisible edge.
const Rise: React.FC<{ p: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  p,
  children,
  style,
}) => (
  <div style={{ overflow: "hidden", paddingBottom: 8, ...style }}>
    <div style={{ translate: `0px ${(1 - p) * 110}%`, opacity: Math.min(1, p * 2) }}>{children}</div>
  </div>
);

// Scene 5: signature — sun and moon orbit into the logo, then the brand and the call to action.
export const Assinatura: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const orbit = interpolate(frame, [0, 1.4 * fps], [0, 1], { ...clampOpts, easing: EASE_IN_OUT });
  const draw = interpolate(frame, [1.0 * fps, 1.7 * fps], [0, 1], { ...clampOpts, easing: EASE_OUT });
  const p = (s: number, d = 0.8) =>
    interpolate(frame, [s * fps, (s + d) * fps], [0, 1], { ...clampOpts, easing: EASE_OUT });
  const sheen = interpolate(frame, [2.6 * fps, 3.6 * fps], [-30, 130], clampOpts);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(1200px 1300px at 52% 38%, #f8efe4 0%, #f1e4d3 45%, #e2cfb8 100%)",
      }}
    >
      <AbsoluteFill style={{ alignItems: "center" }}>
        <LogoMark orbit={orbit} draw={draw} size={330} style={{ marginTop: 230, opacity: Math.min(1, orbit * 3) }} />
      </AbsoluteFill>

      <div style={{ position: "absolute", top: 760, width: "100%", textAlign: "center" }}>
        <Rise p={p(1.2, 0.9)}>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 196,
              lineHeight: 1.05,
              letterSpacing: "0.07em",
              paddingLeft: "0.07em",
              backgroundImage: `linear-gradient(105deg, transparent ${sheen - 12}%, rgba(255,248,228,.95) ${sheen}%, transparent ${sheen + 12}%), ${GOLD_TEXT}`,
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            SOLUNE
          </div>
        </Rise>
        <Rise p={p(1.5)}>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontWeight: 300,
              fontSize: 32,
              letterSpacing: "0.62em",
              paddingLeft: "0.62em",
              color: "#8b6a44",
              marginTop: 14,
            }}
          >
            SEMIJOIAS
          </div>
        </Rise>

        <div style={{ marginTop: 90 }}>
          <Rise p={p(2.0)}>
            <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 60, color: "#87653f" }}>
              Dois brilhos, uma só essência:
            </div>
          </Rise>
          <Rise p={p(2.4)}>
            <div style={{ fontFamily: FONTS.serif, fontStyle: "italic", fontSize: 84, color: "#7d5c37", marginTop: 6 }}>
              a sua.
            </div>
          </Rise>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1530,
          width: "100%",
          textAlign: "center",
          opacity: p(3.0),
          translate: `0px ${(1 - p(3.0)) * 30}px`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "24px 56px",
            borderRadius: 60,
            background: "#7d5c37",
            color: "#fbf3e7",
            fontFamily: FONTS.sans,
            fontWeight: 400,
            fontSize: 30,
            letterSpacing: "0.28em",
            boxShadow: "0 16px 34px rgba(110,75,40,.3)",
          }}
        >
          TOQUE E GARANTA A SUA
        </div>
        <div
          style={{
            marginTop: 30,
            fontFamily: FONTS.serif,
            fontStyle: "italic",
            fontSize: 46,
            color: "#8b6a44",
            opacity: p(3.3),
          }}
        >
          @solune_joias
        </div>
      </div>
    </AbsoluteFill>
  );
};
