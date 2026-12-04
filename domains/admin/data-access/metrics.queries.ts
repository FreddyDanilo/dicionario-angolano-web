import { unstable_cache } from "next/cache";
import wordsData from "@/assets/database/words.json";
import { cache } from "react";
import { fetchActiveUsers30d } from "@/lib/ga4";

/**
 * Shown only while GA4 is unreachable. Never cached — see below.
 */
const VISITOR_COUNT_FALLBACK = 4415;

/** Cache lifetime: just over a month, so the value refreshes monthly. */
const MONTH_SECONDS = 32 * 24 * 60 * 60;

/**
 * The visitor counter refreshes on the 1st of each month, once.
 *
 * The cache key contains the current month, so the first request after the
 * month rolls over produces a new key and triggers a single upstream GA4 call;
 * every other request in that month is served from the Next.js data cache.
 * No cron job, no Firebase, no per-request network hop.
 *
 * WHY THE FALLBACK IS THROWN INSTEAD OF RETURNED
 * ----------------------------------------------
 * `unstable_cache` stores whatever the wrapped function RETURNS, for the full
 * TTL. Returning the fallback therefore cached the placeholder for 32 days: a
 * single failed GA4 call (offline build, expired credential, transient 5xx)
 * pinned the site to "12000 visitors" for a month, and because the cached
 * function never ran again, nothing in the logs revealed it.
 *
 * Throwing keeps failures OUT of the cache, so a bad moment is never
 * persisted and the next request retries. The fallback is applied outside.
 */
