"use client";

import { useLanguage } from "@/app/context/language-context";
import { Member } from "@/domains/admin/data-access/metrics.queries";
import { UserIcon } from "lucide-react";
import Image from "next/image";

interface Props {
  member: Member;
}

const hierarchyColors = {
  founder: "border-[#821A21]/20 bg-blue-50",
  honorary: "border-amber-200 bg-amber-50",
  contributor: "border-purple-200 bg-purple-50",
  volunteer: "border-gray-200 bg-gray-50",
};

export function TeamMember({ member }: Props) {
  const { t } = useLanguage();
  const {
    name,
    role,
    hierarchy,
    photo,
    bio,
    specialties,
    contributionCount,
    dedication,
  } = member;

  const translatedRole = role.startsWith("about.team.roles.") ? t(role) : role;

  return (
    <div className={`rounded-2xl p-6 ${hierarchyColors[hierarchy]}`}>
      <div className="mb-3 flex items-center gap-3">
        {photo ? (
          <Image
            src={photo}
            alt={name}
            width={48}
            height={48}
            sizes="100vw"
            className="rounded-full border border-gray-300"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-200">
            <UserIcon size={20} className="text-gray-600" />
          </div>
        )}

        <div>
          <h3 className="font-semibold text-gray-800">{name}</h3>
          <p className="text-sm text-gray-600">{translatedRole}</p>
        </div>
      </div>

      <p className="mb-3 text-sm text-gray-700">{bio}</p>

      {hierarchy !== "founder" && hierarchy !== "honorary" && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <span className="font-medium">
              {contributionCount}{" "}
              {contributionCount === 1
                ? t("about.team.contributions_one")
                : t("about.team.contributions_other")}
            </span>
          </div>
        </div>
      )}

      {specialties && specialties.length > 0 && (
        <div className="mt-3">
          <p className="mb-2 text-xs font-medium text-gray-700">
            {t("about.team.specialties")}
          </p>
          <div className="flex flex-wrap gap-1">
            {specialties.map((specialty, index) => (
              <span
                key={index}
                className="rounded-2xl bg-gray-200 px-2 py-1 text-xs text-gray-700"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>
      )}

      {dedication && (
        <div className="mt-4 rounded-xl border-l-4 border-amber-400 bg-amber-50 p-3">
          <p className="mb-1 text-xs font-medium text-amber-800">
            {t("about.team.dedication_title")}
          </p>
          <p className="text-sm leading-relaxed text-amber-700">
            {dedication}{" "}
            <span className="font-medium italic">
              &quot;{t("about.team.dedication_by")}{" "}
              Freddy Danilo&quot;
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
