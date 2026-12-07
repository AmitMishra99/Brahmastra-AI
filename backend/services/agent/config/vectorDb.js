import { QdrantVectorStore } from "@langchain/qdrant";
import { embeddings } from "./embeddings.js";
import dotenv from "dotenv";
dotenv.config();

export const vectorStore = async (docs, collectionName) => {
  try {
    return await QdrantVectorStore.fromExistingCollection(docs, embeddings, {
      url: process.env.QUDRANT_URL,
      collectionName,
      apiKey: process.env.QDRANT_API_KEY,
    });
  } catch {}
};
