import { axios } from "../../../lib/axios";

export default async function getUpCommingMovies({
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

  const upCommingMovies = (
    await axios.get("/movie/upcoming", { params: { page, language, region } })
  ).data;

  if (!upCommingMovies.results) {
    throw new Error("No Data Recieved From Server! May Be Some Error.");
  }

  return upCommingMovies?.results ?? [];
}
