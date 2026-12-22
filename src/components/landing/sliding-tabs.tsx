import { type ReactNode, useLayoutEffect, useRef } from "react";

/**
 * Slides one underline between buttons. Until it has been measured, the
 * pressed button draws its own underline, so server-rendered tabs look right.
 */
export function SlidingTabs({
  selected,
  label,
  className,
  children,
}: {
  /** Leave undefined until the initial tab is known. */
  selected: string | undefined;
  label: string;
  className: string;
  children: ReactNode;
}) {
  const barRef = useRef<HTMLFieldSetElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const bar = barRef.current;
    const line = lineRef.current;
    const tab = bar?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (selected === undefined || !bar || !line || !tab) return;

    const measure = () => ({
      translate: `${tab.offsetLeft}px ${tab.offsetTop + tab.offsetHeight - 2}px`,
      width: `${tab.offsetWidth}px`,
    });
    let placed = measure();
    Object.assign(line.style, placed);
    bar.dataset.sliding = "";

    // Follow layout changes without sliding. The observer also fires as soon
    // as it starts, when nothing has moved and a slide may be under way.
    const observer = new ResizeObserver(() => {
      const next = measure();
      if (next.translate === placed.translate && next.width === placed.width)
        return;
      placed = next;
      line.style.transition = "none";
      Object.assign(line.style, placed);
      void line.offsetWidth;
      line.style.transition = "";
    });
    observer.observe(bar);
    for (const button of bar.querySelectorAll("button"))
      observer.observe(button);
    return () => observer.disconnect();
  }, [selected]);

  return (
    <fieldset ref={barRef} className={`tabs ${className}`} aria-label={label}>
      {children}
      <span ref={lineRef} className="tabs-line" aria-hidden="true" />
    </fieldset>
  );
}
