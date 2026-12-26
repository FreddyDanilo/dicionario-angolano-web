/**
 * Legal operator identification injected at build/deploy time via public
 * environment variables so no private fiscal or address details are committed
 * to the open-source repository.
 */
export interface OperatorLegalInfo {
  legalName: string;
  cui: string;
  regCom: string;
  address: string;
  supportEmail: string;
  anpcSalUrl: string;
}

export const OPERATOR_INFO: OperatorLegalInfo = {
  legalName: process.env.NEXT_PUBLIC_OPERATOR_LEGAL_NAME?.trim() ?? "",
  cui: process.env.NEXT_PUBLIC_OPERATOR_CUI?.trim() ?? "",
  regCom: process.env.NEXT_PUBLIC_OPERATOR_REG_COM?.trim() ?? "",
  address: process.env.NEXT_PUBLIC_OPERATOR_ADDRESS?.trim() ?? "",
  supportEmail:
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
    "support@dicionarioangolano.com",
  anpcSalUrl:
    process.env.NEXT_PUBLIC_ANPC_SAL_URL?.trim() ||
    "https://anpc.ro/ce-este-sal/",
};
