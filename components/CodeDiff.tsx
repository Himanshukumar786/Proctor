"use client";

import { useMemo, useState } from "react";
import { Copy, ExternalLink } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

import { Button } from "@/components/ui/button";

function withPrefix(code: string, prefix: string): string {
  return code
    .split("\n")
    .filter((line) => line.length > 0)
    .map((line) => `${prefix} ${line}`)
    .join("\n");
}

export function CodeDiff({
  before,
  after,
  githubUrl,
  file,
  line,
}: {
  before: string;
  after: string;
  githubUrl?: string;
  file: string;
  line: number;
}) {
  const [copied, setCopied] = useState(false);

  const diffText = useMemo(() => {
    return `${withPrefix(before, "-")}\n${withPrefix(after, "+")}`;
  }, [before, after]);

  const githubTarget = useMemo(() => {
    if (!githubUrl) return "";
    const cleaned = githubUrl.replace(/\.git$/, "").replace(/\/$/, "");
    return `${cleaned}/blob/main/${file}#L${line}`;
  }, [file, githubUrl, line]);

  const copyFix = async () => {
    await navigator.clipboard.writeText(after);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={copyFix}>
          <Copy className="h-3.5 w-3.5" />
          {copied ? "Copied" : "Copy Fix"}
        </Button>
        {githubTarget && (
          <a href={githubTarget} target="_blank" rel="noreferrer">
            <Button size="sm" variant="outline" type="button">
              <ExternalLink className="h-3.5 w-3.5" />
              View in GitHub
            </Button>
          </a>
        )}
      </div>
      <div className="overflow-hidden rounded-lg border border-[#222222]">
        <SyntaxHighlighter
          language="python"
          style={vscDarkPlus}
          customStyle={{ margin: 0, background: "#0B0B0B", fontSize: "0.78rem", lineHeight: "1.5" }}
          wrapLines
          showLineNumbers
          lineProps={(lineNumber) => {
            const line = diffText.split("\n")[lineNumber - 1] ?? "";
            const backgroundColor = line.startsWith("+")
              ? "rgba(16,185,129,0.15)"
              : line.startsWith("-")
                ? "rgba(239,68,68,0.15)"
                : "transparent";

            return { style: { display: "block", backgroundColor } };
          }}
        >
          {diffText}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
