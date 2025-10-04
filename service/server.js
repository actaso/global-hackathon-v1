import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { verifyFirebaseAdmin } from "./utils/firebase.js";
import router from "./routes/memories.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.get("/test-server", (req, res) => {
    verifyFirebaseAdmin();
    res.send("Server is running");
});
app.use("/api/memories", router);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
