"use client";

import { useEffect, useId, useRef, useState } from "react";

export default function SchoolProducts({ hi, gate, onOpen }: {
  hi: boolean;
  gate: boolean;
  onOpen?: () => void;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const teacher = {
    name: "TeacherSathi", url: "https://teacher-sathi.online/",
    area: hi ? "कक्षा" : "Classroom",
    copy: hi ? "NCERT के अध्यायों से पाठ तैयार करें और क्विज़ चलाएँ।" : "Prepare lessons and run quizzes by NCERT chapter.",
    color: "#14532d", tint: "#eaf5ec",
    icon: "M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20"
  };
  const entry = {
    name: "GateSathi", url: "https://gate-sathi.netlify.app/",
    area: hi ? "स्कूल का गेट" : "School gate",
    copy: hi ? "आगंतुकों की एंट्री दर्ज करें और शिक्षक से अनुमति लें।" : "Log visitors and request teacher approval at the gate.",
    color: "#15488b", tint: "#edf4ff",
    icon: "M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6Z M8 12L11 15L16 9"
  };
  const label = hi ? "उत्पाद" : "Products";
  return (
    <div ref={root} onBlur={e => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
    }}>
      <button ref={button} type="button" aria-expanded={open} aria-controls={id}
        aria-label={label} title={label}
        className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold hover:bg-black/10 focus-visible:outline-offset-2"
        onClick={() => { if (!open) onOpen?.(); setOpen(!open); }}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6">
          {[1, 10].map(x => [1, 10].map(y => <rect key={x*20+y} x={x} y={y} width="6.5" height="6.5" rx="1.5"/>))}
        </svg>
        <span className="hidden xl:inline">{label}</span>
        <svg aria-hidden="true" className={open ? "rotate-180" : ""} width="10" height="6" viewBox="0 0 10 6">
          <path d="M1 1L5 5L9 1" fill="none" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      </button>
      <nav id={id} aria-label={label} hidden={!open}
        className="absolute inset-x-0 top-full z-50 mx-auto mt-2 max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-2xl"
        style={{ width: "min(42rem, 94vw)", maxHeight: "calc(100dvh - 110px)" }}>
        {open && <div className="grid gap-2 sm:grid-cols-2" ref={node => {
          if (node && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            node.animate?.([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 170, easing: "ease-out" });
        }}>
          {(gate ? [entry, teacher] : [teacher, entry]).map((item, i) =>
            <a key={item.name} href={i ? item.url : gate ? "#act-how-it-works" : "#how-it-works"}
              onClick={() => setOpen(false)}
              style={{ backgroundColor: i ? "white" : item.tint, color: item.color }}
              className="group flex flex-col items-start rounded-xl p-4 hover:ring-1 hover:ring-current focus-visible:ring-2 focus-visible:ring-current">
              <span className="flex items-center gap-2 text-xs font-semibold">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d={item.icon}/></svg>
                {item.area}
              </span>
              <strong className="mt-3 text-xl tracking-tight">{item.name}</strong>
              <span className="mb-4 mt-1 text-sm leading-5 text-slate-600">{item.copy}</span>
              <span className="mt-auto text-sm font-semibold group-hover:underline">
                {i ? (hi ? item.name + " खोलें" : "Explore " + item.name) : (hi ? "कैसे काम करता है" : "How it works")}
                <span aria-hidden="true"> {i ? "→" : "↓"}</span>
              </span>
            </a>)}
        </div>}
      </nav>
    </div>
  );
}
