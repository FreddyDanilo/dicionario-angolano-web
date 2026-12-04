export const api = {
  title: "API",
  h1: "API para Desenvolvedores",
  intro:
    "Acesse livremente nossos dados para criar suas próprias aplicações ou treinar IA. Disponibilizamos o banco de dados completo de palavras e pronúncias.",
  db_title: "Banco de Dados",
  db_desc: "JSON completo com todas as palavras.",
  db_btn: "Baixar JSON",
  audio_title: "Áudios",
  audio_desc: "Arquivo ZIP com todas as pronúncias em formato MP3.",
  audio_btn: "Baixar ZIP",
  structure_title: "Estrutura do Objeto",
  required_fields: "Campos Obrigatórios",
  optional_fields: "Campos Opcionais",
  fields: {
    word: "A palavra, expressão ou gíria principal.",
    syllables: 'A separação silábica da palavra (ex: "ku-du-ro").',
    meanings: "Lista dos significados em português.",
    englishMeanings: "Traduções ou significados aproximados em inglês.",
    partOfSpeech:
      "Classe gramatical (Verbo, Substantivo, Adjetivo, etc.).",
    author: "Lista de nomes dos autores que contribuíram com a palavra.",
    audio:
      "Nome do arquivo MP3 na pasta de áudios. Vazio se não existir.",
    description:
      "Contexto adicional, curiosidades ou origem histórica da palavra.",
    synonyms: "Sinônimos da palavra.",
    antonyms: "Antônimos da palavra.",
    examples:
      'Lista de objetos contendo frases de exemplo com a gíria e sua "tradução" para português formal.',
    isSensitive:
      "Se verdadeiro, indica que a palavra pode conter linguagem obscena ou adulta (+18).",
  },
};
