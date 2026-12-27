import Link from "next/link";
import { Arrow } from "@/components/ui/Signal";
import { MatchClip } from "./SceneControls";

export type Demo = {
  kind: "product" | "video" | "example";
  name: string;
  href: string;
  label: string;
};

export function DemoAction({
  kind,
  name,
  href,
  label,
  className,
}: Demo & { className: string }) {
  if (kind === "video") return <MatchClip className={className} />;
  if (kind === "example")
    return (
      <Link href={href} className={className} prefetch={false}>
        {label}
        <Arrow icon="right" />
      </Link>
    );
  return (
    <a
      href={href}
      className={className}
      aria-label={label.includes(name) ? undefined : label + " for " + name}
    >
      {label}
      <Arrow />
    </a>
  );
}
