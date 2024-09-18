import styles from "./page.module.css";
// import { ShareWord } from "@/components/share-word";
import { WordServices } from "@/services/WordServices";
import { RandomWord } from "@/components/random-word";
import { Example } from "@/interfaces/word";
import { Download } from "@/components/download";
// import { Download } from "@/components/download";
// import { Back } from '@/components/back';

interface Props {
  params: { id: string };
}

const { getWord } = WordServices();

export default function WordPage({ params: { id } }: Props) {
  const { word } = getWord({ word: id });

  if (!word) return <p>{decodeURIComponent(id)}</p>;

  const normalizeString = (value: string, size: Example[] | string[]) => {
    const plural = size.length > 1 ? "s" : "";
    return value + plural;
  };

  // const onClick = (value: string) => {
  // const selected = value.split(",")[0].trim();
  // console.log(selected);
  // const result = getWord({ word: selected });
  // if (result.word) router.push(`/word/${result.word.word}`);
  // };

  return (
    <div className={styles.area}>
      <h1 className={styles.title}>{word?.word}</h1>

      {/* <ShareWord word={word} /> */}

      <div className={styles.means}>
        <h2 className={styles.mean_title}>
          {normalizeString("Significado", word.means)}
        </h2>

        <div className={styles.list}>
          {word.means.map((mean, index) => (
            <span key={index + mean} className="text">
              {index + 1}.{" "}
              {mean.split(",").map((item, idx, array) => (
                <span
                  // onClick={() => onClick(item)}
                  key={idx + item}
                  style={{ cursor: "pointer" }}
                >
                  {item + (idx + 1 !== array.length ? ", " : "")}
                </span>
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
    </div>
  );
}
