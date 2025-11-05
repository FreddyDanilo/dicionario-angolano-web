import { promises as fs } from "fs";
import path from "path";

const JSON_PATH = "./assets/database/words.json";
const OUTPUT_DIR = path.resolve("assets/database");

async function sortWords() {
  try {
    const data = await fs.readFile(JSON_PATH, "utf8");
    const jsonData = JSON.parse(data);

    // const withExamples = jsonData.words.filter((word) => word.examples);
    // const withoutExamples = jsonData.words.filter((word) => !word.examples);

    const withoutExamples = jsonData.words.filter((word) => !word.audio);
    const withExamples = jsonData.words.filter((word) => word.audio);

    // const withExamples = jsonData.words.filter((word) => word.isSensitive);
    // const withoutExamples = jsonData.words.filter((word) => !word.isSensitive);

    // const withExamples = jsonData.words.filter((word) => word.description);
    // const withoutExamples = jsonData.words.filter((word) => !word.description);

    function phoneticNormalize(name) {
      return name
        .replace(/[áàãâä]/gi, "aa")
        .replace(/[éêëè]/gi, "ee")
        .replace(/[íïîì]/gi, "ii")
        .replace(/[óôõöò]/gi, "oo")
        .replace(/[úüûù]/gi, "uu")
        .replace(/ç/gi, "c")
        .replace(/[^a-zA-Z0-9_.-]/g, "_")
        .toLowerCase();
    }

    const sortedData = {
      words: [
        ...withExamples.map((word) => ({
          ...word,
          audio: phoneticNormalize(word.audio),
        })),
        ...withoutExamples,
      ],
    };

    const filePath = path.join(OUTPUT_DIR, "words.json");
    await fs.writeFile(filePath, JSON.stringify(sortedData, null, 2), "utf8");

    console.log("Success");
  } catch (err) {
    console.error("Error:", err);
  }
}

sortWords();
