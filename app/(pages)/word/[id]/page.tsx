import styles from "./page.module.css";
import Link from "next/link";
import { WordServices } from "@/services/WordServices";
import { RandomWord } from "@/components/random-word";
import { Example } from "@/interfaces/word";
import { Download } from "@/components/download";
import { Metadata } from "next";
import { PlaySound } from "@/components/play-sound";
import { Dudopost } from "@/components/dudopost";
interface Props {
  params: { id: string };
}

const { getWord } = WordServices();

export function generateMetadata({ params: { id } }: Props): Metadata {
  const { word } = getWord({ word: id });

  if (!word) return { title: "Palavra não encontrada" };

  return {
    title: word.word,
    description: `A palavra ${word.word} significa - ${word.means[0]}`,
    openGraph: {
      url: `https://angolino.freddydanilo.com/word/${word.word}`,
      type: "website",
      title: word.word,
      siteName: "Angolino",
      images: [`https://angolino.freddydanilo.com/words/${word.word}.png`],
    },
    keywords: word.means.join(", "),
    metadataBase: new URL(
      "https://angolino.freddydanilo.com/word/" + word.word
    ),
    alternates: { canonical: "/" },
    authors: [{ name: "Freddy Danilo", url: "https://freddydanilo.com" }],
  };
}

export default function WordPage({ params: { id } }: Props) {
  const { word } = getWord({ word: id });

  if (!word) return <p>{decodeURIComponent(id)}</p>;

  const normalizeString = (value: string, size: Example[] | string[]) => {
    const plural = size.length > 1 ? "s" : "";
    return value + plural;
  };

  const checkLink = (item: string) => {
    const selected = item.split(",")[0].trim();
    const result = getWord({ word: selected });
    if (result.word) return `/word/${result.word.word}`;
    return `/word/${id}`;
  };

  return (
    <div className={styles.area}>
      <div className={styles.header}>
        <h1 className={styles.title}>{word?.word}</h1>
        <PlaySound word={word.word} />
      </div>

      <div className={styles.means}>
        <h2 className={styles.mean_title}>
          {normalizeString("Significado", word.means)}
        </h2>

        <div className={styles.list}>
          {word.means.map((mean, index) => (
            <span key={index + mean} className="text">
              {index + 1}.{" "}
              {mean.split(",").map((item, i, array) => (
                <Link
                  href={checkLink(item)}
                  key={i + item}
                  className={styles.word}
                >
                  {item + (i + 1 !== array.length ? ", " : "")}
                </Link>
              ))}
            </span>
          ))}
        </div>
      </div>

      {word.examples && (
        <div className={styles.means}>
          <h2 className={styles.mean_title}>
            {normalizeString("Exemplo", word.examples)}
          </h2>

          <div className={styles.list}>
            {word.examples.map((example, index) => (
              <div className={styles.examples} key={index}>
                <span className="text">{example.withKey}</span>
                <span className="text">{example.withoutKey}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {word.description && (
        <div className={styles.means}>
          <h2 className={styles.mean_title}>Descrição</h2>
          <span className="text">{word.description}</span>
        </div>
      )}

      <Download />

      <div className={styles.means}>
        <h2 className={styles.mean_title}>Créditos</h2>

        <div className={styles.list}>
          {word.author.split(",").map((author, index) => (
            <span className="text" key={index + author}>
              {author.trim()}
            </span>
          ))}
        </div>
      </div>

      <RandomWord />

      <Dudopost />
    </div>
  );
}
