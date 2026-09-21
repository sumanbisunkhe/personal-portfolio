import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUp,
  Bot,
  Check,
  ChevronRight,
  Copy,
  Github,
  Linkedin,
  Mail,
  RotateCcw,
  Square,
  X,
} from "lucide-react";
import type { ChatMessage } from "@shared/chat";

const API_URL = "/api/chat";

const GREETING =
  "Ask me about Suman's experience, projects, Java stack, or how to get in touch.";

const WELCOME_QUESTIONS = [
  "Tell me about Suman",
  "What is his Java experience?",
  "Show me his projects",
  "What technologies does he use?",
  "Tell me about Qpixel",
];

const QUICK_ACTIONS = [
  { label: "Experience", q: "What is Suman's professional experience?" },
  { label: "Projects", q: "Tell me about his projects" },
  { label: "Tech Stack", q: "What technologies does he use?" },
  { label: "Education", q: "Where did Suman study?" },
  { label: "Qpixel", q: "What does Suman do at Qpixel?" },
  { label: "GitHub", q: "Where can I find Suman's GitHub?" },
  { label: "Contact", q: "How can I contact Suman?" },
];

const PROJECTS: Record<string, { name: string; tagline: string; tags: string[] }> = {
  "library management system": {
    name: "Library Management System",
    tagline: "Secure book reservations, fine management and role-based access.",
    tags: ["Spring Boot", "JWT", "PostgreSQL", "RBAC"],
  },
  "inventory control system": {
    name: "Inventory Control System",
    tagline: "Backend inventory tracking with CSV import/export and low-stock alerts.",
    tags: ["Spring Boot", "JWT", "MySQL", "CSV"],
  },
  "content management system": {
    name: "Content Management System",
    tagline: "API-first content delivery with admin-only management.",
    tags: ["Spring Boot", "JWT", "PostgreSQL", "MapStruct"],
  },
};

function projectCardsFor(text: string) {
  const lower = text.toLowerCase();
  return Object.values(PROJECTS).filter((p) => lower.includes(p.name.toLowerCase()));
}

