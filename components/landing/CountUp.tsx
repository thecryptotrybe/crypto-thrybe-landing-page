import { useEffect, useState } from "react";
import { useInView } from "../../hooks/useInView";

type Props = {
  end: number;
  suffix?: string;
  duration?: number;
  className?: string;
};

export function CountUp({ end, suffix = "", duration = 1600, className = "" }: Props) {
  const { ref, inView } = useInView<HTMLParagraphElement>({ threshold: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(end);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, end, duration]);

  return (
    <p ref={ref} className={className}>
      {value.toLocaleString()}
      {suffix || "+"}
    </p>
  );
}
