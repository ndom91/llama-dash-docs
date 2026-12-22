import { Expand, X, ZoomIn } from "lucide-react";
import {
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";

/** Pointer travel, in px, before a press on the image counts as a drag. */
const dragThreshold = 4;

/**
 * A preview that opens its full-size image in a dialog. The preview stays a
 * link, so it also works without JavaScript and with modified clicks.
 */
export function ScreenshotViewer({
  image,
  label,
  children,
}: {
  /** Path to the screenshot, without its extension. */
  image: string;
  label: string;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  // Holds off the full-size download until the first visit.
  const [opened, setOpened] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  function open(event: MouseEvent) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    setOpened(true);
    setZoomed(false);
    dialogRef.current?.showModal();
  }

  /** Zooms around the clicked point, or the center for the keyboard. */
  function toggleZoom(event: MouseEvent<HTMLButtonElement>) {
    const fromKeyboard = event.detail === 0;
    // Releasing a drag also fires a click.
    if (!fromKeyboard && drag.current?.moved) return;
    const stage = stageRef.current;
    if (!stage) return;
    const button = event.currentTarget;
    const before = button.getBoundingClientRect();
    const x = fromKeyboard ? before.left + before.width / 2 : event.clientX;
    const y = fromKeyboard ? before.top + before.height / 2 : event.clientY;

    flushSync(() => setZoomed(!zoomed));
    const resized = button.getBoundingClientRect();
    const scale = resized.width / before.width;
    stage.scrollBy(
      resized.left + (x - before.left) * scale - x,
      resized.top + (y - before.top) * scale - y,
    );

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const after = button.getBoundingClientRect();
    button.animate(
      [
        {
          transform: `translate(${before.left - after.left}px, ${before.top - after.top}px) scale(${1 / scale})`,
        },
        { transform: "none" },
      ],
      { duration: 250, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }

  // Touch already pans by scrolling, so only a mouse needs dragging.
  function startDrag(event: PointerEvent) {
    drag.current = null;
    if (zoomed && event.pointerType === "mouse" && event.button === 0)
      drag.current = { x: event.clientX, y: event.clientY, moved: false };
  }
  function moveDrag(event: PointerEvent<HTMLButtonElement>) {
    const state = drag.current;
    if (!state || event.buttons === 0) return;
    const x = state.x - event.clientX;
    const y = state.y - event.clientY;
    if (!state.moved && Math.hypot(x, y) < dragThreshold) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    stageRef.current?.scrollBy(x, y);
    drag.current = { x: event.clientX, y: event.clientY, moved: true };
  }

  return (
    <>
      <div className="preview">
        <a
          href={`${image}.png`}
          target="_blank"
          rel="noopener"
          aria-haspopup="dialog"
          aria-label={`Enlarge ${label} screenshot`}
          onClick={open}
        >
          {children}
          <span>
            <Expand />
          </span>
        </a>
      </div>
      <dialog
        ref={dialogRef}
        className="viewer"
        aria-label={`${label} screenshot`}
      >
        <div className="viewer-bar">
          <b>{label}</b>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialogRef.current?.close()}
          >
            <X />
          </button>
        </div>
        {/* biome-ignore lint/a11y/noStaticElementInteractions lint/a11y/useKeyWithClickEvents: A shortcut for the close button and Escape. */}
        <div
          ref={stageRef}
          className="viewer-stage"
          data-zoomed={zoomed}
          onClick={(event) => {
            if (event.target === event.currentTarget)
              dialogRef.current?.close();
          }}
        >
          {opened && (
            <button
              type="button"
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              onClick={toggleZoom}
              onPointerDown={startDrag}
              onPointerMove={moveDrag}
            >
              <img
                src={`${image}.png`}
                alt={`llama-dash · ${label}`}
                draggable={false}
                // The preview's copy fills in while the sharper one loads.
                style={{ backgroundImage: `url(${image}.webp)` }}
              />
              <span aria-hidden="true">
                <ZoomIn />
              </span>
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
