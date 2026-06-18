import axios from "axios";

export const fetchNotifications = async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/posts?_limit=20"
  );

  return response.data;
};