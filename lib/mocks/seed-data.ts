/**
 * Realistic, 100% synthetic seed data for Local Demo Mode.
 *
 * Zero real personal data (PII) — every e-mail uses `@demo.local` or
 * `@example.com`, and cover images reference static assets already shipped in
 * `public/`.
 */

export type MockCollections = Record<string, Record<string, Record<string, unknown>>>;

export function createSeedData(): MockCollections {
  const now = Date.now();
  const daysAgo = (days: number) => new Date(now - days * 86_400_000).toISOString();

  const categories = [
    { id: 1, name: "Cultura Angolana", slug: "cultura-angolana", postCount: 3, deletedAt: null },
    { id: 2, name: "Línguas Nacionais", slug: "linguas-nacionais", postCount: 2, deletedAt: null },
    { id: 3, name: "Expressões Populares", slug: "expressoes-populares", postCount: 2, deletedAt: null },
    { id: 4, name: "Gastronomia", slug: "gastronomia", postCount: 1, deletedAt: null },
    { id: 5, name: "Música & Dança", slug: "musica-e-danca", postCount: 1, deletedAt: null },
  ];

  const cat = (id: number) => categories.find((c) => c.id === id)!;

  const posts = [
    {
      id: 1,
      title: "A Origem e a Riqueza do Português Falado em Angola",
      slug: "origem-e-riqueza-do-portugues-falado-em-angola",
      coverUrl: "/banner.webp",
      authorName: "Equipa Editorial (Demo)",
      creatorId: "demo-super-admin",
      resume:
        "Descubra como o kimbundu, o umbundu e o kikongo moldaram o vocabulário, a musicalidade e as expressões únicas do português angolano.",
      content: `<h2>Uma língua viva em constante transformação</h2>
<p>O português falado em Angola carrega séculos de encontro cultural. Expressões do dia a dia como <strong>mambo</strong>, <strong>kamba</strong>, <strong>bwe</strong> e <strong>kandando</strong> mostram a força das línguas nacionais no cotidiano urbano e rural.</p>
<h3>Influência do Kimbundu</h3>
<p>Em Luanda e arredores, o kimbundu deixou marcas profundas na fonética e no léxico. Palavras como <em>cassule</em> (o filho mais novo) e <em>kubico</em> (casa) são compreendidas em todo o país e atravessam fronteiras.</p>
<blockquote><p>"Preservar as nossas palavras é preservar a memória colectiva de quem somos."</p></blockquote>
<p>Este artigo faz parte dos dados de demonstração locais do <strong>Dicionário Angolano</strong>. Podes editá-lo ou criar novos artigos no painel administrativo!</p>`,
      categories: [cat(1), cat(2)],
      createdAt: daysAgo(2),
      updatedAt: daysAgo(1),
      updatedContentAt: daysAgo(1),
      deletedAt: null,
    },
    {
      id: 2,
      title: "10 Expressões Angolanas que Todo Mundo Precisa Conhecer",
      slug: "10-expressoes-angolanas-que-todo-mundo-precisa-conhecer",
      coverUrl: "/banner.webp",
      authorName: "Ana Luanda (Demo)",
      creatorId: "demo-author",
      resume:
        "De 'tá fixe' a 'mambo rijo': um guia descontraído com exemplos práticos para entender a conversa nas ruas de Luanda.",
      content: `<h2>O vocabulário essencial das ruas</h2>
<p>Quem visita Angola pela primeira vez encanta-se rapidamente com a criatividade das expressões locais. Aqui estão algumas das mais usadas:</p>
<ul>
  <li><strong>Kamba:</strong> amigo próximo, companheiro de confiança.</li>
  <li><strong>Mambo:</strong> coisa, assunto, situação ou acontecimento.</li>
  <li><strong>Bwe:</strong> muito, bastante, em grande quantidade.</li>
  <li><strong>Kandando:</strong> abraço apertado, gesto de carinho.</li>
  <li><strong>Kubico:</strong> casa, lar, residência.</li>
</ul>
<p>Explore o nosso dicionário para ouvir as pronúncias e descobrir dezenas de outros termos com exemplos reais.</p>`,
      categories: [cat(3), cat(1)],
      createdAt: daysAgo(5),
      updatedAt: daysAgo(5),
      updatedContentAt: daysAgo(5),
      deletedAt: null,
    },
    {
      id: 3,
      title: "Kimbundu, Umbundu e Kikongo: As Raízes das Nossas Palavras",
      slug: "kimbundu-umbundu-e-kikongo-raizes-das-nossas-palavras",
      coverUrl: "/banner.webp",
      authorName: "Carlos Benguela (Demo)",
      creatorId: "demo-editor",
      resume:
        "Um panorama acessível sobre as principais línguas bantu de Angola e como elas enriquecem a identidade linguística nacional.",
      content: `<h2>Diversidade linguística como património</h2>
<p>Angola é um país multilíngue. Além do português, dezenas de línguas nacionais — com destaque para o <strong>umbundu</strong>, o <strong>kimbundu</strong>, o <strong>kikongo</strong>, o <strong>tchokwe</strong> e o <strong>kwanyama</strong> — mantêm vivas histórias, provérbios e saberes ancestrais.</p>
<p>Documentar a etimologia dos termos usados no quotidiano ajuda novas gerações a valorizar este legado cultural.</p>`,
      categories: [cat(2)],
      createdAt: daysAgo(9),
      updatedAt: daysAgo(8),
      updatedContentAt: daysAgo(8),
      deletedAt: null,
    },
    {
      id: 4,
      title: "Sabores de Angola: O Vocabulário da Nossa Gastronomia",
      slug: "sabores-de-angola-vocabulario-da-nossa-gastronomia",
      coverUrl: "/banner.webp",
      authorName: "Ana Luanda (Demo)",
      creatorId: "demo-author",
      resume:
        "Funge, muamba, calulu, mufete e kizaca: conheça os nomes, origens e histórias por trás dos pratos mais icónicos de Angola.",
      content: `<h2>A mesa angolana em palavras</h2>
<p>A gastronomia angolana é um verdadeiro dicionário de sabores. O <strong>funge</strong> (de bombó ou de milho) acompanha pratos marcantes como a <strong>muamba de galinha</strong>, o <strong>calulu de peixe</strong> e a <strong>kizaca</strong>.</p>
<p>Nos fins de semana à beira-mar, o <strong>mufete</strong> — peixe grelhado com feijão de óleo de palma, mandioca, batata-doce e farinha musseque — reúne famílias e amigos em celebração.</p>`,
      categories: [cat(4), cat(1)],
      createdAt: daysAgo(14),
      updatedAt: daysAgo(14),
      updatedContentAt: daysAgo(14),
      deletedAt: null,
    },
    {
      id: 5,
      title: "Do Semba ao Kuduro: Palavras que Nasceram na Música Angolana",
      slug: "do-semba-ao-kuduro-palavras-da-musica-angolana",
      coverUrl: "/banner.webp",
      authorName: "Equipa Editorial (Demo)",
      creatorId: "demo-super-admin",
      resume:
        "Como os ritmos urbanos e tradicionais de Angola criaram gírias, passos e expressões que conquistaram o mundo.",
      content: `<h2>Ritmo que vira linguagem</h2>
<p>O termo <strong>semba</strong> deriva do kimbundu <em>massemba</em> (umbigada) e deu origem a um dos géneros musicais mais emblemáticos de África. Décadas depois, o <strong>kuduro</strong> reinventou o vocabulário jovem nos bairros de Luanda, espalhando energia e novas expressões por toda a lusofonia.</p>`,
      categories: [cat(5), cat(3)],
      createdAt: daysAgo(20),
      updatedAt: daysAgo(19),
      updatedContentAt: daysAgo(19),
      deletedAt: null,
    },
  ];

  const users = [
    {
      id: "demo-super-admin",
      email: "superadmin@demo.local",
      name: "Super Admin (Demo)",
      role: "SUPER_ADMIN",
      avatarUrl: null,
      firebaseUid: "demo-super-admin",
      createdAt: daysAgo(60),
      updatedAt: daysAgo(1),
      deletedAt: null,
    },
    {
      id: "demo-admin",
      email: "admin@demo.local",
      name: "Admin Editorial (Demo)",
      role: "ADMIN",
      avatarUrl: null,
      firebaseUid: "demo-admin",
      createdAt: daysAgo(45),
      updatedAt: daysAgo(3),
      deletedAt: null,
    },
    {
      id: "demo-editor",
      email: "editor@demo.local",
      name: "Carlos Benguela (Demo)",
      role: "EDITOR",
      avatarUrl: null,
      firebaseUid: "demo-editor",
      createdAt: daysAgo(30),
      updatedAt: daysAgo(4),
      deletedAt: null,
    },
    {
      id: "demo-author",
      email: "author@demo.local",
      name: "Ana Luanda (Demo)",
      role: "AUTHOR",
      avatarUrl: null,
      firebaseUid: "demo-author",
      createdAt: daysAgo(20),
      updatedAt: daysAgo(2),
      deletedAt: null,
    },
  ];

  const suggestions = [
    {
      id: "sug-1",
      word: "Kandando",
      name: "João Silva",
      email: "joao@example.com",
      suggestion: "Abraço carinhoso, gesto de afeto muito usado em todo o país.",
      status: "PENDING",
      createdAt: daysAgo(1),
      deletedAt: null,
    },
    {
      id: "sug-2",
      word: "Matabicho",
      name: "Maria Santos",
      email: "maria@example.com",
      suggestion: "Pequeno-almoço / café da manhã.",
      status: "APPROVED",
      createdAt: daysAgo(4),
      deletedAt: null,
    },
    {
      id: "sug-3",
      word: "Bazar",
      name: "Pedro Costa",
      email: "pedro@example.com",
      suggestion: "Ir embora, sair de um lugar rapidamente.",
      status: "PENDING",
      createdAt: daysAgo(6),
      deletedAt: null,
    },
    {
      id: "sug-4",
      word: "Cota",
      name: "Luísa Mendes",
      email: null,
      suggestion: "Pessoa mais velha, pai, mãe ou alguém respeitado pela experiência.",
      status: "DISCARDED",
      createdAt: daysAgo(11),
      deletedAt: null,
    },
  ];

  const newsletter = [
    {
      id: "leitor1@example.com",
      email: "leitor1@example.com",
      status: "activated",
      unsubscribeToken: "demo-token-1",
      createdAt: daysAgo(3),
      deletedAt: null,
    },
    {
      id: "leitor2@example.com",
      email: "leitor2@example.com",
      status: "activated",
      unsubscribeToken: "demo-token-2",
      createdAt: daysAgo(7),
      deletedAt: null,
    },
    {
      id: "leitor3@example.com",
      email: "leitor3@example.com",
      status: "activated",
      unsubscribeToken: "demo-token-3",
      createdAt: daysAgo(15),
      deletedAt: null,
    },
    {
      id: "exleitor@example.com",
      email: "exleitor@example.com",
      status: "unsubscribed",
      unsubscribeToken: "demo-token-4",
      createdAt: daysAgo(25),
      deletedAt: null,
    },
  ];

  const failedSearches = [
    {
      id: "fs-1",
      query: "kizomba",
      count: 14,
      createdAt: daysAgo(10),
      updatedAt: daysAgo(1),
    },
    {
      id: "fs-2",
      query: "ginguba",
      count: 9,
      createdAt: daysAgo(8),
      updatedAt: daysAgo(2),
    },
    {
      id: "fs-3",
      query: "mufete",
      count: 6,
      createdAt: daysAgo(5),
      updatedAt: daysAgo(1),
    },
    {
      id: "fs-4",
      query: "semba",
      count: 4,
      createdAt: daysAgo(3),
      updatedAt: daysAgo(1),
    },
  ];

  const revisions = [
    {
      id: "rev-1",
      word: "Kamba",
      payload: {
        word: "Kamba",
        isEdit: true,
        means: ["Amigo próximo", "Companheiro de longa data"],
        examples: ["Aquele é o meu kamba desde a escola."],
      },
      status: "PENDING",
      authorId: "demo-author",
      comments: null,
      createdAt: daysAgo(1),
      updatedAt: daysAgo(1),
    },
    {
      id: "rev-2",
      word: "Kubico",
      payload: {
        word: "Kubico",
        isEdit: false,
        means: ["Casa", "Residência", "Lar"],
        examples: ["Vamos nos encontrar lá no meu kubico."],
      },
      status: "APPROVED",
      authorId: "demo-editor",
      comments: "Definição clara e exemplo bem contextualizado.",
      createdAt: daysAgo(6),
      updatedAt: daysAgo(5),
    },
  ];

  const indexById = (items: Record<string, unknown>[]) =>
    Object.fromEntries(items.map((item) => [String(item.id), item]));

  return {
    categories: indexById(categories),
    posts: indexById(posts),
    users: indexById(users),
    suggestions: indexById(suggestions),
    newsletter: indexById(newsletter),
    failedSearches: indexById(failedSearches),
    revisions: indexById(revisions),
  };
}
