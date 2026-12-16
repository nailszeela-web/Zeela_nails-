import admin from "firebase-admin";

admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
const title = process.env.TITLE || "Zeela Nails";
const body = process.env.BODY || "";
if (!body) { console.log("Falta el texto."); process.exit(1); }

const db = admin.firestore();
const snap = await db.collection("cards").get();
const docs = snap.docs.filter(d => d.get("fcm"));
const tokens = [...new Set(docs.map(d => d.get("fcm")))];
console.log(tokens.length + " celulares con avisos activados");

const bad = new Set();
for (let i = 0; i < tokens.length; i += 500) {
  const chunk = tokens.slice(i, i + 500);
  const r = await admin.messaging().sendEachForMulticast({
    tokens: chunk,
    notification: { title, body },
    webpush: { headers: { Urgency: "high", TTL: "86400" } }
  });
  console.log("Enviadas: " + r.successCount + " / Fallidas: " + r.failureCount);
  r.responses.forEach((x, j) => {
    const c = x.error && x.error.code;
    if (!x.success && (c === "messaging/registration-token-not-registered" || c === "messaging/invalid-registration-token")) bad.add(chunk[j]);
  });
}
// borra los códigos de celulares que ya no existen
for (const d of docs) if (bad.has(d.get("fcm"))) await d.ref.update({ fcm: admin.firestore.FieldValue.delete() });
console.log("Listo.");
