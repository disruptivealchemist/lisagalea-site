"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ZiggyQuiz } from "./ZiggyQuiz";

type Message = {role:"user"|"assistant";content:string};
const greeting = "Hi, I’m ZiggyZap, Lisa’s AI guide. What’s a decision your team is wrestling with?";
const suggestions = ["Where could my team try AI?", "Find me an article about risk"];

function RichText({text,onNavigate}:{text:string;onNavigate:()=>void}) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part,i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2,-2)}</strong>;
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const [,label,url] = match;
    if (/^\/(?!\/)[a-z0-9/#_-]*$/i.test(url)) return <Link key={i} onClick={onNavigate} className="zz-link" href={url}>{label}</Link>;
    if (/^https:\/\/(www\.)?(lisagalea\.com|media\.lisagalea\.com|aimegos\.com|sanctuaryinthepocket\.com\.au)(\/|$)/i.test(url))
      return <a key={i} className="zz-link" href={url}>{label}</a>;
    return label;
  });
}

export function ZiggyZap({deliveryEnabled}: {deliveryEnabled:boolean}) {
  const [open,setOpen] = useState(false);
  const [playing,setPlaying] = useState(false);
  const [input,setInput] = useState("");
  const [messages,setMessages] = useState<Message[]>([]);
  const [loading,setLoading] = useState(false);
  const [status,setStatus] = useState("");
  const [listening,setListening] = useState(false);
  const opener = useRef<HTMLElement|null>(null);
  const field = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController|null>(null);
  const mic = useRef<SpeechRecognition|null>(null);

  const close = useCallback(() => {
    request.current?.abort();
    mic.current?.abort();
    setStatus("");
    setOpen(false);
    opener.current?.focus({preventScroll:true});
  },[]);
  useEffect(() => {
    function show(event:Event) {
      opener.current = (event as CustomEvent).detail ?? document.activeElement;
      setOpen(true);
      field.current?.focus();
    }
    window.addEventListener("ziggy:modal",show);
    return () => {
      window.removeEventListener("ziggy:modal",show);
      request.current?.abort();
      mic.current?.abort();
    };
  },[]);
  useEffect(() => {
    if (!open) return;
    field.current?.focus({preventScroll:true});
    function escape(e:KeyboardEvent) { if (e.key==="Escape") close(); }
    document.addEventListener("keydown",escape);
    return () => document.removeEventListener("keydown",escape);
  },[open,playing,close]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  },[messages,open]);

  function dictate() {
    if (listening) {mic.current?.stop();return;}
    const Speech = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!Speech) return;
    const voice = new Speech();
    mic.current = voice;
    voice.lang="en-AU";
    voice.onstart=()=>{setListening(true);setStatus("Listening…");};
    voice.onend=()=>setListening(false);
    voice.onerror=()=>setStatus("Voice unavailable. You can type your question.");
    voice.onresult=e=>{
      setInput(e.results[0][0].transcript.slice(0,1500));
      setStatus("Check the text before sending.");
    };
    try {voice.start();} catch {setStatus("Please type your question instead.");}
  }

  async function ask(raw:string) {
    const text=raw.trim();
    if (!text || request.current) return;
    if (text.includes("@")) {setStatus("Please leave email addresses out of chat. Use Contact Lisa for enquiries.");return;}
    if (/^(take (the )?|start )?quiz[!.?]?$/i.test(text)) {setInput("");setPlaying(true);return;}
    mic.current?.abort();
    const controller = new AbortController();
    request.current=controller;
    const history:Message[]=[...messages,{role:"user",content:text}];
    setMessages(history);
    setInput("");setStatus("");setLoading(true);
    field.current?.focus();
    try {
      const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({messages:history.slice(-19)}),signal:controller.signal});
      if (!res.ok || !res.body) throw new Error();
      const reader=res.body.pipeThrough(new TextDecoderStream()).getReader();
      let reply="";
      while (true) {
        const {done,value}=await reader.read();
        if(done) break;
        reply+=value;
        setMessages([...history,{role:"assistant",content:reply}]);
      }
      if(!reply.trim()) throw new Error();
    } catch {
      setMessages([...history,{role:"assistant",content:controller.signal.aborted ? "Reply stopped." :
        "I couldn’t finish that reply. Try again in a minute, [browse Lisa’s articles](/blog) or [contact Lisa](/contact)."}]);
    } finally {
      setLoading(false);request.current=null;
    }
  }
  return <>
    <aside className="zz-launcher" aria-label="ZiggyZap">
      <button className={open?"zz-avatar-btn zz-avatar-btn--open":"zz-avatar-btn"}
        aria-label={open?"Close ZiggyZap":"Chat with ZiggyZap"} aria-expanded={open}
        aria-controls={open?"zz-panel":undefined} aria-haspopup="dialog"
        onClick={e=>{if(open)close();else{opener.current=e.currentTarget;setOpen(true);}}}>
        <span className="zz-monogram" aria-hidden="true">{open?"×":"ZZ"}</span>
        {!open && <span className="zz-pulse-ring" aria-hidden="true" />}
      </button>
    </aside>
    {open && <div role="dialog" aria-label="ZiggyZap AI guide" id="zz-panel" className="zz-panel">
      <div className="zz-header">
        <div><p className="zz-name">ZiggyZap</p><p className="zz-subtitle">Lisa’s AI guide</p></div>
        <button className="h-9 w-9 text-2xl text-white" aria-label="Close chat" onClick={close}>×</button>
      </div>
      {playing ? <ZiggyQuiz deliveryEnabled={deliveryEnabled} onExit={()=>setPlaying(false)} /> : <>
        <div className="zz-messages" ref={log} role="log" aria-label="Conversation" aria-live="polite" aria-busy={loading} tabIndex={0}>
          <div className="zz-msg zz-msg--assistant"><div className="zz-msg-bubble">{greeting}</div></div>
          {!messages.length && suggestions.map(s=><button key={s} className="shrink-0 rounded border border-white/50 px-3 py-2 text-left text-sm text-white hover:border-gold" onClick={()=>ask(s)}>{s}</button>)}
          {messages.map((m,i)=><div className={"zz-msg zz-msg--"+m.role} key={i}>
            <div className="zz-msg-bubble whitespace-pre-wrap">{m.role==="assistant"?<RichText text={m.content} onNavigate={close}/>:m.content}</div>
          </div>)}
        </div>
        <div className="flex shrink-0 justify-between px-4 text-sm text-gold">
          {loading ? <button className="py-2 underline" onClick={()=>request.current?.abort()}>Stop reply</button> :
          <button className="py-2 underline" onClick={()=>{mic.current?.abort();setStatus("");setPlaying(true);}}>Take the quiz</button>}
          <Link href="/contact" onClick={close} className="py-2 underline">Contact Lisa</Link>
        </div>
        <p role="status" className={status?"px-4 py-1 text-sm text-white":"zz-live-region"}>{status || (loading?"Ziggy is replying":"")}</p>
        <form className="zz-input-row" onSubmit={e=>{e.preventDefault();ask(input);}}>
          <input className="zz-input min-w-0" ref={field} aria-label="Your message" placeholder="Ask ZiggyZap…" value={input}
            onChange={e=>setInput(e.target.value)} maxLength={1500} autoComplete="off" />
          {(window.SpeechRecognition || window.webkitSpeechRecognition) &&
            <button className="zz-voice" type="button" aria-label={listening?"Stop listening":"Dictate message"} aria-pressed={listening} onClick={dictate}>🎤</button>}
          <button className="zz-send" aria-label="Send message" disabled={loading || !input.trim() || listening}>→</button>
        </form>
      </>}
      <p className="shrink-0 px-3 pb-2 text-xs leading-normal text-white">AI can make mistakes. Leave out private details. <Link className="underline" onClick={close} href="/privacy">Privacy</Link></p>
    </div>}
  </>;
}
