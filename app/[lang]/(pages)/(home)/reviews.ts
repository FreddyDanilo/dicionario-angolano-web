/**
 * What reviewers say on the stores.
 *
 * SOURCE: the last 20 reviews of the Android release on Google Play.
 *   https://play.google.com/store/apps/details?id=com.freddudo.dicionariodeportuguesangola
 * Collected on 2026-10-06 (hl=pt&gl=AO), newest first, copied VERBATIM —
 * typos, slang and criticism included. Editing a review would make the
 * section dishonest, and the low ratings are what make the other ones
 * believable. Re-collect with `scripts/fetch-store-reviews.mjs`.
 *
 * `date` is the day the review was published on the store, not when it
 * was collected; `source` drives the badge rendered next to each one.
 */
export type StoreReview = {
  author: string;
  rating: number;
  comment: string;
  /** ISO day (YYYY-MM-DD) the review was published on the store. */
  date: string;
  source: "google-play" | "app-store";
};

export const REVIEWS: StoreReview[] = [
  {
    author: "Fernando Vida",
    rating: 5,
    comment:
      "parabéns aos criadores pois fez um grande trabalho e realmente é nosso",
    date: "2026-09-08",
    source: "google-play",
  },
  {
    author: "José João Elisa Diabanza",
    rating: 5,
    comment:
      "Agradeço aos desenvolvedores deste y, que pela sua proponderança, terei melhor ligação",
    date: "2026-09-06",
    source: "google-play",
  },
  {
    author: "Isaac Tchiyoka",
    rating: 5,
    comment:
      "já gostei! muito prático, uma ferramenta muito boa e um excelente meio para a divulgação da nossa cultura e português local.",
    date: "2026-07-16",
    source: "google-play",
  },
  {
    author: "Valdemiro João Domingos",
    rating: 3,
    comment:
      "óptimo, gostei, há expressões que me deixaram sorrir, estou na fase exploratória. É bem prático, foi notável o significado em inglês, se inserissem tb o francês, nada mal, du babulu uo-uó!",
    date: "2026-06-15",
    source: "google-play",
  },
  {
    author: "Jesus",
    rating: 5,
    comment:
      "É um dos app mais rícos em termos da cultura Angolana, umas vez que é uma senão a maior das tentativas de mostrar as particularidades da nossa nação e divulgação da mesma pelo mundo a fora.",
    date: "2026-06-14",
    source: "google-play",
  },
  {
    author: "Marinela Silva",
    rating: 5,
    comment:
      "Estou amando esse APP. Por agora não tenho crítica, tudo porque fora ele dar a definição da palavra também dá exemplos.",
    date: "2026-04-04",
    source: "google-play",
  },
  {
    author: "CARLOS Franzino Caspinho Baltazar Nakussanga",
    rating: 3,
    comment:
      "Têm que fazer também, um app offline com línguas tradicionais será muito melhor.",
    date: "2026-03-04",
    source: "google-play",
  },
  {
    author: "manuelmarques carmona",
    rating: 5,
    comment:
      "Uaú!! Muito bom... Gostei!! Ele é bem simples e prático e de acordo a nossa linguagem mesmo, incluindo nosso calão e gíria. Parabéns!!!!",
    date: "2026-02-23",
    source: "google-play",
  },
  {
    author: "Xclusive Danger",
    rating: 5,
    comment:
      "mano gostei muito da tua ideia, faltam algumas palavras mas já é um bom começo força",
    date: "2026-02-19",
    source: "google-play",
  },
  {
    author: "Nataniel Nato",
    rating: 5,
    comment:
      "Recomendável para pessoas que falam muito, e bem a nossa língua angolana..",
    date: "2026-02-18",
    source: "google-play",
  },
  {
    author: "Márcio Heleno Fernando",
    rating: 5,
    comment:
      "O Dicionário é realmente uma obra de arte com exemplos para melhor compreensão e prática. Super recomendo para maior valorização daquilo que é nosso.",
    date: "2025-12-03",
    source: "google-play",
  },
  {
    author: "Maurício F. Dikele",
    rating: 5,
    comment:
      "só o facto de ser angolano, já é um motivo mais q suficiente pra eu gostar, até pq o Fred é muito fx.",
    date: "2025-10-16",
    source: "google-play",
  },
  {
    author: "Tuzholanna Gelson",
    rating: 4,
    comment: "muito interessante, só falta mais entradas ou palavras",
    date: "2025-10-16",
    source: "google-play",
  },
  {
    author: "Justino Massango Lima",
    rating: 1,
    comment:
      "quando eu tento abrir a APP... fica toda em tela branca e depois sai da app",
    date: "2025-10-15",
    source: "google-play",
  },
  {
    author: "Lúcio Cirilo",
    rating: 5,
    comment:
      "Acabei de fazer o download da app, ainda não tive qualquer contacto com a mesma. Já agora, devo parabenizá-lo pela iniciativa, mano Freddy.",
    date: "2025-10-15",
    source: "google-play",
  },
  {
    author: "Ambrósio Vovadio Henriques Vovadio",
    rating: 5,
    comment:
      "Tem sido muito útil para mim. E aprendo o nosso português na sua naturalidade. Recomendo baixar.",
    date: "2025-08-01",
    source: "google-play",
  },
  {
    author: "Hermenegildo Giflo",
    rating: 5,
    comment:
      "eu gostei muito muito muitíssimo do nosso e vosso dicionário Angolanos e estamos pronto pra isso.",
    date: "2025-05-07",
    source: "google-play",
  },
  {
    author: "Benção Blessing",
    rating: 3,
    comment:
      "É recomendável, só acrescentar mais interatividade, funcionalidades e abas com mais opções.",
    date: "2025-04-14",
    source: "google-play",
  },
  {
    author: "Raúl Bumba",
    rating: 5,
    comment:
      'Bem Haja! Obrigado por extrapolar aquilo que o nosso colóquio.Nesse dicionário consta aquilo que é as expressões propriamente Angolana!"Tá numa!',
    date: "2025-02-16",
    source: "google-play",
  },
  {
    author: "Mateus Jaime",
    rating: 5,
    comment:
      "O APP é maravilhoso tem muitas palavras boas e com significado É bom mostrar o português de Angola para o mundo",
    date: "2024-12-01",
    source: "google-play",
  },
];
