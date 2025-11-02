import axios from "axios";

const BASE_URL = "https://blog-swipe-backend.vercel.app/"; // Replace with your API base URL

export const getBlogsRepo = async () => {
  try {
    const response = await axios.get(`${BASE_URL}getAllBlogs`);
    if (response.status === 200) {
      return { success: true, data: response.data };
    } else {
      return { success: false, message: "Unexpected response" };
    }
  } catch (error) {
    if (error.message.includes("Network Error")) {
      return { success: false, message: "No internet connection. Please try again." };
    }
    return { success: false, message: error.message };
  }
};
