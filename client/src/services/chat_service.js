import api from "./axios_service";

export const sendMessage = async ({ conversationId, type, content, uid, file }) => {
  try {
    if (type === "text") {
      await api.post("/chat/bot/send", {
        type: "text",
        content,
        user: uid,
        sessionId: conversationId,
      });
      return { status: "ok" };
    }

    if (type === "pdf") {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", "pdf");
      formData.append("user", uid);
      formData.append("sessionId", conversationId);

      await api.post("/chat/bot/send", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return { status: "ok" };
    }

    if (type === "image") {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("user", uid);
      
      const res = await api.post(
        "http://127.0.0.1:8000/api/v1/brain-tumor/predict/detection",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      return { status: "ok", data: res.data };
    }

    return { status: "error", message: "Unsupported type" };
  } catch (error) {
    console.error("sendMessage error:", error);
    return { status: "error", message: error.message };
  }
};
