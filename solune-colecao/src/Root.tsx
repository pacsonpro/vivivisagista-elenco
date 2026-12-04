import "./fonts/fonts.css";
import { Composition, continueRender, delayRender } from "remotion";
import { SoluneColecao } from "./Video";

// Wait for the brand fonts before any frame is captured.
const fontHandle = delayRender("Loading fonts");
Promise.all(
  ["400 40px Italiana", "italic 400 40px 'Cormorant Garamond'", "300 40px Jost", "400 40px Jost"].map((f) =>
    document.fonts.load(f),
  ),
).then(() => continueRender(fontHandle));

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SoluneColecao"
      component={SoluneColecao}
      durationInFrames={540}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
