import {
  ChevronRight,
  Circle,
  DollarSign,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Details, formatDuration } from "./shared";

const icons: Record<"user" | "tool" | "assistant", LucideIcon> = {
  user: ChevronRight,
  tool: DollarSign,
  assistant: Circle,
};

function Entry({
  kind,
  children,
}: {
  kind: keyof typeof icons;
  children: ReactNode;
}) {
  const Icon = icons[kind];
  return (
    <div className={`entry ${kind}`}>
      <span className="tile" aria-hidden="true">
        <Icon />
      </span>
      {children}
    </div>
  );
}

function Message({
  from,
  children,
}: {
  from: "user" | "assistant";
  children: ReactNode;
}) {
  return (
    <Entry kind={from}>
      <div>
        <span className="entry-kind">{from}</span>
        <p>{children}</p>
      </div>
    </Entry>
  );
}

function ToolCall({
  name,
  input,
  failed = false,
  ms,
  lines,
  open,
  children,
}: {
  name: string;
  input: string;
  failed?: boolean;
  ms: number;
  lines: number;
  open?: boolean;
  children: ReactNode;
}) {
  return (
    <Entry kind="tool">
      <details open={open}>
        <summary>
          <span className="entry-kind">tool</span>
          <b>{name}</b>
          <code>{input}</code>
          <span className="tool-meta">
            <span className={failed ? "failed" : undefined}>
              {failed ? "error" : "result captured"}
            </span>
            <span className="tool-time"> · {formatDuration(ms)}</span>
            <span className="tool-lines">
              {" "}
              · {lines} {lines === 1 ? "line" : "lines"}
            </span>
          </span>
          <ChevronRight />
        </summary>
        <div className="tool-result">{children}</div>
      </details>
    </Entry>
  );
}

function Turn({
  number,
  stop,
  ms,
  cache,
  children,
}: {
  number: number;
  stop: string;
  ms: number;
  cache: number;
  children: ReactNode;
}) {
  return (
    <section className="turn" aria-label={`Request ${number}`}>
      <div className="turn-info">
        <b>#{number}</b>
        <span className="stop">{stop}</span>
        <span>
          <span className="ok">200</span> · {formatDuration(ms)}
        </span>
        <span>cache {cache}%</span>
      </div>
      <div className="entries">{children}</div>
    </section>
  );
}

export function SessionTranscript() {
  return (
    <>
      <Details
        className="stats session-stats"
        values={{
          Client: "claude-code",
          Requests: "4",
          "Tokens in \u00b7 out": "50k \u00b7 964",
          "Tool calls": (
            <>
              3 · <span className="failed">1 error</span>
            </>
          ),
        }}
      />
      <div className="transcript">
        <Turn number={1} stop="tool_use" ms={27400} cache={0}>
          <Message from="user">Fix the failing slug test.</Message>
          <ToolCall
            name="Bash"
            input="pnpm test slug"
            failed
            ms={1210}
            lines={3}
          >
            FAIL src/slug.test.ts &gt; slugs a title
            <br />
            Expected "hello-world", received "Hello-World"
            <br />
            Tests 1 failed | 7 passed (8)
          </ToolCall>
        </Turn>
        <Turn number={2} stop="tool_use" ms={3420} cache={98}>
          <ToolCall name="Edit" input="src/slug.ts" ms={38} lines={1} open>
            <del>− return slug;</del>
            <ins>+ return slug.toLowerCase();</ins>
          </ToolCall>
        </Turn>
        <Turn number={3} stop="tool_use" ms={2060} cache={99}>
          <ToolCall name="Bash" input="pnpm test slug" ms={1180} lines={2}>
            ✓ src/slug.test.ts (8 tests)
            <br />
            Tests 8 passed (8)
          </ToolCall>
        </Turn>
        <Turn number={4} stop="end_turn" ms={2740} cache={99}>
          <Message from="assistant">
            Slugs now use lowercase. All 8 tests pass.
          </Message>
        </Turn>
      </div>
    </>
  );
}
