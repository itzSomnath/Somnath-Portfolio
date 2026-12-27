"use client";

import NextLink from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * The site's internal link. next/link loads every linked page as soon as the link is on screen, about 20
 * requests per visit. This one waits for a sign that the visitor wants the page: pointer over it,
 * finger on it, or keyboard focus. Use it instead of next/link everywhere.
 */
export default function Link({ onPointerEnter, onFocus, ...props }: Omit<ComponentProps<typeof NextLink>, "prefetch">) {
  const [wanted, setWanted] = useState(false);
  return (
    <NextLink
      {...props}
      prefetch={wanted ? null : false}
      onPointerEnter={(e) => { setWanted(true); onPointerEnter?.(e); }}
      onFocus={(e) => { setWanted(true); onFocus?.(e); }}
    />
  );
}
