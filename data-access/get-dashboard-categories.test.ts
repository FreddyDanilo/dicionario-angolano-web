import { getDasboardCategories } from "./get-dashboard-categories";
import { prisma } from "@/prisma/db";

jest.mock("@/prisma/db", () => ({
  prisma: {
    category: {
      findMany: jest.fn(),
    },
  },
}));

describe("getDasboardCategories", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return all categories", async () => {
    const mockCategories = [
      { id: 1, name: "C1" },
      { id: 2, name: "C2" },
    ];
    (prisma.category.findMany as jest.Mock).mockResolvedValue(mockCategories);

    const result = await getDasboardCategories();

    expect(prisma.category.findMany).toHaveBeenCalled();
    expect(result.categories).toEqual(mockCategories);
  });

  it("should handle error", async () => {
    (prisma.category.findMany as jest.Mock).mockRejectedValue(new Error("Err"));
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    const result = await getDasboardCategories();

    expect(result.categories).toEqual([]);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
