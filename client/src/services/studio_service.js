import axios from "axios";

export async function getStudiosByWorkspaceUID(uid) {
  try {
    const response = await axios.get(
      `http://localhost:8080/api/v1/studios/${uid}/studios`
    );
    const studiosObj = response.data.studios || {};
    const studiosArray = Object.keys(studiosObj).map((key) => ({
      id: key,
      ...studiosObj[key],
    }));
    return {
      studios: studiosArray,
      studioCount: response.data.studioCount || studiosArray.length,
      recentActivity: response.data.recentActivity || [],
    };
  } catch (err) {
    console.error("Failed to fetch studios:", err);
    return { studios: [], studioCount: 0, recentActivity: [] };
  }
}
