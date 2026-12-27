import Link from "@/components/ui/Link";
import type { ComponentProps, ReactNode } from "react";

/**
 * Buttons (Part 02): 48px tall, 2px radius, 13px uppercase Manrope 600.
 * primary   — graphite fill, white label; hover gold fill, graphite label (5.1:1)
 * secondary — transparent, 1.2px graphite border; hover ivory fill
 * text      — text link with drawn underline
 * Disabled  — soft taupe on ivory (use the `disabled` prop on <button>)
 */
export type ButtonVariant = "primary" | "secondary" | "text";

const base =
  "t-button inline-flex items-center justify-center gap-2 min-h-12 rounded-control select-none transition-[background-color,color,border-color] duration-[250ms] ease-brand disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  primary:
    "px-7 bg-ink text-white hover:bg-accent hover:text-ink disabled:bg-bg-alt disabled:text-taupe",
  secondary:
    "px-7 border-[1.2px] border-ink text-ink bg-transparent hover:bg-bg-alt disabled:border-taupe disabled:text-taupe",
  text: "group text-ink px-0 min-h-11",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`.trim();
}

type Common = { variant?: ButtonVariant; children: ReactNode; className?: string; icon?: ReactNode };

export function ButtonLink({
  variant = "primary",
  children,
  className = "",
  icon,
  href,
  external,
  ...rest
}: Common & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href" | "className" | "children">) {
  const content =
    variant === "text" ? (
      <>
        <span className="link-draw">{children}</span>
        {icon}
      </>
    ) : (
      <>
        {children}
        {icon}
      </>
    );
  if (external || /^(https?:|mailto:|tel:)/.test(href) || href.endsWith(".pdf")) {
    const isHttp = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={buttonClass(variant, className)}
        {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {content}
        {isHttp && <span aria-hidden="true">↗</span>}
        {isHttp && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)} {...rest}>
      {content}
    </Link>
  );
}

export function Button({
  variant = "primary",
  children,
  className = "",
  icon,
  type = "button",
  ...rest
}: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button type={type} className={buttonClass(variant, className)} {...rest}>
      {variant === "text" ? <span className="link-draw">{children}</span> : children}
      {icon}
    </button>
  );
}
