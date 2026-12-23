import { getModel } from "../config/llmModels.js";

export const routerAgent = async (state) => {
  try {
    if (state.file?.mimetype === "application/pdf") {
      return {
        ...state,
        agent: "pdfRag",
      };
    }

    if (state.file?.mimetype?.startsWith("image/")) {
      return {
        ...state,
        agent: "imageRag",
      };
    }

    const llm = getModel("router");

    const prompt = `
      You are a router agent that receives a user query
      and decides which agent is best suited to handle it.

      Available agents: chat, search, coding, pdf, ppt, image.

      Respond with only the name of the selected agent.

      User Query: ${state.prompt}
    `;

    const response = await llm.invoke(prompt);

    return {
      ...state,
      agent: response.content.trim().toLowerCase(),
    };
  } catch (e) {
    console.log("Router Agent err - ", e);
    throw e;
  }
};
