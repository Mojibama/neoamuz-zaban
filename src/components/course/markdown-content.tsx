import { RichText } from "@/components/course/rich-text";

function cells(line: string) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

/** A deliberately small, safe Markdown renderer for authored lesson material. */
export function MarkdownContent({ text, lang = "en" }: { text: string; lang?: string }) {
  const lines = text.replace(/\r/g, "").split("\n");
  const blocks: Array<{ type: string; lines: string[] }> = [];
  let current: { type: string; lines: string[] } | null = null;
  const flush = () => { if (current?.lines.length) blocks.push(current); current = null; };
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || /^---+$/.test(trimmed)) { flush(); continue; }
    const type = /^#{1,3}\s+/.test(trimmed) ? "heading" : /^\|/.test(trimmed) ? "table" : /^\s*[-*+]\s+/.test(line) ? "list" : /^\s*\d+[.)]\s+/.test(line) ? "ordered" : "paragraph";
    if (!current || current.type !== type) { flush(); current = { type, lines: [] }; }
    current.lines.push(line);
  }
  flush();
  return (
    <div className="space-y-3 text-sm leading-6">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          const heading = block.lines[0] ?? "";
          const depth = heading.match(/^#+/)?.[0].length ?? 2;
          const text = heading.replace(/^#{1,3}\s+/, "");
          return depth === 1
            ? <h2 key={index} className="text-xl font-semibold"><RichText text={text} lang={lang} /></h2>
            : <h3 key={index} className="text-lg font-semibold"><RichText text={text} lang={lang} /></h3>;
        }
        if (block.type === "table") {
          const rows = block.lines.map(cells).filter((row) => !row.every((cell) => /^:?-{3,}:?$/.test(cell)));
          const [head, ...body] = rows;
          return <div key={index} className="overflow-x-auto rounded-lg border border-line"><table className="w-full text-start text-sm"><thead><tr>{head?.map((cell, i) => <th key={i} className="bg-paper-deep px-3 py-2 text-start font-semibold"><RichText text={cell} lang={lang} /></th>)}</tr></thead><tbody>{body.map((row, i) => <tr key={i} className="border-t border-line">{row.map((cell, j) => <td key={j} className="px-3 py-2 align-top"><RichText text={cell} lang={lang} /></td>)}</tr>)}</tbody></table></div>;
        }
        if (block.type === "list" || block.type === "ordered") {
          const Tag = block.type === "ordered" ? "ol" : "ul";
          return <Tag key={index} className={block.type === "ordered" ? "list-decimal space-y-1 ps-5" : "list-disc space-y-1 ps-5"}>{block.lines.map((line, i) => <li key={i}><RichText text={line.replace(/^\s*(?:[-*+]\s+|\d+[.)]\s+)/, "")} lang={lang} /></li>)}</Tag>;
        }
        return <p key={index}><RichText text={block.lines.join(" ")} lang={lang} /></p>;
      })}
    </div>
  );
}
