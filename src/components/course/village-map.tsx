import type { ReactNode } from "react";

/** A quiet, top-down village map that lays out the existing lesson activities. */
export function VillageMap({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate mt-5 overflow-hidden rounded-[1.75rem] border border-[#e7dfc5] bg-[#f7f3df] px-3 py-5 shadow-inner sm:px-6 sm:py-7">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg viewBox="0 0 1000 700" preserveAspectRatio="none" className="h-full w-full">
          <path d="M0 145 C170 85 270 210 430 185 S700 70 1000 150 M0 535 C180 470 270 600 450 530 S760 460 1000 550" fill="none" stroke="#e7edc4" strokeWidth="120" strokeLinecap="round" opacity=".58" />
          <path d="M145 145 C285 145 330 300 500 350 S700 555 855 555 M855 145 C700 145 670 300 500 350 S300 555 145 555" fill="none" stroke="#e5d9ad" strokeWidth="62" strokeLinecap="round" />
          <path d="M145 145 C285 145 330 300 500 350 S700 555 855 555 M855 145 C700 145 670 300 500 350 S300 555 145 555" fill="none" stroke="#fff9e9" strokeWidth="54" strokeLinecap="round" />
          <path d="M145 145 C285 145 330 300 500 350 S700 555 855 555 M855 145 C700 145 670 300 500 350 S300 555 145 555" fill="none" stroke="#e8dfc4" strokeWidth="2" strokeDasharray="7 13" strokeLinecap="round" opacity=".8" />
          <g fill="#a8c77d" opacity=".65">
            <circle cx="65" cy="330" r="13"/><circle cx="930" cy="350" r="17"/><circle cx="500" cy="75" r="12"/><circle cx="500" cy="640" r="15"/>
          </g>
          <g fill="#fffdf3" opacity=".9">
            <circle cx="80" cy="355" r="5"/><circle cx="945" cy="380" r="5"/><circle cx="520" cy="60" r="4"/><circle cx="480" cy="660" r="5"/>
          </g>
        </svg>
      </div>
      <ul className="relative z-10 grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-10">
        {children}
      </ul>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-2 start-3 rounded-full bg-white/45 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#9a966e] sm:bottom-3 sm:start-5">
        YOUR LEARNING VILLAGE
      </div>
    </div>
  );
}

export function villagePosition(activity: string) {
  switch (activity) {
    case "vocabulary": return "col-start-1 row-start-1";
    case "conversation": return "col-start-2 row-start-1 sm:col-start-3";
    case "learn": return "col-span-2 col-start-1 row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-2";
    case "practice": return "col-start-1 row-start-3";
    case "review": return "col-start-2 row-start-3 sm:col-start-3";
    default: return "col-span-2 sm:col-span-1";
  }
}
