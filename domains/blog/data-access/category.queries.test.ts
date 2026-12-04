import { getBlogCategories } from "./category.queries";
import { getPublicCategories } from "./category.repository";

jest.mock("./category.repository", () => ({ getPublicCategories: jest.fn() }));

describe("getBlogCategories", () => {
  afterEach(() => jest.clearAllMocks());

  it("maps the repository records to the public shape", async () => {
    (getPublicCategories as jest.Mock).mockResolvedValue([
      { id: 1, name: "Cultura", slug: "cultura", postCount: 3, deletedAt: null },
    ]);

    const { categories } = await getBlogCategories();

    expect(categories).toEqual([{ name: "Cultura", slug: "cultura" }]);
  });

  it("returns an empty list when the repository fails", async () => {
    (getPublicCategories as jest.Mock).mockRejectedValue(new Error("offline"));

    const { categories } = await getBlogCategories();

    expect(categories).toEqual([]);
  });
});
