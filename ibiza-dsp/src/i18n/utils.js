// берём значение по nested-ключу "payments.card1.title"
export function getNestedTranslation(obj, key) {
  const parts = key.split(".");
  let cur = obj;

  for (const p of parts) {
    if (cur == null || typeof cur !== "object" || !(p in cur)) {
      return undefined;
    }
    cur = cur[p];
  }

  return typeof cur === "string" ? cur : undefined;
}
