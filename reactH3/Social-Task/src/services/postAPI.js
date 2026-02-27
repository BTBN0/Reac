import { api } from "./axios";

export const fetchPostsAPI = async () => {
  const response = await api.get("/posts?_limit=10"); // 10 post л татна
  return response.data;
};
