import type { ReactNode } from "react";

type BaseButtonProps = {
  children: ReactNode;
};

type AnchorProps = BaseButtonProps & {
  href: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  download?: string | boolean;
  className?: string;
};

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

export function PrimaryLinkButton({ children, href, target, rel, ariaLabel, download, className }: AnchorProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      download={download}
      className={join("btn btn-primary btn-link", className)}
    >
      {children}
    </a>
  );
}

export function SecondaryLinkButton({ children, href, target, rel, ariaLabel, download, className }: AnchorProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      download={download}
      className={join("btn btn-secondary btn-link", className)}
    >
      {children}
    </a>
  );
}
