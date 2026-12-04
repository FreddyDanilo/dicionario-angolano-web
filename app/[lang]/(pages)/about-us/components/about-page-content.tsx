"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { SchemaOrg } from "@/shared/ui/schema-org";
import { TeamGrid } from "./team-grid";
import { Link } from "@/shared/ui/link";
import { getTeamData } from "@/domains/admin/data-access/metrics.queries";

interface Props {
  teamData: ReturnType<typeof getTeamData>;
}

export function AboutPageContent({ teamData }: Props) {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("about.title") }]} />

      <div className="grid gap-2">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">{t("about.title")}</h1>

        <p>{t("about.intro_1")}</p>

        <p>{t("about.intro_2")}</p>
      </div>

      <div className="grid gap-2">
        <h2 className="text-2xl font-bold text-gray-700">
          {t("about.team.title")}
        </h2>
        <p>{t("about.team.description")}</p>
      </div>

      <TeamGrid teamData={teamData} />

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">{t("about.join.title")}</h2>
        <p>{t("about.join.description_1")}</p>
        <p>
          {t("about.join.contact_text")}{" "}
          <Link href="/contact" className="text-[#821A21] hover:underline">
            {t("about.join.contact_link")}
          </Link>{" "}
          {t("about.join.contact_suffix")}
        </p>
      </div>

      <SchemaOrg
        type="website"
        title="Sobre - Dicionário angolano"
        description="Conheça a missão, equipe e história do Dicionário angolano"
        url="https://dicionarioangolano.com/about-us"
      />
    </div>
  );
}
