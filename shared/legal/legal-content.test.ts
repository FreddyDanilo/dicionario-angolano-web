import { LEGAL_CONTENT } from "./content";
import type { LegalBlock } from "./types";

/** Counts the section headings of a document. */
function headings(blocks: LegalBlock[]): number {
  return blocks.filter((block) => block.type === "heading").length;
}

describe("legal content", () => {
  it("keeps Portuguese and English in parity", () => {
    const { pt, en } = LEGAL_CONTENT;

    expect(pt.terms.blocks).toHaveLength(en.terms.blocks.length);
    expect(pt.privacy.blocks).toHaveLength(en.privacy.blocks.length);
    expect(headings(pt.terms.blocks)).toBe(headings(en.terms.blocks));
    expect(headings(pt.privacy.blocks)).toBe(headings(en.privacy.blocks));
  });

  it("contains the full section set", () => {
    expect(headings(LEGAL_CONTENT.pt.terms.blocks)).toBeGreaterThanOrEqual(20);
    expect(headings(LEGAL_CONTENT.pt.privacy.blocks)).toBeGreaterThanOrEqual(17);
  });

  it("has no empty text block", () => {
    for (const locale of ["pt", "en"] as const) {
      for (const document of [
        LEGAL_CONTENT[locale].terms,
        LEGAL_CONTENT[locale].privacy,
      ]) {
        for (const block of document.blocks) {
          if (block.type === "list") {
            expect(block.items.length).toBeGreaterThan(0);
          } else {
            expect(block.text.length).toBeGreaterThan(0);
          }
        }
      }
    }
  });
});
