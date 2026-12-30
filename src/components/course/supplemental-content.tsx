import { Card } from "@/components/ui/card";
import { MarkdownContent } from "@/components/course/markdown-content";
import type { SupplementalBlock } from "@/core/course/types";

export function SupplementalBlocks({ title, blocks, lang = "en" }: { title: string; blocks?: SupplementalBlock[]; lang?: string }) {
  if (!blocks?.length) return null;
  return <section className="grid gap-3" aria-label={title}>
    <h2 className="text-lg font-semibold">{title}</h2>
    {blocks.map((block, index) => <Card key={`${block.title}-${index}`}>
      <h3 className="font-semibold">{block.title}</h3>
      <div className="mt-2"><MarkdownContent text={block.body} lang={lang} /></div>
    </Card>)}
  </section>;
}
