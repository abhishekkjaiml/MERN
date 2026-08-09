import express from "express";
import "dotenv/config";
import { connection, collectionName } from "./config/configdb.js";
import cors from "cors";

const PORT = process.env.PORT;
const app = express();
app.use(express.json());
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}));

app.post("/add-task", async (req, resp) => {
  const db = await connection();
  const collection = await db.collection(collectionName);
  const result = await collection.insertOne(req.body);

  if (result) {
    resp.send({ message: "new task added", suscess: true });
  } else {
    resp.send({ message: "task not added", suscess: false });
  }
});

app.get("/task", async (req, resp) => {
  const db = await connection();
  const collection = await db.collection(collectionName);
  const result = await collection.find().toArray();

  if (result) {
    resp.send({ message: "task list fatched", success: true, result });
  } else {
    resp.send({ message: "error try after sometime", success: false });
  }
});

// Test
app.get("/", (req, resp) => {
  resp.send("Server Started");
});

app.listen(PORT);
