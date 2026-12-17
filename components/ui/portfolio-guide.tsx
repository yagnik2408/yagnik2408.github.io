"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Answer } from "./guide-answers";

function Mascot() {
  return <span className="mascot" aria-hidden="true">
    <span className="antenna" /><span className="visor"><i /><i /></span>
  </span>;
}

type Turn = { question: string; reply?: Answer };
const suggestions = ["Show his best AI projects", "What are his skills?", "Scheduler results", "Get his résumé"];

export function PortfolioGuide() {
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const history = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const request = useRef(0);
  const [query, setQuery] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const busy = turns.length > 0 && !turns.at(-1)?.reply;

  useEffect(() => {
    function compact() {
      launcher.current?.classList.toggle("compact", window.scrollY > 80);
    }
    compact();
    window.addEventListener("scroll", compact, { passive: true });
    return () => window.removeEventListener("scroll", compact);
  }, []);

  useEffect(() => {
    const node = history.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [turns]);

  function clearChat() {
    request.current++;
    setTurns([]);
    setQuery("");
    dialog.current?.close();
  }

  async function ask(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    const id = ++request.current;
    setQuery("");
    setTurns(previous => [...previous, { question }]);
    input.current?.focus();
    let reply: Answer;
    try {
      const { getReply } = await import("./guide-answers");
      reply = await getReply(question, turns.at(-1)?.reply?.href);
    } catch {
      reply = { body: "The portfolio notes couldn’t load. Please try again.", href: "/contact", label: "Contact Yagnik" };
    }
    if (id === request.current) setTurns(previous => [...previous.slice(0, -1), { question, reply }]);
  }

  return <>
    <button ref={launcher} type="button" className="guide-launch" aria-label="Ask about Yagnik" aria-haspopup="dialog"
      onClick={() => { dialog.current?.showModal(); input.current?.focus(); }}>
      <Mascot /><span>Ask about Yagnik</span>
    </button>
    <dialog ref={dialog} className="portfolio-guide" aria-labelledby="guide-heading">
      <header>
        <Mascot />
        <div>
          <h2 id="guide-heading">Chat with Orbit</h2>
          <p>Yagnik’s portfolio guide</p>
        </div>
        <button aria-label="Minimize chat" title="Minimize" onClick={() => dialog.current?.close()}>−</button>
        <button aria-label="Close and clear chat" title="Close and clear chat" onClick={clearChat}>×</button>
      </header>
      <div className="messages" ref={history} role="log" aria-label="Conversation">
        <div className="reply"><Mascot />
          <div className="bubble">Hi, I’m Orbit. I can help you explore Yagnik’s work, skills and experience. What would you like to know?</div>
        </div>
        {turns.length === 0 && <div className="prompts">
          {suggestions.map(prompt => <button key={prompt} onClick={() => ask(prompt)}>{prompt}</button>)}
        </div>}
        {turns.map(({ question, reply }, index) => (
          <div key={index}>
            <p className="bubble question">{question}</p>
            <div className="reply">
              <Mascot />
              <div className="bubble">
                {reply ? <>
                  <p>{reply.body}</p>
                  <Link href={reply.href} onClick={() => dialog.current?.close()}>{reply.label} ↗</Link>
                </> : <span className="thinking">Searching portfolio notes…</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={event => { event.preventDefault(); ask(query); }}>
        <input ref={input} aria-label="Your question" placeholder="Ask about Yagnik…" value={query}
          autoComplete="off" onChange={event => setQuery(event.target.value)} maxLength={400} />
        <button aria-label="Send question" disabled={busy || !query.trim()}>↑</button>
      </form>
    </dialog>
  </>;
}
