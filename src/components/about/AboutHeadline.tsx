import type { AboutText } from "@/data/about";

export function AboutHeadline({ copy }: { copy: AboutText }) {
  return (
    <header className="about-intro">
      <p className="about-label">
        <span>{copy.number}</span> / {copy.label}
      </p>
      <h2 id="about-title">{copy.heading}</h2>
      <p className="about-subtitle">{copy.subtitle}</p>
      <p className="about-summary">{copy.intro}</p>
    </header>
  );
}
