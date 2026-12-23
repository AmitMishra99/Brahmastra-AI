import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { getModel } from "../config/llmModels.js";
import fs from "fs/promises";
import { deductCredits } from "../utils/deductCredits.js";

export const imageRagAgent = async (state) => {
  try {
    const llm = getModel("imageRag");
    // Read uploaded image
    const imageBuffer = await fs.readFile(state.file.path);
    const base64Img = imageBuffer.toString("base64");

    const messages = [
      new SystemMessage(`
    You are Brahmastra image analyzer Agent.
    Analyze the uploaded image and answer the user's question.
    Extract text, explain charts and tables, and avoid hallucinations.
  `),

      new HumanMessage({
        content: [
          {
            type: "text",
            text: state.prompt || "Analyze this image.",
          },
          {
            type: "image_url",
            image_url: {
              url: `data:${state.file.mimetype};base64,${base64Img}`,
            },
          },
        ],
      }),
    ];

    const response = await llm.invoke(messages);

    await deductCredits(state.userId, "image");

    return {
      ...state,
      aiResponse: response.content,
    };
  } catch (error) {
    console.error("ImageRag Agent Error:", error);

    return {
      ...state,
      aiResponse: "Failed to analyze image.",
    };
  } finally {
    if (state.file?.path) {
      await fs.unlink(state.file.path).catch((err) => {
        console.error("File cleanup error:", err);
      });
    }
  }
};