export const getVisitorCount = async (): Promise<number> => {
  if (!process.env.GA_CLIENT_EMAIL || !process.env.GA_PRIVATE_KEY) {
    return VISITOR_COUNT_FALLBACK;
  }

  const now = new Date();
  const monthBucket = `${now.getUTCFullYear()}-${String(
    now.getUTCMonth() + 1,
  ).padStart(2, "0")}`;

  try {
    return await unstable_cache(
      async () => {
        const activeUsers = await fetchActiveUsers30d();

        if (activeUsers === null) {
          // Do NOT cache a failure.
          throw new Error("GA4 visitor count unavailable");
        }

        return activeUsers;
      },
      // v3 invalidates entries written by the previous (fallback-caching) key.
      ["get-visitor-count-v3", monthBucket],
      { revalidate: MONTH_SECONDS },
    )();
  } catch (error) {
    console.warn(
      "[visitor-count] GA4 unavailable, serving fallback:",
      error instanceof Error ? error.message : error,
    );
    return VISITOR_COUNT_FALLBACK;
  }
};
export interface Member {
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
function getAllAuthors() {
  const authorCounts: Record<string, number> = {};
  wordsData.words.forEach((word) => {
    if (word.author) {
      const authors = Array.isArray(word.author) ? word.author : [];
      authors.forEach((author) => {
        if (author) {
          authorCounts[author] = (authorCounts[author] || 0) + 1;
        }
      });
    }
  });
  return authorCounts;
}
function getContributorRoleKey(count: number): string {
  if (count >= 1000) return "about.team.roles.legend";
  if (count >= 500) return "about.team.roles.hero";
  if (count >= 200) return "about.team.roles.inspirer";
  if (count >= 100) return "about.team.roles.friend";
  if (count >= 50) return "about.team.roles.dedicated";
  if (count >= 20) return "about.team.roles.valuable";
  if (count >= 10) return "about.team.roles.engaged";
  if (count >= 5) return "about.team.roles.supporter";
  if (count >= 2) return "about.team.roles.active";
  return "about.team.roles.contributor";
}
const teamMembersData: Partial<
  Record<string, Omit<Member, "id" | "name" | "contributionCount">>
> = {
  "Freddy Danilo": {
    role: "about.team.roles.founder_dev",
    hierarchy: "founder",
    photo: "/team/freddy-danilo.webp",
    bio: "Costumo dizer que sou diferente dos iguais, nunca fui alguém especial e de longe o mais inteligente da turma, não nasci em um berço de ouro, mas sou a prova que quando queremos e vamos atrás fazemos acontecer, levanta a cabeça e põe mais ódio nas tuas ideias. Beijos cassules lindos",
    joinDate: "2024",
    location: "Luanda, Angola",
  },
  "Alessandro de Almeida": {
    role: "about.team.roles.special_contrib",
    photo: "/team/alessandro-de-almeida.webp",
    hierarchy: "honorary",
    bio: "",
    joinDate: "2024",
    dedication:
      "Uma das primeiras pessoas a acreditar no projeto, desejo tudo de bom para ti irmão, palavras são poucas para descrever o quão grato sou, espero que continues com a tua positividade e dedicação, és um exemplo para todos nós.",
  },
  "Realdino Francisco": {
    role: "about.team.roles.special_contrib",
    hierarchy: "honorary",
    bio: "",
    photo: "/team/realdino-francisco.webp",
    joinDate: "2024",
    dedication:
      "Aprecio muito o trabalho que tens feito divulgando as nossas culturas angolanas, amigos desde o nosso ensino médio, quando mostrei a ideia do projeto sem nem pensar duas vezes decidiste apoiar, haha graças a ti chegamos a marca das 500 primeiras palavras, muito obrigado irmão.",
  },
  "Bonifácio Tchivole": {
    role: "about.team.roles.special_contrib",
    photo: "/team/bonifacio-tchivole.webp",
    hierarchy: "honorary",
    bio: "",
    joinDate: "2024",
    dedication:
      "Grato demais pelas ideias dadas para adicionar ao projeto. Muitas delas se tornaram as mais amadas pela comunidade, digo que és a minha boca porque consegues explicar melhor o que eu estou a sentir hahaha, neste mundo tão grande a teoria cisne negro se realizou mais uma vez, encontrei um amigo perfeito, rumo ao nosso primeiro milhão.",
  },
};
export const hierarchyOrder = [
  "founder",
  "honorary",
  "contributor",
  "volunteer",
];
export const getTeamData = cache(() => {
  const authorCounts = getAllAuthors();

  const specialMembers = [
    "Alessandro de Almeida",
    "Realdino Francisco",
    "Bonifácio Tchivole",
  ];

  specialMembers.forEach((name) => {
    if (!authorCounts[name]) {
      authorCounts[name] = 0;
    }
  });

  const allMembers: Member[] = Object.entries(authorCounts).map(
    ([name, count]) => {
      const memberData = teamMembersData[name];

      let hierarchy: Member["hierarchy"] = "volunteer";

      if (memberData?.hierarchy) {
        hierarchy = memberData.hierarchy;
      } else if (count >= 50) {
        hierarchy = "contributor";
      } else if (count >= 20) {
        hierarchy = "contributor";
      }
      return {
        id: name.toLowerCase().replace(/\s+/g, "-"),
        name,
        contributionCount: count,
        role: memberData?.role || getContributorRoleKey(count),
        hierarchy,
        bio: memberData?.hierarchy === "founder" ? memberData?.bio : "",
        joinDate: memberData?.joinDate || "2021",
        location: memberData?.location,
        photo: memberData?.photo,
        dedication: memberData?.dedication,
      };
    },
  );

  allMembers.sort((a, b) => {
    if (a.hierarchy !== b.hierarchy) {
      return (
        hierarchyOrder.indexOf(a.hierarchy) -
        hierarchyOrder.indexOf(b.hierarchy)
      );
    }
    return b.contributionCount - a.contributionCount;
  });

  const membersByHierarchy = hierarchyOrder.reduce(
    (acc, hierarchy) => {
      acc[hierarchy] = allMembers.filter(
        (member) => member.hierarchy === hierarchy,
      );
      return acc;
    },
    {} as Record<string, Member[]>,
  );

  return { membersByHierarchy, hierarchyOrder };
});
