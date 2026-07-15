import axios from "axios";

const token =
  localStorage.getItem("token");

const response = await axios.post(
  "http://localhost:5000/api/analyze",
  { message },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);