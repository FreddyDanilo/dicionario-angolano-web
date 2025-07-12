"use client";

import { UserIcon } from "lucide-react";
import Image from "next/image";

interface Member {
  id: string;
  name: string;
  role: string;
  hierarchy: "founder" | "honorary" | "contributor" | "volunteer";
  photo?: string;
  bio: string;
  joinDate: string;
  location?: string;
  specialties?: string[];
  contributionCount: number;
  dedication?: string;
}

interface Props {
  member: Member;
}

const hierarchyColors = {
  founder: "border-blue-200 bg-blue-50",
  honorary: "border-amber-200 bg-amber-50",
  contributor: "border-purple-200 bg-purple-50",
  volunteer: "border-gray-200 bg-gray-50",
};

export function TeamMember({ member }: Props) {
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

  return (
    <div className={`rounded-md border p-4 ${hierarchyColors[hierarchy]}`}>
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
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      </div>

      <p className="mb-3 text-sm text-gray-700">{bio}</p>

      {hierarchy !== "founder" && hierarchy !== "honorary" && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <span className="font-medium">
              {contributionCount}{" "}
              {contributionCount === 1 ? "contribuição" : "contribuições"}
            </span>
          </div>
        </div>
      )}

      {specialties && specialties.length > 0 && (
        <div className="mt-3">
          <p className="mb-2 text-xs font-medium text-gray-700">
            Especialidades:
          </p>
          <div className="flex flex-wrap gap-1">
            {specialties.map((specialty, index) => (
              <span
                key={index}
                className="rounded-md bg-gray-200 px-2 py-1 text-xs text-gray-700"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>
      )}

      {dedication && (
        <div className="mt-4 rounded-md border-l-4 border-amber-400 bg-amber-50 p-3">
          <p className="mb-1 text-xs font-medium text-amber-800">
            Dedicatória Especial
          </p>
          <p className="text-sm leading-relaxed text-amber-700">
            {dedication}{" "}
            <span className="font-medium italic">
              &quot;por Freddy Danilo&quot;
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
