import { getTotalWords } from "@/data-access/get-total-words";

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const { totalWords } = getTotalWords();

export const faqs: FAQItem[] = [
  {
    category: "Sobre o Dicionário",
    question: "O que é o Dicionário angolano?",
    answer:
      "O Dicionário angolano é uma ferramenta online gratuita que preserva e promove o português angolano. Nosso objetivo é documentar palavras, expressões e significados únicos da cultura linguística de Angola.",
  },
  {
    category: "Sobre o Dicionário",
    question: "Quantas palavras tem o dicionário?",
    answer: `Atualmente, nosso dicionário contém ${totalWords} palavras e expressões do português angolano. Estamos constantemente adicionando novas palavras através de contribuições da comunidade.`,
  },
  {
    category: "Sobre o Dicionário",
    question: "O dicionário é gratuito?",
    answer:
      "Sim! O Dicionário angolano é completamente gratuito. Acreditamos que o conhecimento linguístico deve ser acessível para todos.",
  },
  {
    category: "Como Usar",
    question: "Como posso pesquisar uma palavra?",
    answer:
      "Você pode pesquisar palavras usando a barra de busca no topo da página. Digite a palavra que procura e o sistema mostrará resultados relevantes, incluindo grafias alternativas.",
  },
  {
    category: "Como Usar",
    question: "E se eu não souber a grafia correta?",
    answer:
      "Nosso sistema de busca é inteligente! Mesmo que você digite uma grafia diferente, conseguimos encontrar a palavra. Por exemplo, se procurar por 'cuanza', encontrará 'kwanza'.",
  },
  {
    category: "Como Usar",
    question: "Como funcionam as categorias?",
    answer:
      "As palavras são organizadas por letra inicial. Você pode navegar pelas categorias clicando nas letras do alfabeto ou acessando a página de categorias.",
  },
  {
    category: "Como Usar",
    question: "Posso usar o dicionário no celular?",
    answer:
      "Sim! Nosso site é responsivo e funciona perfeitamente em celulares. Também temos um aplicativo disponível na Google Play Store.",
  },
  {
    category: "Contribuições",
    question: "Como posso contribuir com novas palavras?",
    answer:
      "Você pode contribuir através da nossa página de contato ou usando o formulário de sugestões. Todas as contribuições são revisadas antes de serem adicionadas ao dicionário.",
  },
  {
    category: "Contribuições",
    question: "Posso sugerir correções?",
    answer:
      "Claro! Se encontrar algum erro ou tiver uma sugestão de melhoria, use o botão 'Erro encontrado?' disponível nas páginas de palavras ou entre em contato conosco.",
  },
  {
    category: "Conteúdo",
    question: "De onde vêm as palavras do dicionário?",
    answer:
      "Nossas palavras vêm de diversas fontes: literatura angolana, contribuições da comunidade, pesquisa linguística e uso cotidiano documentado da língua portuguesa em Angola.",
  },
  {
    category: "Conteúdo",
    question: "Todas as palavras são exclusivamente angolanas?",
    answer:
      "Focamos em palavras e expressões que são específicas ou têm uso particular em Angola, mas também incluímos palavras do português padrão quando têm significados especiais no contexto angolano.",
  },
  {
    category: "Técnico",
    question: "O site funciona offline?",
    answer:
      "O site principal requer conexão com a internet. No entanto, nosso aplicativo móvel oferece algumas funcionalidades offline.",
  },
  {
    category: "Técnico",
    question: "Posso integrar o dicionário no meu site?",
    answer:
      "Atualmente não oferecemos API pública, mas estamos considerando essa possibilidade. Entre em contato se tiver interesse em integração.",
  },
];
