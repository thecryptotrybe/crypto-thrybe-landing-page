import type { CSSProperties, ReactNode } from "react";
import { useInView } from "../../hooks/useInView";

type Variant = "up" | "down" | "left" | "right" | "scale" | "fade";

type Props = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "h2" | "p" | "span";
};

export function Reveal({
  children,
  className = "",
  variant = "up",
  delay = 0,
  as: Tag = "div",
}: Props) {
  const { ref, inView } = useInView<HTMLElement>();

  const style = {
    "--reveal-delay": `${delay}ms`,
  } as CSSProperties;

  return (
    <Tag
      ref={ref as never}
      style={style}
      className={`reveal reveal-${variant} ${inView ? "is-visible" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
