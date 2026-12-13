import { heroStack } from "@/data/stack";
import { useRef } from "react";
import { Code2, Monitor, PenTool, Smartphone } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

import { useFinePointer } from "@/hooks/useMediaQuery";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";

const roles = [
  { label: "Web Engineering", Icon: Monitor, className: "hero-float-web" },
  {
    label: "Mobile Development",
    Icon: Smartphone,
    className: "hero-float-mobile",
  },
  { label: "UI/UX Design", Icon: PenTool, className: "hero-float-design" },
];

export function HeroPortrait() {
  const reducedMotion = useReducedMotion();
  const bounds = useRef<DOMRect | null>(null);
  const tilt = useFinePointer() && !reducedMotion;
  return (
    <div
      className="hero-portrait-wrap"
      dir="ltr"
      onPointerEnter={
        tilt
          ? (e) => {
              bounds.current = e.currentTarget.getBoundingClientRect();
            }
          : undefined
      }
      onPointerMove={
        tilt
          ? (e) => {
              if (e.pointerType !== "mouse") return;
              const el = e.currentTarget,
                rect = bounds.current;
              if (!rect) return;
              el.style.setProperty(
                "--tilt",
                ((e.clientX - rect.left) / rect.width - 0.5) * 10 + "deg",
              );
            }
          : undefined
      }
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--tilt")}
    >
      <div className="hero-portrait-orbit" aria-hidden />
      <div className="hero-portrait-panel" aria-hidden />
      <div className="hero-portrait-halo" aria-hidden />
      <figure className="hero-portrait-frame">
        <img
          src={personal.portrait}
          srcSet="/thumbs/portrait-360.webp 360w, /thumbs/portrait-456.webp 456w"
          sizes="(max-width: 699px) 99vw, 640px"
          width="456"
          height="547"
          alt="Ayman Ghonim, Software Engineer"
          fetchPriority="high"
        />
      </figure>

      {roles.map(({ label, Icon, className }, index) => (
        <div
          key={label}
          style={{
            animationDuration: 4 + index * 0.7 + "s",
            animationDelay: index * 0.35 + "s",
          }}
          className={`hero-float-card ${className}`}
        >
          <Icon size={18} aria-hidden />
          <span>{label}</span>
        </div>
      ))}

      <div
        className="hero-code-card"

        aria-label="Code excerpt describing Ayman's engineering focus"
      >
        <div className="hero-code-top">
          <span />
          <span />
          <span />
          <Code2 size={14} aria-hidden />
        </div>
        <pre>
          <code>
            <span className="code-purple">const</span> ayman = {"{"}
            {"\n"} role:{" "}
            <span className="code-yellow">"Software Engineer"</span>,{"\n"}{" "}
            expertise: [{"\n"}{" "}
            <span className="code-green">"Web Development"</span>,{"\n"}{" "}
            <span className="code-green">"Mobile Development"</span>,{"\n"}{" "}
            <span className="code-green">"UI/UX Design"</span>
            {"\n"} ],{"\n"} passion:{" "}
            <span className="code-yellow">"Building Digital Products"</span>
            {"\n"}
            {"}"};
          </code>
        </pre>
      </div>
    </div>
  );
}

const technologies = Object.entries(heroStack);
export function TechnologyStack() {
  return (
    <div className="hero-tech-strip">
      <a href="#work">
        <strong>{projects.length}</strong> Selected projects
      </a>
      <p>My Tech Stack</p>
      <ul>
        {technologies.map(([id, name]) => (
          <li key={id} title={name}>
            <img
              loading="lazy"
              src={`/stack/${id}.svg`}
              alt={name}
              width="28"
              height="28"
            />
          </li>
        ))}
      </ul>
      <a href="#expertise">+ More</a>
    </div>
  );
}
