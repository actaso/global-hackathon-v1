import admin from "firebase-admin";
import dotenv from "dotenv";

dotenv.config();

const privateKey = process.env.private_key.replace(/\\n/g, "\n");

admin.initializeApp({
  credential: admin.credential.cert({
    projectId: process.env.projectId,
    clientEmail: "firebase-adminsdk-rn3ac@instagram-d833e.iam.gserviceaccount.com",
    privateKey: privateKey,
  }),
});
export function verifyFirebaseAdmin() {
  try {
    const app = admin.app();
    console.log("🔍 Firebase project ID:", app.options.credential.projectId);
    console.log("✅ Firebase Admin is working correctly.");
  } catch (error) {
    console.error("❌ Firebase Admin is not initialized:", error.message);
  }
}
export default admin;
