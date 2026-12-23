import fs from "fs/promises";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PDFParse } from "pdf-parse";
import { vectorStore } from "../config/vectorDb.js";
import { getModel } from "../config/llmModels.js";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { deductCredits } from "../utils/deductCredits.js";

export const pdfRagAgent = async (state) => {
  try {
    // 1. Read PDF
    const buffer = await fs.readFile(state.file.path);

    // 2. Extract PDF text
    const pdf = new PDFParse({ data: buffer });
    const result = await pdf.getText();
    const text = result.text;

    if (!text?.trim()) {
      throw new Error("No readable text found in PDF");
    }

    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });

    const docs = await splitter.createDocuments([text]);

    const collectionName = `pdf-${state.conversationId}`;
    const store = await vectorStore(docs, collectionName);

    const relevantDocs = await store.similaritySearch(state.prompt, 5);

    const 
    context = relevantDocs.map((d) => d.pageContent).join("\n\n");

    console.log("similarilty search from vectorDB ");

    const llm = getModel("pdf-rag");

    const messages = [
      new SystemMessage(`
        You are CortexAI PDF Assistant.

        Rules:
        - Answer ONLY from the uploaded PDF.
        - Never make up information.
        - If the answer is not present in the PDF, reply:
          "I couldn't find this information in the uploaded PDF."
        - Use Markdown formatting.
      `),

      new HumanMessage(`
        Context:
        ${context}

        Question:
        ${state.prompt}
      `),
    ];

    const response = await llm.invoke(messages);

    // 7. Deduct credits
    await deductCredits(state.userId, "pdf");

    return {
      ...state,
      aiResponse: response.content,
    };
  } catch (error) {
    console.error("PDF RAG Agent Error:", error);

    return {
      ...state,
      aiResponse: "Failed to analyze PDF.",
    };
  } finally {
    if (state.file?.path) {
      await fs.unlink(state.file.path).catch((err) => {
        console.error("PDF cleanup error:", err);
      });
    }
  }
};
