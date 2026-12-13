import {
  ArrowUpRight,
  Download,
  Monitor,
  Smartphone,
  PenTool,
} from "lucide-react";
import { Magnetic } from "@/components/animation/Magnetic";
import { personal } from "@/data/personal";
import { socialLinks } from "@/data/social";
import { SocialIcon } from "@/components/social/SocialIcon";

const areas = [
  { label: "Web Development", Icon: Monitor },
  { label: "Mobile Development", Icon: Smartphone },
  { label: "UI/UX Design", Icon: PenTool },
];

export function HeroContent() {
  return (
    <div className="hero-content relative z-10">
      <p className="hero-name">
        Hi, I’m <span>{personal.name}</span>
      </p>

      <div>
        <h1 className="hero-title">
          {personal.title}
          <span className="hero-title-period">.</span>
        </h1>
      </div>

      <p className="hero-secondary-title mt-3">Design. Develop. Innovate.</p>

      <p className="hero-description mt-5">{personal.tagline}</p>

      <ul className="hero-expertise-list mt-6" aria-label="Areas of expertise">
        {areas.map(({ label, Icon }) => (
          <li key={label}>
            <Icon size={15} aria-hidden />
            {label}
          </li>
        ))}
      </ul>

      <div className="hero-actions mt-8 flex flex-wrap items-center gap-3">
        <Magnetic strength={0.14}>
          <a href="#work" className="hero-btn-primary group">
            View My Work{" "}
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Magnetic>
        <Magnetic strength={0.14}>
          <a
            href={personal.cvUrl}
            download
            className="hero-btn-secondary group"
          >
            <Download size={16} /> Download CV
          </a>
        </Magnetic>
      </div>

      <div className="hero-social-row mt-8">
        <HeroSocial />
      </div>
    </div>
  );
}

export function HeroSocial() {
  return (
    <>
      {" "}
      <span className="hero-social-caption">Find me on</span>
      <ul
        className="hero-social-icons flex items-center gap-2"
        aria-label="Professional social profiles"
      >
        {socialLinks
          .filter((link) => link.id === "github" || link.id === "linkedin")
          .map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${link.label} profile`}
                className="hero-social-icon"
              >
                <SocialIcon id={link.id} />
              </a>
            </li>
          ))}
        <li>
          <a href={`mailto:${personal.email}`} className="hero-social-email">
            Email <ArrowUpRight size={13} />
          </a>
        </li>
      </ul>
    </>
  );
}
