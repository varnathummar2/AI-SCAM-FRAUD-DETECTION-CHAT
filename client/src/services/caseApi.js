import axios from "axios";

export const getCases = async () => {
  const token =
    localStorage.getItem("token");

  return axios.get(
    "http://localhost:5000/api/analyze/history",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};