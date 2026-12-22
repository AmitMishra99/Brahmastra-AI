import api from "../utils/axios";

export const createMessage = async (formData) => {
  try {
    const data = await api.post("/api/agent/chat", formData);
    return data.data;
  } catch (error) {
    console.log("send Message error -", error);
  }
};
