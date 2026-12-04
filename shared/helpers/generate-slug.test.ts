import { generateSlug } from "./generate-slug";

describe("generateSlug", () => {
  let mockDate: jest.SpyInstance;

  beforeAll(() => {
    mockDate = jest.spyOn(global, "Date").mockImplementation(() => {
      return { getMinutes: () => 45 } as any;
    });
  });

  afterAll(() => {
    mockDate.mockRestore();
  });

  it("should generate a valid slug from standard text", () => {
    const slug = generateSlug("Hello World");
    expect(slug).toBe("hello-world-45");
  });

  it("should remove accents and special characters", () => {
    const slug = generateSlug("Ação e Reação!");
    expect(slug).toBe("acao-e-reacao-45");
  });

  it("should collapse multiple spaces into one hyphen", () => {
    const slug = generateSlug("Multiple   spaces    here");
    expect(slug).toBe("multiple-spaces-here-45");
  });

  it("should remove trailing and leading hyphens before appending minutes", () => {
    const slug = generateSlug("-hyphens-");
    expect(slug).toBe("hyphens-45");
  });
});
