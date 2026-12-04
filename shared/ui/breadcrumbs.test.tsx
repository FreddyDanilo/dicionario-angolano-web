import { render, screen } from "@testing-library/react";
import { Breadcrumbs } from "./breadcrumbs";
import { LanguageProvider } from "@/app/context/language-context";

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn(), refresh: jest.fn() }),
  usePathname: () => "/pt/palavras/mambo",
  useParams: () => ({ lang: "pt" }),
}));

describe("Breadcrumbs", () => {
  it("should render breadcrumbs items and link to home", () => {
    const items = [
      { label: "Palavras", href: "/palavras" },
      { label: "Mambo", href: "/palavras/mambo" },
    ];

    const { container } = render(
      <LanguageProvider initialLanguage="pt">
        <Breadcrumbs items={items} />
      </LanguageProvider>,
    );

    expect(screen.getAllByText("Palavras").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Mambo").length).toBeGreaterThan(0);

    // Check JSON-LD structured data script
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).toBeInTheDocument();

    const jsonLd = JSON.parse(script!.textContent || "{}");
    expect(jsonLd["@type"]).toBe("BreadcrumbList");
    expect(jsonLd.itemListElement.length).toBe(3); // Home + 2 items
  });
});
