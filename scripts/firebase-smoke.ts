/* Smoke test for the Firestore REST client. Creates and removes a throwaway doc. */
import {
  createDocument,
  deleteDocument,
  getDocument,
  runQuery,
  updateDocument,
} from "../lib/firebase/client";

async function main() {
  const id = `smoke-${Date.now()}`;

  await createDocument("_smoke", { at: new Date(), ok: true, n: 1 }, id);
  console.log("create ok");

  const doc = await getDocument<{ ok: boolean; n: number; at: Date }>("_smoke", id);
  console.log("get ok:", doc?.id, doc?.ok, doc?.n, doc?.at instanceof Date);

  await updateDocument("_smoke", id, { n: 2 });
  const updated = await getDocument<{ n: number }>("_smoke", id);
  console.log("update ok:", updated?.n);

  const rows = await runQuery<{ n: number }>("_smoke", { limit: 5 });
  console.log("query ok:", rows.length);

  const missing = await getDocument("_smoke", "does-not-exist");
  console.log("missing ok:", missing === null);

  await deleteDocument("_smoke", id);
  console.log("delete ok");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
