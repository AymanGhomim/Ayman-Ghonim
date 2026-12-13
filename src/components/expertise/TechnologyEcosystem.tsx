import { useState, type PointerEvent } from "react";
import {
  orbit,
  stack,
  expertiseText as text,
  type Brand,
  type CategoryId,
} from "@/data/skills";
import type { SiteLanguage } from "@/i18n/localTranslation";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function TechnologyIcon({
  brand,
  ready,
}: {
  brand: Brand;
  ready: boolean;
}) {
  return (
    <img
      alt=""
      width="40"
      height="40"
      className={"tech-logo logo-" + brand}
      src={
        ready
          ? "/stack/" + (brand === "figma" ? "figma-color" : brand) + ".svg"
          : undefined
      }
      decoding="async"
    />
  );
}
function perspective(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty(
    "--pitch",
    (0.5 - (e.clientY - rect.top) / rect.height) * 7 + "deg",
  );
  el.style.setProperty(
    "--yaw",
    ((e.clientX - rect.left) / rect.width - 0.5) * 7 + "deg",
  );
}
type Props = {
  lang: SiteLanguage;
  ready: boolean;
  highlight: (id?: CategoryId) => void;
  open: (id: CategoryId) => void;
};
export function TechnologyEcosystem({ lang, ready, highlight, open }: Props) {
  const tilt = useMediaQuery(
    "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
  );
  const [tip, setTip] = useState<Brand>();
  function select(brand?: Brand) {
    setTip(brand);
    highlight(orbit.find((n) => n.brand === brand)?.group.id);
  }
  return (
    <div
      className="tech-space"
      onPointerMove={tilt ? perspective : undefined}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--pitch");
        e.currentTarget.style.removeProperty("--yaw");
      }}
    >
      <div className="tech-scene">
        {ready && (
          <>
            <svg
              className="tech-orbits"
              viewBox="0 0 620 430"
              aria-hidden="true"
              fill="none"
            >
              <defs>
                <linearGradient id="tech-ring">
                  <stop stopColor="#cd80ff" />
                  <stop offset=".28" stopColor="#935aff" stopOpacity=".36" />
                  <stop offset=".72" stopColor="#dcaaff" />
                  <stop offset="1" stopColor="#975aff" stopOpacity=".44" />
                </linearGradient>
              </defs>
              <g stroke="url(#tech-ring)" strokeWidth="1.2">
                <ellipse cx="310" cy="190" rx="302" ry="122" />
                <ellipse cx="310" cy="263" rx="265" ry="112" />
              </g>
              <path
                className="tech-trace"
                stroke="#f6deff"
                strokeWidth="2.5"
                d="M10 177 Q17 151 51 128 M573 131 Q604 153 611 182 M91 326 Q120 349 160 354"
              />
            </svg>
            <i className="tech-spark" />
            <i className="tech-spark" />
            <div className="tech-platform" aria-hidden="true" />
          </>
        )}
        <div className="tech-core">
          <img
            src={ready ? "/expertise/core.svg" : undefined}
            width="220"
            height="224"
            alt=""
            decoding="async"
          />
          <strong>{text.core[lang]}</strong>
        </div>
        {orbit.map(({ brand, x, y, group }, i) => {
          const title = stack[brand] + " · " + group.title[lang];
          return (
            <div
              key={brand}
              className="tech-satellite"
              style={{
                left: x + "%",
                top: y + "%",
                animationDelay: -i * 0.63 + "s",
              }}
            >
              <button
                type="button"
                aria-label={text.show[lang] + " " + title}
                aria-controls={"details-" + group.id}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") select(brand);
                }}
                onPointerLeave={() => select()}
                onFocus={() => select(brand)}
                onBlur={() => select()}
                onKeyDown={(e) => {
                  if (e.key === "Escape") select();
                }}
                onClick={() => {
                  select();
                  open(group.id);
                }}
              >
                <TechnologyIcon ready={ready} brand={brand} />
                <span dir="ltr">{stack[brand]}</span>
              </button>
              {tip === brand && (
                <span
                  role="tooltip"
                  className="tech-tip"
                  data-side={x < 30 ? "left" : x > 70 ? "right" : "center"}
                  data-bottom={y > 65}
                >
                  <bdi>{stack[brand]}</bdi> · {group.title[lang]}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
