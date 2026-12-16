"use client";

import { useState, useRef, useEffect } from "react";
import { quiz } from "@/lib/ziggyzap/quiz";

export function ZiggyQuiz({onExit,deliveryEnabled}: {deliveryEnabled:boolean; onExit: () => void}) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");
  const heading = useRef<HTMLHeadingElement>(null);
  const question = quiz[step];
  const score = answers.filter((a,i) => a === quiz[i].answer).length;
  const answered = answers.length > step;
  useEffect(() => { heading.current?.focus(); }, [step]);

  async function deliver(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/chat-lead", {method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({email:form.get("email"),consent:form.has("consent"),answers})});
      if (!res.ok || !(await res.json()).success) throw new Error();
      setStatus("sent");
    } catch { setStatus("error"); }
  }

  return <>
    <div className="min-h-0 flex-1 overflow-y-auto p-5 text-sm text-white">
      {question ? <>
        <p className="mb-2 text-gold">Question {step+1} of {quiz.length}</p>
        <h2 ref={heading} tabIndex={-1} className="mb-4 text-lg leading-snug">{question.question}</h2>
        {question.options.map((label,i) =>
          <button className="mb-2 block w-full rounded border border-white/60 p-2 text-left enabled:hover:bg-white/15 aria-pressed:border-gold aria-pressed:text-gold"
            key={label} disabled={answered} aria-pressed={answers[step]===i}
            onClick={() => setAnswers([...answers,i])}>{label}</button>)}
        {answered && <div role="status">
          <p className="my-3">{answers[step]===question.answer ? "Spot on!" : "It’s " + question.options[question.answer] + "."} {question.explanation}</p>
          <button autoFocus className="rounded bg-gold px-4 py-2 text-black" onClick={() => setStep(step+1)}>
            {step+1===quiz.length ? "See results" : "Next question"}
          </button>
        </div>}
      </> : <>
        <h2 ref={heading} tabIndex={-1} className="mb-3 text-xl text-gold">You scored {score} out of {quiz.length}</h2>
        <p>Try this at your next meeting. Ask everyone to write down a first estimate before anyone speaks. See what changes when the first voice doesn’t set the anchor.</p>
        {!deliveryEnabled ? <p className="mt-4">Save your score and all 15 explanations below. No email needed.</p> : status==="sent" ? <p role="status" className="mt-4">Your results were accepted for delivery. Check your inbox.</p> :
          <form onSubmit={deliver} className="mt-4 space-y-3">
            <label>Email (optional)<input className="block w-full rounded bg-white p-2 text-black" type="email" name="email" autoComplete="email" maxLength={254} required /></label>
            <label className="block"><input type="checkbox" required name="consent" /> Send my score and tips once via Resend. My address stays out of AI chat.</label>
            <button className="rounded bg-gold px-4 py-2 text-black" disabled={status==="sending"}>{status==="sending"?"Sending…":"Email my results"}</button>
            {status==="error" && <p role="alert">Email couldn’t be confirmed. Your score is still here. Save it below.</p>}
          </form>}
        <a className="block py-3 underline" download="ziggy-results.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(
          "ZiggyZap — "+ score + " / " + quiz.length + "\n\n" + quiz.map((q,i) => (i+1)+". "+q.question+"\n"+q.options[q.answer]+" — "+q.explanation).join("\n\n"))}>Save results and explanations</a>
      </>}
    </div>
    <button className="shrink-0 py-2 text-sm text-gold underline" onClick={onExit}>Back to chat</button>
  </>;
}
