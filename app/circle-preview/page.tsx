import Home from "../page";
import CircleIntro from "./CircleIntro";

export const metadata = { title: "Circle Preview", robots: { index: false, follow: false } };

export default function CirclePreview() {
  return (
    <>
      <CircleIntro />
      <Home />
    </>
  );
}
