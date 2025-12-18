import wordsData from "@/assets/database/words.json";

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
      const authors = word.author.split(",").map((author) => author.trim());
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
    photo: "/team/freddy-danilo.jpg",
    bio: "Costumo dizer que sou diferente dos iguais, nunca fui alguém especial e de longe o mais inteligente da turma, não nasci em um berço de ouro, mas sou a prova que quando queremos e vamos atrás fazemos acontecer, levanta a cabeça e põe mais ódio nas tuas ideias. Beijos cassules lindos",
    joinDate: "2024",
    location: "Luanda, Angola",
  },
  "Alessandro de Almeida": {
    role: "about.team.roles.special_contrib",
    photo: "/team/alessandro-de-almeida.jpg",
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
    photo: "/team/realdino-francisco.png",
    joinDate: "2024",
    dedication:
      "Aprecio muito o trabalho que tens feito divulgando as nossas culturas angolanas, amigos desde o nosso ensino médio, quando mostrei a ideia do projeto sem nem pensar duas vezes decidiste apoiar, haha graças a ti chegamos a marca das 500 primeiras palavras, muito obrigado irmão.",
  },
  "Bonifácio Tchivole": {
    role: "about.team.roles.special_contrib",
    photo: "/team/bonifacio-tchivole.png",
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

export function getTeamData() {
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
}
