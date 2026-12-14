import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useLocation } from "react-router";
import { personal } from "@/data/personal";
import { Magnetic } from "@/components/animation/Magnetic";
import { applyLocalLanguage, type SiteLanguage } from "@/i18n/localTranslation";

// The server renders dark controls. The boot script sets the saved theme before paint.
const subscribePreferences = () => () => {};
function savedLanguage(): SiteLanguage {
  try {
    return localStorage.getItem("portfolio-language") === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}
const NAV_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [open, setOpen] = useState(false);
  const storedLanguage = useSyncExternalStore(
    subscribePreferences,
    savedLanguage,
    () => "en" as const,
  );
  const [languageChoice, setLanguage] = useState<SiteLanguage>();
  const language = languageChoice ?? storedLanguage;
  const storedLight = useSyncExternalStore(
    subscribePreferences,
    () => document.documentElement.dataset.theme === "light",
    () => false,
  );
  const [choice, setLightMode] = useState<boolean>();
  const lightMode = choice ?? storedLight;

  const toggleLanguage = () => {
    const nextLanguage: SiteLanguage = language === "ar" ? "en" : "ar";
    setLanguage(nextLanguage);
    try {
      localStorage.setItem("portfolio-language", nextLanguage);
    } catch {
      // The in-memory choice still works when storage is unavailable.
    }
    if (nextLanguage === "en") applyLocalLanguage("en");
  };

  useEffect(() => {
    if (language === "ar") applyLocalLanguage(language);
  }, [language, open, location.pathname]);
  const toggleTheme = () => setLightMode(!lightMode);
  const homeHref = (href: string) =>
    href === "#work"
      ? location.pathname === "/" ? href : "/projects"
      : location.pathname === "/" ? href : `/${href}`;
  const isProjectsActive = location.pathname === "/projects" || location.pathname.startsWith("/projects/");

  useEffect(() => {
    if (choice === undefined) return;
    const theme = lightMode ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", !lightMode);
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", lightMode ? "#f5f5f7" : "#08090d");
  }, [choice, lightMode]);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((current) => (current === next ? current : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.4] },
    );

    const mounted = () =>
      NAV_ITEMS.forEach(({ href }) => {
        const section = document.querySelector(href);
        if (section) observer.observe(section);
      });
    mounted();
    document.addEventListener("portfolio:mounted", mounted);
    return () => {
      observer.disconnect();
      document.removeEventListener("portfolio:mounted", mounted);
    };
  }, [location.pathname]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document
      .querySelectorAll<HTMLElement>("main,footer")
      .forEach((el) => (el.inert = open));
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // A resized desktop viewport must not retain the mobile scroll lock.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onDesktop);
    return () => desktop.removeEventListener("change", onDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        document
          .querySelector<HTMLButtonElement>(
            "button[aria-controls=mobile-navigation]",
          )
          ?.focus();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header
        className={
          scrolled ? "fixed inset-x-0 top-0 scrolled" : "fixed inset-x-0 top-0"
        }
      >
        <nav
          className="container-x flex h-[76px] items-center justify-between"
          aria-label="Main"
        >
          <a
            href={location.pathname === "/" ? "#top" : "/"}
            onClick={() => setOpen(false)}
            className="nav-brand font-display text-lg font-semibold tracking-tight"
            aria-label={`${personal.name} — home`}
          >
            <span dir="ltr" className="nav-brand-mark" aria-hidden>
              {"</>"}
            </span>
            <span>{personal.name}</span>
          </a>

          <ul className="hidden items-center gap-6 xl:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={homeHref(item.href)}
                  className={`nav-link font-display text-sm transition-colors hover:text-[var(--text-primary)] ${(item.href === "#work" ? isProjectsActive : location.pathname === "/" && activeSection === item.href.slice(1)) ? "active" : ""}`}
                  aria-current={
                    item.href === "#work" ? isProjectsActive : location.pathname === "/" && activeSection === item.href.slice(1)
                      ? "location"
                      : undefined
                  }
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 xl:flex">
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-switch"
              aria-label={
                lightMode ? "Switch to dark mode" : "Switch to light mode"
              }
              title={lightMode ? "Dark mode" : "Light mode"}
            >
              {lightMode ? <Moon size={15} /> : <Sun size={15} />}
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              className={`language-switch ${language === "ar" ? "is-ar" : "is-en"}`}
              role="switch"
              aria-checked={language === "ar"}
              aria-label={
                language === "ar" ? "Switch to English" : "Switch to Arabic"
              }
            >
              <span className="language-switch-options" aria-hidden>
                <span>EN</span>
                <span>AR</span>
                <span className="language-switch-thumb" />
              </span>
            </button>
            <Magnetic strength={0.2}>
              <a
                href={homeHref("#contact")}
                className="btn-ghost nav-cta !px-5 !py-2.5 text-sm"
              >
                Let’s Talk <span aria-hidden>↗</span>
              </a>
            </Magnetic>
          </div>

          <button
            className="menu-toggle flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hover)] xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls={open ? "mobile-navigation" : undefined}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu — full screen overlay */}

      {open && (
        <div
          className="mobile-navigation fixed inset-0 z-40 flex flex-col bg-[var(--menu-surface)] backdrop-blur-xl xl:hidden"
          id="mobile-navigation"
          role="navigation"
          aria-label="Mobile"
          data-lenis-prevent
        >
          <ul className="flex flex-col gap-2">
            {[
              ...NAV_ITEMS,
            ].map((item, i) => (
              <li key={item.href}>
                <a
                  href={homeHref(item.href)}
                  onClick={() => {
                    setOpen(false);
                    document
                      .querySelector<HTMLButtonElement>(".menu-toggle")
                      ?.focus();
                  }}
                  aria-current={
                    item.href === "#work" ? isProjectsActive : location.pathname === "/" && activeSection === item.href.slice(1)
                      ? "location"
                      : undefined
                  }
                  className="group flex items-baseline gap-4 py-3"
                >
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    0{i + 1}
                  </span>
                  <span
                    style={{ animationDelay: i * 0.06 + "s" }}
                    className="mobile-navigation-label font-display font-medium tracking-tight transition-colors group-hover:text-[var(--accent-from)]"
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="label-mono mt-6">{personal.title}</p>
          <button
            type="button"
            onClick={() => {
              toggleLanguage();
              setOpen(false);
            }}
            className={`language-switch mt-6 ${language === "ar" ? "is-ar" : "is-en"}`}
            role="switch"
            aria-checked={language === "ar"}
            aria-label={
              language === "ar" ? "Switch to English" : "Switch to Arabic"
            }
          >
            <span className="language-switch-options" aria-hidden>
              <span>EN</span>
              <span>AR</span>
              <span className="language-switch-thumb" />
            </span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-switch mt-4"
            aria-label={
              lightMode ? "Switch to dark mode" : "Switch to light mode"
            }
          >
            {lightMode ? <Moon size={16} /> : <Sun size={16} />}
            <span>{lightMode ? "Dark mode" : "Light mode"}</span>
          </button>
        </div>
      )}
    </>
  );
}
