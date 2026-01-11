import api from "./axios_services";

export const getWorkspaceByUID = async (uid) => {
  try {
    const res = await api.get(`/workspace/uid/${uid}`);
    return res.data;
  } catch (err) {
    console.error(`Failed to get workspace ${uid}:`, err.message);
    throw err;
  }
};
