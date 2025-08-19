import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();
const PORT = process.env.PORT;

const app = express();
app.use(express.json());
const ai = new GoogleGenAI({});

app.post("/", async (request, response) => {
  const model = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: request.body.prompt,
  });

  return response.status(200).json(model.text);
});

app.listen(PORT, () => {
  console.log(`Server iniciado na porta ${PORT}`);
});
