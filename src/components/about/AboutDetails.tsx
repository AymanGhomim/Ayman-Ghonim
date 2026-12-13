import {
  ArrowUpRight,
  GraduationCap,
  Layers3,
  Monitor,
  PenTool,
  Settings,
  Smartphone,
  Star,
  UserRound,
  Zap,
} from "lucide-react";
import { Link } from "react-router";
import { projects } from "@/data/projects";
import type { AboutText } from "@/data/about";
import type { SiteLanguage } from "@/i18n/localTranslation";

const art = {
  laptop: [464, 394],
  layers: [288, 311],
  web: [220, 191],
  mobile: [172, 258],
  design: [234, 236],
  education: [328, 318],
} as const;

const disciplines = [
  { id: "web", text: "webText", icon: Monitor, to: "#services" },
  {
    id: "mobile",
    text: "mobileText",
    icon: Smartphone,
    to: "/projects/awsali",
  },
  { id: "design", text: "designText", icon: PenTool, to: "/projects/unismart" },
] as const;
const traits = [Settings, Layers3, Zap];

function Illustration({
  name,
  load,
}: {
  name: keyof typeof art;
  load: boolean;
}) {
  const [width, height] = art[name];
  return (
    <img
      className="about-art"
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      src={load ? `/about/${name}.webp` : undefined}
      loading="lazy"
      decoding="async"
    />
  );
}

function Arrow() {
  return (
    <span className="about-arrow" aria-hidden>
      <ArrowUpRight size={18} />
    </span>
  );
}

export function AboutDetails({
  copy,
  language,
  load,
}: {
  copy: AboutText;
  language: SiteLanguage;
  load: boolean;
}) {
  return (
    <div className="about-cards">
      <article className="bio-card bio-identity">
        <span className="bio-badge">{load && <UserRound aria-hidden />}</span>
        <h3>{copy.identity}</h3>
        <p>{copy.bio}</p>
        <Illustration name="laptop" load={load} />
        <ul>
          {traits.map((Icon, i) => (
            <li key={i}>
              {load ? <Icon aria-hidden /> : <span aria-hidden />}
              {copy.tags[i]}
            </li>
          ))}
        </ul>
      </article>
      <article className="bio-card bio-engineering">
        <Illustration name="layers" load={load} />
        <div>
          <h3>{copy.engineering}</h3>
          <p>{copy.solutions}</p>
        </div>
      </article>
      {disciplines.map(({ id, text, icon: Icon, to }) => {
        const content = (
          <>
            {load ? (
              <Icon className="bio-icon" aria-hidden />
            ) : (
              <span className="bio-icon" aria-hidden />
            )}
            {load && <Arrow />}
            <h3>{copy[id]}</h3>
            <p>{copy[text]}</p>
            <Illustration name={id} load={load} />
          </>
        );
        const className = "bio-card bio-field bio-" + id;
        return to.startsWith("#") ? (
          <a className={className} key={id} href={to}>
            {content}
          </a>
        ) : (
          <Link className={className} key={id} to={to}>
            {content}
          </Link>
        );
      })}
      <article className="bio-card bio-education">
        {load ? (
          <GraduationCap className="bio-icon" aria-hidden />
        ) : (
          <span className="bio-icon" aria-hidden />
        )}
        <div>
          <h3>{copy.education}</h3>
          <p>
            {copy.degree}
            <br />
            {copy.faculty}
            <br />
            <span>{copy.university}</span>
          </p>
        </div>
        <Illustration name="education" load={load} />
      </article>
      <a href="#work" className="bio-card bio-work">
        <span className="bio-badge">{load && <Star aria-hidden />}</span>
        <div>
          <h3>
            <strong>
              {projects.length.toLocaleString(
                language === "ar" ? "ar-EG" : "en",
              )}
            </strong>{" "}
            {copy.projects}
          </h3>
          <p>{copy.collection}</p>
        </div>
        {load && <Arrow />}
      </a>
    </div>
  );
}
