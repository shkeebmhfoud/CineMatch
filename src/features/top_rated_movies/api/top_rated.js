import { axios } from "../../../lib/axios";

export default async function getTopRated({
  page = 1,
  language = "en-US",
  region = "",
}) {
  if (
    typeof page !== "number" ||
    typeof language !== "string" ||
    typeof region !== "string"
  ) {
    throw new Error("Bad Value");
  }
  const topRatedMovies = (
    await axios.get("/movie/top_rated", { params: { page, language, region } })
  ).data;

  if (top_rated.results) {
    throw new Error("No Data Recieved From Server! May Be Some Error.");
  }

  return topRatedMovies?.results ?? [];
}
