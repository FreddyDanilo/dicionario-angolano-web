export const api = {
  title: "API",
  h1: "API para Programadores",
  intro:
    "Aceda livremente aos nossos dados para criar aplicações, projetos educativos ou modelos de linguagem. Disponibilizamos a base de dados completa de palavras e pronúncias.",
  db_title: "Base de Dados",
  db_desc: "Ficheiro JSON completo com todas as palavras.",
  db_btn: "Descarregar JSON",
  audio_title: "Áudios",
  audio_desc: "Ficheiro ZIP com todas as pronúncias em formato MP3.",
  audio_btn: "Descarregar ZIP",
  structure_title: "Estrutura do Objeto",
  required_fields: "Campos Obrigatórios",
  optional_fields: "Campos Opcionais",
  fields: {
    word: "A palavra ou expressão principal.",
    syllables: 'A divisão silábica da palavra (ex.: "ku-du-ro").',
    meanings: "Lista dos significados em português.",
    englishMeanings: "Traduções ou significados aproximados em inglês.",
    partOfSpeech:
      "Classe gramatical (Verbo, Substantivo, Adjetivo, etc.).",
    author: "Lista de nomes dos colaboradores que enviaram a palavra.",
    audio:
      "Nome do ficheiro MP3 na pasta de áudios. Vazio se não existir.",
    description:
      "Contexto adicional, curiosidades ou origem da palavra.",
    synonyms: "Sinónimos da palavra.",
    antonyms: "Antónimos da palavra.",
    examples:
      'Lista de objetos com frases de exemplo em português angolano e a respetiva equivalência em português formal.',
    isSensitive:
      "Se verdadeiro, indica que a palavra pode conter linguagem sensível ou adulta (+18).",
  },
};
