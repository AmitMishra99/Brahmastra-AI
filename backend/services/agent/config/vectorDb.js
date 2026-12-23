import { QdrantVectorStore } from "@langchain/qdrant";
import { embeddings } from "./embeddings.js";
import dotenv from "dotenv";
dotenv.config();

export const vectorStore = async (docs, collectionName) => {
  try {
    const store = await QdrantVectorStore.fromDocuments(docs, embeddings, {
      url: process.env.QDRANT_URL,
      collectionName,
      apiKey: process.env.QDRANT_API_KEY,
    });

    return store;
  } catch (error) {
    console.error("Qdrant Vector Store Error:", error);
    throw error;
  }
};
