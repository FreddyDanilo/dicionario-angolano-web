import type { LegalBlock } from "./types";

/**
 * Renders a legal document from its blocks.
 *
 * Shared by the Terms and Privacy pages, and identical in structure to the
 * renderer used inside the mobile app.
 *
 * @param props.blocks - Blocks to render, in order.
 */
export function LegalDocument({ blocks }: { blocks: LegalBlock[] }) {
  return (
    <div className="grid gap-3 text-gray-700">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return (
              <h2
                key={index}
                className="mt-6 text-2xl font-bold text-gray-900 first:mt-0"
              >
                {block.text}
              </h2>
            );
          case "subheading":
            return (
              <h3 key={index} className="text-xl font-semibold text-gray-800">
                {block.text}
              </h3>
            );
          case "paragraph":
            return (
              <p key={index} className="leading-relaxed">
                {block.text}
              </p>
            );
          case "list":
            return (
              <ul key={index} className="grid list-disc gap-1 pl-5">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            );
          case "link":
            return (
              <a
                key={index}
                href={block.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit font-medium text-gray-900 underline underline-offset-2 hover:text-gray-600"
              >
                {block.text}
              </a>
            );
          case "notice":
            return (
              <div
                key={index}
                className="rounded-xl bg-gray-50 p-4 text-sm font-medium text-gray-800"
              >
                {block.text}
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
