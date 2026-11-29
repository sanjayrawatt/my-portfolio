import type { ReactNode } from "react";
import { useInView } from "../hooks/useInView";

interface RevealProps {
  animation?: "fadeIn" | "fadeInUp" | "zoomIn";
  className?: string;
  children: ReactNode;
}

export function Reveal({ animation = "fadeIn", className = "", children }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const anim = inView ? `animate__animated animate__${animation}` : "reveal-hidden";

  return (
    <div ref={ref} className={`${anim} ${className}`.trim()}>
      {children}
    </div>
  );
}
