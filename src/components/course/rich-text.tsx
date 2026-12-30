/** The authored text uses **bold** and `French` marks. Nothing else is interpreted. */
export function RichText({ text, lang }: { text: string; lang: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/).map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("`")) return <span key={i} lang={lang} dir="auto" className="font-semibold text-target-strong">{part.slice(1, -1)}</span>;
        if (part.startsWith("*") && part.endsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
        return part;
      })}
    </>
  );
}
