import { OPERATOR_INFO } from "./company-info";
import type { LegalBlock, LegalLocale } from "./types";

/**
 * Renders the legal operator identification card below the legal document.
 * Private fiscal/address fields are injected via `NEXT_PUBLIC_OPERATOR_*` at
 * deploy time and omitted when empty.
 */
function OperatorLegalCard({ locale }: { locale: LegalLocale }) {
  const isPt = locale === "pt";
  const labels = isPt
    ? {
        title: "Identificação do Operador",
        fallbackName: "Dicionário Angolano",
        cui: "CUI",
        regCom: "Reg. Com.",
        address: "Morada",
        email: "E-mail",
        anpc: "ANPC — Resolução Alternativa de Litígios (SAL)",
      }
    : {
        title: "Operator Identification",
        fallbackName: "Dicionário Angolano",
        cui: "Tax ID (CUI)",
        regCom: "Trade Reg.",
        address: "Address",
        email: "Email",
        anpc: "ANPC — Alternative Dispute Resolution (SAL)",
      };

  return (
    <section className="mt-6 grid gap-1 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700">
      <h3 className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-500">
        {labels.title}
      </h3>
      <p className="font-semibold text-gray-900">
        {OPERATOR_INFO.legalName || labels.fallbackName}
      </p>
      {OPERATOR_INFO.cui ? (
        <p>
          {labels.cui}: {OPERATOR_INFO.cui}
        </p>
      ) : null}
      {OPERATOR_INFO.regCom ? (
        <p>
          {labels.regCom}: {OPERATOR_INFO.regCom}
        </p>
      ) : null}
      {OPERATOR_INFO.address ? (
        <p>
          {labels.address}: {OPERATOR_INFO.address}
        </p>
      ) : null}
      <p>
        {labels.email}: {OPERATOR_INFO.supportEmail}
      </p>
      <hr className="my-2 border-gray-200" />
      <a
        href={OPERATOR_INFO.anpcSalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-fit font-medium text-gray-900 underline underline-offset-2 hover:text-gray-600"
      >
        {labels.anpc}
      </a>
    </section>
  );
}

/**
 * Renders a legal document from its blocks.
 *
 * Shared by the Terms and Privacy pages, and identical in structure to the
 * renderer used inside the mobile app.
 *
 * @param props.blocks - Blocks to render, in order.
 * @param props.locale - Active language for the operator card labels.
 */
export function LegalDocument({
  blocks,
  locale = "pt",
  showOperatorCard = true,
}: {
  blocks: LegalBlock[];
  locale?: LegalLocale;
  showOperatorCard?: boolean;
}) {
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
      {showOperatorCard ? <OperatorLegalCard locale={locale} /> : null}
    </div>
  );
}
