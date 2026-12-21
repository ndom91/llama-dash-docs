import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function DocsLink({
  path = "",
  children,
  plain = false,
  className = plain ? undefined : "doclink",
}: {
  path?: string;
  children: ReactNode;
  plain?: boolean;
  className?: string;
}) {
  return (
    <Link to="/docs/$" params={{ _splat: path }} className={className}>
      {children}
      {!plain && <ArrowRight />}
    </Link>
  );
}