function contactActionsFor(text: string) {
  const lower = text.toLowerCase();
  const out: { label: string; icon: typeof Mail; href: string }[] = [];
  if (lower.includes("sumanbisunkhe304@gmail.com") || lower.includes("gmail") && lower.includes("sumanbisunkhe")) {
    out.push({ label: "Email Suman", icon: Mail, href: "mailto:sumanbisunkhe304@gmail.com" });
  }
  if (lower.includes("linkedin.com/in/sumanbisunkhe")) {
    out.push({ label: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/in/sumanbisunkhe" });
  }
  if (lower.includes("github.com/sumanbisunkhe")) {
    out.push({ label: "GitHub", icon: Github, href: "https://github.com/sumanbisunkhe" });
  }
  return out;
}

function Inline({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const pattern = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\(([^)]+)\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      nodes.push(<code key={i++} className="ai-ic">{m[1].slice(1, -1)}</code>);
    } else if (m[2] !== undefined) {
      nodes.push(<strong key={i++}>{m[2].slice(2, -2)}</strong>);
    } else if (m[3] !== undefined) {
      nodes.push(
        <a key={i++} href={m[4]} target="_blank" rel="noopener noreferrer">
          {m[3].slice(1, -1)}
        </a>
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* ignore */
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }
  return (
    <div className="ai-cblock">
      <div className="ai-chead">
        <span>{lang || "code"}</span>
        <button type="button" onClick={copy} aria-label="Copy code">
          {copied ? <Check size={13} /> : <Copy size={13} />}
        </button>
      </div>
      <pre className="ai-cpre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function Markdown({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let key = 0;
  const lines = text.split("\n");
  let code: { lang: string; body: string[] } | null = null;
  let listBuf: { items: string[]; ordered: boolean } | null = null;

  const flushList = () => {
    if (!listBuf) return;
    const Tag = listBuf.ordered ? "ol" : "ul";
    blocks.push(
      <Tag key={key++} className={listBuf.ordered ? "ai-ol" : "ai-ul"}>
        {listBuf.items.map((it, idx) => (
          <li key={idx}>
            <Inline text={it} />
          </li>
        ))}
      </Tag>
    );
    listBuf = null;
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (line.trimStart().startsWith("```")) {
      flushList();
      if (code) {
        blocks.push(<CodeBlock key={key++} lang={code.lang} code={code.body.join("\n")} />);
        code = null;
      } else {
        code = { lang: line.trim().slice(3).trim(), body: [] };
      }
      continue;
    }
    if (code) {
      code.body.push(line);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      flushList();
      const Tag = `h${heading[1].length}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
      blocks.push(
        <Tag key={key++} className="ai-h">
          <Inline text={heading[2]} />
        </Tag>
      );
      continue;
    }

    const ul = line.match(/^\s*[-*]\s+(.*)$/);
    const ol = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (ul || ol) {
      const ordered = Boolean(ol);
      const item = (ul?.[1] ?? ol?.[1] ?? "").trim();
      if (!listBuf || listBuf.ordered !== ordered) {
        flushList();
        listBuf = { items: [], ordered };
      }
      listBuf.items.push(item);
      continue;
    }

    flushList();
    if (!line.trim()) continue;
    blocks.push(
      <p key={key++}>
        <Inline text={line} />
      </p>
    );
  }
  if (code) blocks.push(<CodeBlock key={key++} lang={code.lang} code={code.body.join("\n")} />);
  flushList();
  return <>{blocks}</>;
}

export function AIChat() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState<string>("");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stopped, setStopped] = useState(false);

  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const streaming = busy && !stopped;
  const started = turns.some((t) => t.role === "assistant");
  const lastCommitted = turns[turns.length - 1]?.role === "assistant" ? turns[turns.length - 1].content : null;

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns, draft, busy, open]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 90);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onCloseRequest = () => {
      abortRef.current?.abort();
      setOpen(false);
    };
    window.addEventListener("aichat:close", onCloseRequest);
    return () => window.removeEventListener("aichat:close", onCloseRequest);
  }, []);

  function close() {
    abortRef.current?.abort();
    setOpen(false);
    launcherRef.current?.focus();
  }

  function clear() {
    abortRef.current?.abort();
    setTurns([]);
    setDraft("");
    setInput("");
    setError(null);
    setBusy(false);
    setStopped(false);
    inputRef.current?.focus();
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;

    const history = [...turns, { role: "user" as const, content }];
    setTurns(history);
    setInput("");
    setError(null);
    setDraft("");
    setBusy(true);
    setStopped(false);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Request failed. Please try again.");
      }

      if (res.headers.get("content-type")?.includes("application/json")) {
        const payload = (await res.json()) as { content?: string; error?: string };
        if (payload.error) throw new Error(payload.error);
        if (typeof payload.content === "string" && payload.content.trim()) {
          setTurns((prev) => [...prev, { role: "assistant", content: payload.content! }]);
        }
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let final = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          let payload: { content?: string; done?: boolean; error?: string };
          try {
            payload = JSON.parse(line);
          } catch {
            continue;
          }
          if (typeof payload.content === "string") {
            final += payload.content;
            setDraft(final);
          } else if (payload.error) {
            throw new Error(payload.error);
          } else if (payload.done) {
            break;
          }
        }
      }

      if (final.trim()) {
        setTurns((prev) => [...prev, { role: "assistant", content: final }]);
      }
    } catch (err) {
      if (controller.signal.aborted && stopped) {
        if (draft.trim()) {
          setTurns((prev) => [...prev, { role: "assistant", content: draft }]);
        }
      } else {
        setError(
          err instanceof Error
            ? err.message === "This operation was aborted" ||
              err.message === "The user aborted a request."
              ? "Request cancelled."
              : err.message
            : "Something went wrong. Please try again."
        );
      }
    } finally {
      abortRef.current = null;
      setDraft("");
      setBusy(false);
      setStopped(false);
    }
  }

  function stop() {
    setStopped(true);
    abortRef.current?.abort();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  }

  function autoResize(el: HTMLTextAreaElement) {
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }

  return (
    <>
      <div className="ai-fab">
        <span className="ai-launcher-label">Ask my assistant</span>
        <button
          ref={launcherRef}
          className="ai-launcher"
          type="button"
          aria-label={open ? "Close Personal Assistant" : "Open Personal Assistant"}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => (open ? close() : setOpen(true))}
        >
          <Bot size={22} />
        </button>
      </div>

      {open && (
        <section className="ai-window" role="dialog" aria-modal="true" aria-label="Personal Assistant">
          <header className="ai-head">
            <span className="ai-brand-icon" aria-hidden="true">
              <Bot size={17} />
            </span>
            <span className="ai-brand">
              <b>Suman's Assistant</b>
              <small>
                <i aria-hidden="true" />
                Online
              </small>
            </span>
            <span className="ai-head-actions">
              <button
                type="button"
                aria-label="Clear conversation"
                title="Clear conversation"
                disabled={turns.length === 0 && !streaming}
                onClick={clear}
              >
                <RotateCcw size={15} />
              </button>
              <button type="button" aria-label="Close chat" title="Close chat" onClick={close}>
                <X size={17} />
              </button>
            </span>
          </header>

          <div className="ai-messages" ref={bodyRef} role="log" aria-live="polite" aria-busy={busy}>
            <div className="ai-msg">
              <span className="ai-avatar" aria-hidden="true">
                <Bot size={13} />
              </span>
              <div className="ai-body">
                <div className="ai-text">
                  <Markdown text={GREETING} />
                </div>
                {turns.length === 0 && !busy && (
                  <div className="ai-suggests" aria-label="Suggested questions">
                    {WELCOME_QUESTIONS.map((q) => (
                      <button key={q} className="ai-sugg" type="button" onClick={() => send(q)}>
                        {q}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {turns.map((turn, i) =>
              turn.role === "user" ? (
                <div key={i} className="ai-msg user" aria-label="You">
                  <span className="ai-ububble">{turn.content}</span>
                </div>
              ) : (
                <div key={i} className="ai-msg">
                  <span className="ai-avatar" aria-hidden="true">
                    <Bot size={13} />
                  </span>
                  <div className="ai-body">
                    <div className="ai-text">
                      <Markdown text={turn.content} />
                    </div>
                    {projectCardsFor(turn.content).map((p) => (
                      <a key={p.name} className="ai-card" href="#work">
                        <span className="ai-card-top">
                          <b>{p.name}</b>
                          <ChevronRight size={14} aria-hidden="true" />
                        </span>
                        <p>{p.tagline}</p>
                        <span className="ai-card-tags">
                          {p.tags.map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </span>
                      </a>
                    ))}
                    {(() => {
                      const acts = contactActionsFor(turn.content);
                      return acts.length > 0 ? (
                        <div className="ai-actions">
                          {acts.map((a) => (
                            <a
                              key={a.label}
                              className="ai-act"
                              href={a.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <a.icon size={13} aria-hidden="true" />
                              {a.label}
                            </a>
                          ))}
                        </div>
                      ) : null;
                    })()}
                  </div>
                </div>
              )
            )}

            {streaming && (
              <div className="ai-msg">
                <span className="ai-avatar" aria-hidden="true">
                  <Bot size={13} />
                </span>
                <div className="ai-body">
                  {draft ? (
                    <div className="ai-text">
                      <Markdown text={draft} />
                      <span className="ai-caret" aria-hidden="true" />
                    </div>
                  ) : (
                    <span className="ai-typing" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="ai-error" role="alert">
              <span>{error}</span>
              <button type="button" aria-label="Dismiss error" onClick={() => setError(null)}>
                <X size={13} />
              </button>
            </div>
          )}

          <div className="ai-composer">
            {started && !streaming && (
              <div className="ai-qa" role="group" aria-label="Quick actions">
                {QUICK_ACTIONS.map((a) => (
                  <button key={a.label} type="button" onClick={() => send(a.q)}>
                    {a.label}
                  </button>
                ))}
              </div>
            )}
            <div className="ai-input-row">
              <textarea
                ref={inputRef}
                className="ai-input"
                rows={1}
                value={input}
                placeholder="Ask me anything..."
                aria-label="Message Personal Assistant"
                onChange={(e) => {
                  setInput(e.target.value);
                  autoResize(e.target);
                }}
                onKeyDown={onKeyDown}
              />
              {streaming ? (
                <button
                  className="ai-send"
                  type="button"
                  aria-label="Stop generating"
                  title="Stop"
                  onClick={stop}
                >
                  <Square size={14} fill="currentColor" stroke="none" />
                </button>
              ) : (
                <button
                  className="ai-send"
                  type="button"
                  aria-label="Send message"
                  title="Send"
                  disabled={!input.trim() || busy}
                  onClick={() => send(input)}
                >
                  <ArrowUp size={16} />
                </button>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}