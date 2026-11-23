import axios from "axios";
import { env } from "../config/env";

const client = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  timeout: 10000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  params: {
    api_key: env.TMDB,
  },
});

export { client as axios };
