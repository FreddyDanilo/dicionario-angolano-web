import { siteOrigin } from "./seo";
import { ROUTES } from "@/shared/constants/urls";

/**
 * Image licence metadata (`ImageObject` → `license`, `acquireLicensePage`,
 * `copyrightNotice`, `creditText`, `creator`).
 *
 * WHY
 * ---
 * Search Console reported the licensing fields as missing on
 * dicionarioangolano.com (WNC-10030322), followed by a recommendation for
 * `creator`. They are recommended for Google Images: without them an image
 * carries no statement of who owns/created it or what may be done with it.
 *
 * WHERE THE VALUES COME FROM
 * --------------------------
 * `license` points at the Terms of Use, whose "Propriedade Intelectual"
 * section is the actual licence: the content is ours and reuse is allowed for
 * educational, non-commercial purposes. Anything commercial therefore has to be
 * requested - that is what `acquireLicensePage` is for, and it points at the
 * contact page rather than at a licence we do not sell.
 *
 * `creditText` matches the signature drawn on the cards themselves
 * ("Dicionário Angolano" / "Angolan Dictionary"), which is what a reuser should
 * reproduce.
 *
 * `creator` identifies the organization responsible for creating the artwork
 * and brand assets ("Dicionário Angolano" / "Angolan Dictionary").
 */
export interface ImageCreator {
  "@type": "Organization";
  name: string;
  url: string;
}

export interface ImageLicenseFields {
  license: string;
  acquireLicensePage: string;
  copyrightNotice: string;
  creditText: string;
  creator: ImageCreator;
}

const BRAND = {
  pt: "Dicionário Angolano",
  en: "Angolan Dictionary",
} as const;

export function imageLicenseFields(lang: string): ImageLicenseFields {
  const locale = lang === "en" ? "en" : "pt";

  return {
    license: `${siteOrigin}/${locale}${ROUTES.terms_of_use}`,
    acquireLicensePage: `${siteOrigin}/${locale}${ROUTES.contact}`,
    copyrightNotice:
      locale === "pt"
        ? `© ${BRAND.pt}. Todos os direitos reservados.`
        : `© ${BRAND.en}. All rights reserved.`,
    creditText: BRAND[locale],
    creator: {
      "@type": "Organization",
      name: BRAND[locale],
      url: siteOrigin,
    },
  };
}

/**
 * The page's locale as carried by its canonical URL
 * (`https://dicionarioangolano.com/en/...`).
 *
 * `SchemaOrg` is called from 28 places and most of them do not have `lang` in
 * scope, but they all pass their canonical `url` - so the locale can be read
 * from there instead of changing every call site. Falls back to the site's
 * primary locale, which is also what `x-default` points at.
 */
export function localeFromUrl(url: string): "pt" | "en" {
  return /\/en(\/|$)/.test(url) ? "en" : "pt";
}
