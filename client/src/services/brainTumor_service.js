import axios from "axios";

const brainApi = axios.create({
  baseURL: "http://127.0.0.1:8000/api/v1",
  timeout: 30000,
});

const brainTumorService = {
  detect: async (file) => {
    const formData = new FormData();
    formData.append("files", file); 

    const response = await brainApi.post("/brain-tumor/predict/detection", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  classify: async (file) => {
    const formData = new FormData();
    formData.append("files", file);

    const response = await brainApi.post("/brain-tumor/predict/classification", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  segment: async (file) => {
    const formData = new FormData();
    formData.append("files", file);

    const response = await brainApi.post("/brain-tumor/predict/segmentation", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  predictByModel: async (modelKey, file) => {
    if (!file) throw new Error("No file selected");
    
    switch (modelKey) {
      case "detection":
        return await brainTumorService.detect(file);
      case "classification":
        return await brainTumorService.classify(file);
      case "segmentation":
        return await brainTumorService.segment(file);
      default:
        throw new Error("Model not supported");
    }
  }
};

export default brainTumorService;