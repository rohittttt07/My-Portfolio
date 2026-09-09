import { useEffect, useRef, useState } from "react";
import "./Reveal.css";

function Reveal({
  children,
  className = "",
  direction = "up",
  stagger = false,
}) {
  const revealRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = revealRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={revealRef}
      className={[
        "reveal",
        `reveal-${direction}`,
        isVisible ? "reveal-visible" : "",
        stagger ? "reveal-stagger" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

export default Reveal;