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

    const withExamples = jsonData.words.filter((word) => !word.audio);
    const withoutExamples = jsonData.words.filter((word) => word.audio);

    // const withExamples = jsonData.words.filter((word) => word.isSensitive);
    // const withoutExamples = jsonData.words.filter((word) => !word.isSensitive);

    // const withExamples = jsonData.words.filter(
    //   (word) => !word["part-of-speech"],
    // );
    // const withoutExamples = jsonData.words.filter(
    //   (word) => word["part-of-speech"],
    // );

    const sortedData = {
      words: [...withExamples, ...withoutExamples],
    };

    const filePath = path.join(OUTPUT_DIR, "words.json");
    await fs.writeFile(filePath, JSON.stringify(sortedData, null, 2), "utf8");

    console.log("Success");
  } catch (err) {
    console.error("Error:", err);
  }
}

sortWords();
