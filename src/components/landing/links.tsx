import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function DocsLink({
  path = "",
  children,
  plain = false,
}: {
  path?: string;
  children: ReactNode;
  plain?: boolean;
}) {
  return (
    <Link
      to="/docs/$"
      params={{ _splat: path }}
      className={plain ? undefined : "doclink"}
    >
      {children}
      {!plain && <ArrowRight />}
    </Link>
  );
}
