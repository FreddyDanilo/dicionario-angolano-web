export const lessonPlans = [
  {
    title: "Introdução ao Português Angolano",
    level: "Iniciante",
    duration: "45 min",
    objectives: [
      "Compreender as características do português angolano",
      "Identificar diferenças com outras variantes",
      "Conhecer vocabulário básico essencial",
    ],
    activities: [
      "Apresentação audiovisual sobre Angola",
      "Comparação de palavras (PT-AO vs PT-BR)",
      "Exercício de escuta e identificação",
      "Jogo de memória com palavras angolanas",
    ],
    materials: [
      "Slides sobre geografia e cultura angolana",
      "Lista de 20 palavras básicas",
      "Áudios de pronúncia",
      "Cartões para jogo da memória",
    ],
    assessment: "Quiz oral sobre vocabulário apresentado",
  },
  {
    title: "Culinária e Tradições Angolanas",
    level: "Intermediário",
    duration: "60 min",
    objectives: [
      "Ampliar vocabulário relacionado à culinária",
      "Conhecer tradições gastronômicas",
      "Praticar descrições e receitas",
    ],
    activities: [
      "Discussão sobre pratos típicos angolanos",
      "Leitura de receitas tradicionais",
      "Criação de cardápio angolano",
      "Role-play em restaurante angolano",
    ],
    materials: [
      "Imagens de pratos típicos",
      "Receitas simplificadas",
      "Vocabulário gastronômico",
      "Material para role-play",
    ],
    assessment: "Apresentação oral de prato típico",
  },
  {
    title: "Literatura e Expressões Angolanas",
    level: "Avançado",
    duration: "90 min",
    objectives: [
      "Analisar textos literários angolanos",
      "Identificar particularidades linguísticas",
      "Compreender contexto histórico-cultural",
    ],
    activities: [
      "Análise de trechos literários",
      "Discussão sobre autores angolanos",
      "Identificação de expressões idiomáticas",
      "Criação de texto próprio",
    ],
    materials: [
      "Textos de autores angolanos",
      "Biografia de escritores",
      "Glossário de expressões",
      "Guia de análise literária",
    ],
    assessment: "Ensaio sobre obra angolana",
  },
];

export const activities = [
  {
    name: "Bingo Cultural",
    description: "Jogo de bingo com palavras e imagens da cultura angolana",
    level: "Todos os níveis",
    duration: "30 min",
    participants: "10-30 alunos",
    materials: ["Cartelas de bingo", "Fichas", "Lista de palavras"],
    instructions: [
      "Distribua cartelas com palavras angolanas",
      "Mostre imagens ou dê definições",
      "Alunos marcam palavras correspondentes",
      "Primeiro a completar linha/cartela vence",
    ],
  },
  {
    name: "Teatro Regional",
    description: "Encenação de situações cotidianas angolanas",
    level: "Intermediário/Avançado",
    duration: "45 min",
    participants: "6-20 alunos",
    materials: ["Roteiros", "Adereços simples", "Cartões com situações"],
    instructions: [
      "Divida turma em grupos de 3-5 alunos",
      "Cada grupo recebe situação diferente",
      "15 min para preparar encenação",
      "Apresentações de 5 min cada grupo",
    ],
  },
  {
    name: "Dicionário Colaborativo",
    description: "Criação coletiva de mini-dicionário da turma",
    level: "Todos os níveis",
    duration: "Projeto contínuo",
    participants: "Toda a turma",
    materials: ["Caderno", "Canetas", "Fichas", "Computador"],
    instructions: [
      "Cada aluno contribui com 2-3 palavras por semana",
      "Pesquisa significado e contexto",
      "Ilustra ou encontra imagens",
      "Compila em dicionário da turma",
    ],
  },
];

export const assessmentTools = [
  {
    type: "Avaliação Diagnóstica",
    description: "Identifica conhecimentos prévios dos alunos",
    tools: [
      "Questionário sobre Angola",
      "Teste de vocabulário básico",
      "Entrevista individual",
    ],
    timing: "Primeira aula",
  },
  {
    type: "Avaliação Formativa",
    description: "Acompanha progresso durante o curso",
    tools: ["Quizzes semanais", "Participação oral", "Exercícios práticos"],
    timing: "Contínua",
  },
  {
    type: "Avaliação Somativa",
    description: "Mede aprendizado ao final do período",
    tools: ["Prova escrita", "Apresentação oral", "Projeto final"],
    timing: "Final do módulo",
  },
];
