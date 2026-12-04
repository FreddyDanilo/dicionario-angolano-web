import { getDictionary } from "./dictionary";

jest.mock("server-only", () => ({}), { virtual: true });

describe("getDictionary", () => {
  it("should load portuguese dictionary by default or when pt is requested", async () => {
    const ptDict = await getDictionary("pt");
    expect(ptDict).toBeDefined();

    // Default fallback when unknown locale is passed
    const fallbackDict = await getDictionary("es" as any);
    expect(fallbackDict).toEqual(ptDict);
  });

  it("should load english dictionary when en is requested", async () => {
    const enDict = await getDictionary("en");
    expect(enDict).toBeDefined();
    expect(enDict).not.toEqual(await getDictionary("pt"));
  });

  it("should return only the requested namespace if specified", async () => {
    const homeSection = await getDictionary("pt", "home");
    expect(homeSection).toBeDefined();
    const fullDict = (await getDictionary("pt")) as Record<string, any>;
    expect(homeSection).toEqual(fullDict.home);
  });
});
