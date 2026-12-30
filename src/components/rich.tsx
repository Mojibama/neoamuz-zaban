import { config } from "@/config/language-pair";
import { cn } from "@/lib/cn";

/** {word} marks French inside English text, [word] underlines the word a question is about. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\{[^}]*\}|\[[^\]]*\])/).map((part, i) =>
        part.startsWith("{") ? (
          <span key={i} lang={config.target.code} className="font-semibold text-[#6e2b86]">{part.slice(1, -1)}</span>
        ) : part.startsWith("[") ? (
          <span key={i} className="underline decoration-accent decoration-[3px] underline-offset-4">{part.slice(1, -1)}</span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** A table cell: "French~English" shows the translation underneath. */
export function Cell({ text, className }: { text: string; className?: string }) {
  const [main = "", translation] = text.split("~");
  return (
    <span className={cn("block", className)}>
      <Rich text={main} />
      {translation ? <span className="block text-sm font-normal text-muted">{translation}</span> : null}
    </span>
  );
}
