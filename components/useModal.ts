"use client";
// Drives a native <dialog> as a modal: the browser makes the page behind inert, traps focus and closes it on Escape.
// We add the .open class a frame later so the CSS entrance runs, and hand focus back to whatever opened it.
import { useEffect, useRef } from "react";

export function useModal(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      const opener = document.activeElement as HTMLElement | null;
      d.showModal();
      // The dialog only becomes visible with .open, and hidden elements can't take focus, so focus after adding it.
      requestAnimationFrame(() => {
        d.classList.add("open");
        d.querySelector<HTMLElement>("[data-autofocus]")?.focus();
      });
      const closed = () => {
        d.classList.remove("open");
        onClose();
        opener?.focus?.({ preventScroll: true });
      };
      d.addEventListener("close", closed, { once: true });
    } else if (!open && d.open) d.close();
  }, [open, onClose]);
  return ref;
}

/** Close when the click lands on the dialog's own backdrop area rather than its content. */
export const onBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
  if (e.target === e.currentTarget) e.currentTarget.close();
};
