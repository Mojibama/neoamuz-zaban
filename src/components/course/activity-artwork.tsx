import type { Activity } from "@/core/course/progress";

type ArtworkActivity = Extract<Activity, "learn" | "vocabulary" | "conversation" | "practice" | "review">;

export function ActivityArtwork({ activity, className = "" }: { activity: ArtworkActivity; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 160"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id="artwork-warm" x1="25" y1="15" x2="205" y2="145" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F8DFA5" />
          <stop offset="1" stopColor="#F2B6A2" />
        </linearGradient>
        <linearGradient id="artwork-blue" x1="42" y1="20" x2="210" y2="145" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A8D9F0" />
          <stop offset="1" stopColor="#B9B7F2" />
        </linearGradient>
        <linearGradient id="artwork-green" x1="30" y1="10" x2="205" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#BCE6CE" />
          <stop offset="1" stopColor="#9ACBD4" />
        </linearGradient>
      </defs>
      <circle cx="158" cy="82" r="67" fill={activity === "vocabulary" ? "#F6D99A" : activity === "conversation" ? "#B9DDF0" : activity === "review" ? "#BCE6CE" : "#D7C8F4"} opacity=".8" />
      <circle cx="194" cy="35" r="9" fill="#F4B86A" />
      <circle cx="70" cy="125" r="6" fill="#8CC9C1" />
      {activity === "learn" ? (
        <g>
          <path d="M47 48c22-9 45-6 69 8v69c-24-14-47-17-69-8V48Z" fill="url(#artwork-warm)" stroke="#936E4B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M116 56c23-14 46-17 69-8v69c-23-9-46-6-69 8V56Z" fill="#FFF8E9" stroke="#936E4B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M116 56v69M61 65c15-4 29-2 42 5M61 80c15-4 29-2 42 5M130 67c15-7 29-9 43-7M130 83c15-7 29-9 43-7" stroke="#C58D62" strokeWidth="3" strokeLinecap="round" />
          <path d="m88 29 4 9 9 4-9 4-4 9-4-9-9-4 9-4 4-9Z" fill="#F1AE48" />
        </g>
      ) : null}
      {activity === "vocabulary" ? (
        <g>
          <rect x="61" y="37" width="100" height="82" rx="12" transform="rotate(-8 61 37)" fill="url(#artwork-blue)" stroke="#547F9C" strokeWidth="3" />
          <rect x="89" y="43" width="100" height="82" rx="12" transform="rotate(7 89 43)" fill="#FFF8E9" stroke="#547F9C" strokeWidth="3" />
          <path d="m111 69 13 13 25-27" stroke="#4F9B83" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M109 96h52" stroke="#9AA9B1" strokeWidth="4" strokeLinecap="round" />
          <path d="M77 62h26M74 78h25" stroke="#547F9C" strokeWidth="4" strokeLinecap="round" />
        </g>
      ) : null}
      {activity === "conversation" ? (
        <g>
          <path d="M48 47c0-10 8-18 18-18h82c10 0 18 8 18 18v38c0 10-8 18-18 18h-37l-23 18v-18H66c-10 0-18-8-18-18V47Z" fill="url(#artwork-blue)" stroke="#527F9A" strokeWidth="3" strokeLinejoin="round" />
          <path d="M105 88c0-9 7-16 16-16h52c9 0 16 7 16 16v22c0 9-7 16-16 16h-11v13l-18-13h-23c-9 0-16-7-16-16V88Z" fill="#FFF8E9" stroke="#527F9A" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="83" cy="66" r="5" fill="#527F9A" /><circle cx="104" cy="66" r="5" fill="#527F9A" /><circle cx="125" cy="66" r="5" fill="#527F9A" />
          <path d="M128 94h38M128 105h25" stroke="#D59A61" strokeWidth="4" strokeLinecap="round" />
        </g>
      ) : null}
      {activity === "practice" ? (
        <g>
          <rect x="62" y="29" width="112" height="112" rx="10" fill="url(#artwork-green)" stroke="#568C7A" strokeWidth="3" />
          <path d="M83 58h67M83 77h48M83 96h59" stroke="#6B9E91" strokeWidth="4" strokeLinecap="round" />
          <path d="m139 111 34-48 13 9-34 48-18 8 5-17Z" fill="#F1B45F" stroke="#9B7048" strokeWidth="3" strokeLinejoin="round" />
          <path d="m173 63 7-10c2-3 6-4 9-1l6 4c3 2 4 6 1 9l-7 10-16-12Z" fill="#F4D6B0" stroke="#9B7048" strokeWidth="3" />
        </g>
      ) : null}
      {activity === "review" ? (
        <g>
          <rect x="66" y="34" width="112" height="108" rx="12" fill="#FFF8E9" stroke="#568C7A" strokeWidth="3" />
          <rect x="99" y="25" width="46" height="20" rx="7" fill="url(#artwork-green)" stroke="#568C7A" strokeWidth="3" />
          <path d="m83 67 6 6 11-13M83 96l6 6 11-13" stroke="#4F9B83" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M111 69h48M111 98h48M83 122h76" stroke="#A7B4B0" strokeWidth="4" strokeLinecap="round" />
          <path d="m161 36 4 8 9 2-9 3-4 8-3-8-9-3 9-2 3-8Z" fill="#E8B15D" />
        </g>
      ) : null}
    </svg>
  );
}
