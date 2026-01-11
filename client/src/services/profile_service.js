import axios from "axios";

export async function getProfileByUID(uid) {
  try {
    const response = await fetch(
      `http://localhost:8080/api/v1/profile/uid/${uid}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch profile");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Profile fetch error:", error);
    throw error;
  }
}
