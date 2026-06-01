import Link from "next/link";
import { type ReactNode } from "react";
import { Info, Lightbulb, AlertTriangle } from "lucide-react";

type CalloutType = "note" | "tip" | "warning";

const calloutConfig: Record<CalloutType, { icon: typeof Info; color: string }> = {
  note: { icon: Info, color: "var(--accent)" },
  tip: { icon: Lightbulb, color: "var(--accent)" },
  warning: { icon: AlertTriangle, color: "#f5a623" },
};

function Callout({
  type = "note",
  children,
}: {
  type?: CalloutType;
  children: ReactNode;
}) {
  const { icon: Icon, color } = calloutConfig[type];
  return (
    <div
      className="my-8 flex gap-4 rounded-[var(--radius)] border border-border bg-surface p-5"
      style={{ borderLeftColor: color, borderLeftWidth: 3 }}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" style={{ color }} />
      <div className="text-[0.95rem] leading-relaxed text-muted [&>*:first-child]:mt-0">
        {children}
      </div>
    </div>
  );
}

function Figure({ src, alt }: { src?: string; alt?: string }) {
  return (
    <figure className="my-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt ?? ""} className="w-full rounded-[var(--radius)] border border-border" />
      {alt ? (
        <figcaption className="mt-3 text-center font-mono text-xs uppercase tracking-[0.1em] text-faint">
          {alt}
        </figcaption>
      ) : null}
    </figure>
  );
}

function SmartLink({ href = "", children }: { href?: string; children?: ReactNode }) {
  const internal = href.startsWith("/") || href.startsWith("#");
  if (internal) return <Link href={href}>{children}</Link>;
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export const mdxComponents = {
  Callout,
  Figure,
  a: SmartLink,
  img: Figure,
};
