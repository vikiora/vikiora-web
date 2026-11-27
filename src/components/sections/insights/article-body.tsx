import type { ArticleBlock } from "@/types/content";

/** Renders structured article blocks as semantic HTML — no raw HTML injection. */
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="prose-vk">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return <p key={i}>{block.text}</p>;
          case "heading":
            return (
              <h2 key={i} id={block.id}>
                {block.text}
              </h2>
            );
          case "list":
            return block.ordered ? (
              <ol key={i}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            ) : (
              <ul key={i}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-2 border-indigo-soft py-1 pl-6 text-[1.2rem] leading-relaxed font-medium tracking-tight text-fg"
              >
                {block.text}
              </blockquote>
            );
          case "callout":
            return (
              <aside key={i} className="rounded-2xl border border-indigo/30 bg-indigo/[0.07] p-6">
                <p className="label-mono text-indigo-soft">{block.title}</p>
                <p className="mt-3 text-fg">{block.text}</p>
              </aside>
            );
        }
      })}
    </div>
  );
}
