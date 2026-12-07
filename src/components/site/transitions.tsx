"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ComponentProps } from "react";

// Moving between pages crossfades with the browser's View Transitions, where it has them.
// The transition waits until the new page has rendered, then fades from the old to the new.
let finish: (() => void) | null = null;

type VT = { startViewTransition?: (cb: () => Promise<void>) => unknown };

// Mount once: tells a pending transition that the new page is on screen.
export function RouteTransitions() {
  const path = usePathname();
  useEffect(() => {
    finish?.();
    finish = null;
  }, [path]);
  return null;
}

export function TLink({ href, onClick, ...rest }: ComponentProps<typeof Link>) {
  const router = useRouter();
  const path = usePathname();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        const doc = document as Document & VT;
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          !doc.startViewTransition ||
          typeof href !== "string" ||
          href === path ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        e.preventDefault();
        doc.startViewTransition(
          () =>
            new Promise<void>((resolve) => {
              finish = resolve;
              router.push(href);
              // never hold the page hostage if something goes wrong
              window.setTimeout(resolve, 1000);
            }),
        );
      }}
      {...rest}
    />
  );
}
