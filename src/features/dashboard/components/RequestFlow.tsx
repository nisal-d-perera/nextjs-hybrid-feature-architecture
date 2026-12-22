"use client";

import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Check, Copy, Folder, RotateCcw } from "lucide-react";
import { steps } from "../constants/flow.constants";
import styles from "./RequestFlow.module.css";

export function RequestFlow() {
  const [current, setCurrent] = useState(0);
  const [copyStatus, setCopyStatus] = useState("");
  const step = steps[current];
  const last = current === steps.length - 1;

  function select(index: number) {
    setCurrent(index);
    setCopyStatus("");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(step.code);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select code to copy");
    }
  }

  return (
    <section className={"surface " + styles.explorer} aria-label="Users request flow">
      <div className={styles.canvas}>
        <ol className={styles.nodes}>
          {steps.map(({ label, file, icon: Icon, color, background }, index) => (
            <li key={file}>
              {index > 0 && <ArrowDown className={styles.arrow} size={22} strokeWidth={1.6} />}
              <button
                aria-pressed={current === index}
                className={styles.node}
                onClick={() => select(index)}
              >
                <span className={styles.symbol} style={{ color, background }}>
                  <Icon size={19} strokeWidth={2} />
                </span>
                <span className="font-semibold">{label}</span>
                <code className="ml-auto text-[13px] text-muted">{file}</code>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.description}>
        <div aria-live="polite" className="grid gap-4">
          <div className="flex items-center gap-3 text-sm font-medium text-primary">
            <span>
              Step {current + 1} of {steps.length}
            </span>
            <span aria-hidden className="flex gap-1">
              {steps.map(({ file }, i) => (
                <span
                  key={file}
                  className={
                    "w-5 h-1 rounded-full " + (i <= current ? "bg-primary" : "bg-line")
                  }
                />
              ))}
            </span>
          </div>
          <h2 className="text-[26px]">{step.title}</h2>
          <p className="text-[15px] leading-relaxed text-muted">{step.detail}</p>
          <div className="flex gap-2 items-center text-muted mt-2">
            <Folder size={16} />
            <code className="text-[13px] break-all">{step.path}</code>
          </div>
          <div className={styles.code}>
            <div className="flex items-center gap-2 justify-between border-b border-white/10 pl-5 pr-2 py-1">
              <span className="text-[13px] font-mono">{step.file}</span>
              <button
                className="flex items-center gap-2 p-2 text-xs text-slate-300 hover:text-white"
                aria-label="Copy code"
                onClick={copy}
              >
                {copyStatus}
                {copyStatus === "Copied" ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>
            <pre>
              <code>
                {step.code
                  .split(
                    /("[^"]+"|\b(?:import|from|export|default|function|const|return|await|if|throw)\b)/g,
                  )
                  .map((token, i) =>
                    i % 2 ? (
                      <span
                        key={i}
                        className={
                          token.startsWith('"') ? "text-emerald-300" : "text-violet-300"
                        }
                      >
                        {token}
                      </span>
                    ) : (
                      token
                    ),
                  )}
              </code>
            </pre>
          </div>
        </div>
        <p className="text-sm mt-5 mb-7 text-muted">
          <strong className="font-semibold text-ink">Responsibility</strong> ·{" "}
          {step.responsibility}
        </p>
        <div className="mt-auto pt-5 flex border-t border-line justify-between gap-3 text-sm font-medium">
          <button
            className="flex items-center gap-2 text-muted hover:text-ink disabled:opacity-45"
            disabled={current === 0}
            onClick={() => select(current - 1)}
          >
            <ArrowLeft size={16} /> Previous
          </button>
          <button
            className="flex items-center gap-2 text-primary hover:underline"
            onClick={() => select(last ? 0 : current + 1)}
          >
            {last ? (
              <>
                Start over <RotateCcw size={16} />
              </>
            ) : (
              <>
                Next step <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
