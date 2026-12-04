"use client";

import { useLanguage } from "@/app/context/language-context";
import { getTeamData } from "@/domains/admin/data-access/metrics.queries";
import { TeamMember } from "./team-member";

interface Props {
  teamData: ReturnType<typeof getTeamData>;
}

export function TeamGrid({ teamData }: Props) {
  const { t } = useLanguage();
  const { membersByHierarchy, hierarchyOrder } = teamData;

  const hierarchyLabels = {
    founder: t("about.team.hierarchy.founder"),
    honorary: t("about.team.hierarchy.honorary"),
    contributor: t("about.team.hierarchy.contributor"),
    volunteer: t("about.team.hierarchy.volunteer"),
  };

  return (
    <div className="grid gap-8">
      {hierarchyOrder.map((hierarchy) => {
        const members = membersByHierarchy[hierarchy];
        if (members.length === 0) return null;

        return (
          <section key={hierarchy} className="grid gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-700">
                {hierarchyLabels[hierarchy as keyof typeof hierarchyLabels]}
              </h2>
              <span className="text-sm text-gray-500">
                {members.length}{" "}
                {members.length === 1
                  ? t("about.team.member_count_one")
                  : t("about.team.member_count_other")}
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <TeamMember key={member.id} member={member} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
