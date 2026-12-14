import { useEffect, useRef, type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useFinePointer } from "@/hooks/useMediaQuery";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Subtle magnetic hover — the element leans toward the cursor.
 * Disabled for touch devices and reduced-motion users.
 */
export function Magnetic({
  children,
  strength = 0.25,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);
  const frame = useRef<number | undefined>(undefined);
  const reduced = useReducedMotion();
  const fine = useFinePointer();

  useEffect(() => () => {
    if (frame.current !== undefined) cancelAnimationFrame(frame.current);
  }, []);

  if (reduced || !fine) {
    return <div className={className}>{children}</div>;
  }

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const outer = ref.current;
    const inner = contentRef.current;
    if (!outer || !inner) return;
    const rect = outer.getBoundingClientRect();
    let x = (e.clientX - rect.left - rect.width / 2) * strength;
    let y = (e.clientY - rect.top - rect.height / 2) * strength;
    const distance = Math.hypot(x, y);
    if (distance > 4) { x *= 4 / distance; y *= 4 / distance; }
    if (frame.current !== undefined) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      inner.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  };
  const onLeave = () => {
    if (frame.current !== undefined) cancelAnimationFrame(frame.current);
    frame.current = undefined;
    if (contentRef.current) contentRef.current.style.transform = "";
  };
  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <span ref={contentRef} style={{ transition: "transform var(--motion-duration-micro, 180ms) var(--motion-ease, cubic-bezier(.22,1,.36,1))", display: "inline-block" }}>{children}</span>
    </div>
  );
}
