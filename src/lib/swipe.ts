import { useNavigate } from "@tanstack/react-router";
import { useRef, type TouchEvent } from "react";
import { course, partsOf } from "@/data/course";

export const PARTS = ["reading", "grammar", "conversation", "quiz"] as const;
export type Part = (typeof PARTS)[number];
export const TABS = ["/", "/path", "/practice"] as const;

/** Swipe left for the next page, right for the previous one. */
export function useSwipe(path: string) {
  const navigate = useNavigate();
  const start = useRef<{ x: number; y: number; time: number } | null>(null);

  function move(step: number) {
    const [, section, lessonId, part] = path.split("/");
    if (section === "lessons" && lessonId && part) {
      const lesson = course.find((l) => l.id === lessonId);
      const parts = lesson ? partsOf(lesson) : PARTS;
      const next = parts[parts.indexOf(part as Part) + step];
      if (next) void navigate({ to: "/lessons/$lessonId/$part", params: { lessonId, part: next }, replace: true });
      return;
    }
    const at = TABS.indexOf(path as (typeof TABS)[number]);
    const next = TABS[at + step];
    if (at >= 0 && next) void navigate({ to: next });
  }

  return {
    onTouchStart(e: TouchEvent) {
      const touch = e.touches[0];
      const typing = (e.target as HTMLElement).closest("input, textarea");
      start.current = touch && e.touches.length === 1 && !typing ? { x: touch.clientX, y: touch.clientY, time: Date.now() } : null;
    },
    onTouchEnd(e: TouchEvent) {
      const from = start.current;
      const to = e.changedTouches[0];
      start.current = null;
      if (!from || !to) return;
      const dx = to.clientX - from.x;
      const dy = to.clientY - from.y;
      // A quick, mostly horizontal movement; scrolling and text selection are left alone.
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.8 && Date.now() - from.time < 600) move(dx < 0 ? 1 : -1);
    },
  };
}
