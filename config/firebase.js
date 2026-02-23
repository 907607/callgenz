import admin from "firebase-admin";
import fs from "fs";
import path from "path";

// Path to service account JSON (downloaded from Firebase Console)
const serviceAccountPath = path.resolve(
  "firebase-service-account.json"
);

const serviceAccount = JSON.parse(
  fs.readFileSync(serviceAccountPath, "utf8")
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

export default admin;