import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const TARGET_DIRS = [
  "shared/constants/i18n",
  "shared/legal",
  "shared/ui",
  "app/[lang]",
];

const IGNORE_FILES = new Set([
  "app/[lang]/(pages)/(home)/reviews.ts",
]);

const FORBIDDEN_DASH = /[—–]/;

const FORBIDDEN_PT_RULES = [
  {
    name: "PT-BR / telemóvel / termos proibidos",
    regex:
      /\b(você|vocês|usuário|usuários|celular|celulares|telemóvel|telemóveis|conosco|seção|seções|aplicativo|aplicativos|baixar|sinônimo|sinônimos|antônimo|antônimos|aprendizado|planejar|acadêmico|acadêmicos|gastronômico|gastronômicos|compartilhar|compartilhe|desenvolvedores|banco de dados)\b/i,
  },
  {
    name: "Cliché de IA (PT)",
    regex:
      /\b(mergulhe|ecossistema linguístico|importante ressaltar|sistema robusto|surpreenda-se ao descobrir)\b/i,
  },
];

const FORBIDDEN_EN_RULES = [
  {
    name: "AI cliché (EN)",
    regex:
      /\b(delve|immerse yourself|linguistic ecosystem|robust moderation|rich tapestry|ever-evolving)\b/i,
  },
];

function walk(dir, acc = []) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return acc;
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(rel, acc);
    } else if (/\.(ts|tsx)$/.test(entry.name) && !entry.name.includes(".test.")) {
      if (!IGNORE_FILES.has(rel)) acc.push(rel);
    }
  }
  return acc;
}

const files = TARGET_DIRS.flatMap((d) => walk(d));
const errors = [];

for (const rel of files) {
  const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const lines = content.split("\n");
  const isEnI18n = rel.includes("shared/constants/i18n/en/");

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("//") || trimmed.startsWith("*")) return;

    if (FORBIDDEN_DASH.test(line)) {
      errors.push(`${rel}:${idx + 1} [EM/EN_DASH] ${trimmed.slice(0, 100)}`);
    }

    if (!isEnI18n) {
      for (const rule of FORBIDDEN_PT_RULES) {
        const match = line.match(rule.regex);
        if (match) {
          errors.push(
            `${rel}:${idx + 1} [${rule.name}: "${match[0]}"] ${trimmed.slice(0, 100)}`,
          );
        }
      }
    }

    for (const rule of FORBIDDEN_EN_RULES) {
      const match = line.match(rule.regex);
      if (match) {
        errors.push(
          `${rel}:${idx + 1} [${rule.name}: "${match[0]}"] ${trimmed.slice(0, 100)}`,
        );
      }
    }
  });
}

if (errors.length > 0) {
  console.error(`validate-site-copy failed with ${errors.length} issue(s):\n`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `validate-site-copy passed! Checked ${files.length} files: 0 em/en-dashes, 0 AI clichés, 0 forbidden PT-BR/telemóvel terms.`,
);
