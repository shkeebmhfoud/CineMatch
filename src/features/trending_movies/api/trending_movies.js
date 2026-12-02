import { axios } from "../../../lib/axios";

export default async function getTrendingMovies({
  page = 1,
  language = "en",
  time_frame = "day",
}) {
  if (
    typeof page !== "number" ||
    typeof language !== "string" ||
    typeof time_frame !== "string" ||
    !["day", "week", "month"].includes(time_frame)
  ) {
    throw new Error("Bad Value");
  }

  const trending_movies = (
    await axios.get(`/trending/movie/${time_frame}`, {
      params: { page, language, time_frame },
    })
  ).data;

  if (!trending_movies.results) {
    throw new Error("No Data Recieved From Server! May Be Some Error.");
  }

  return trending_movies?.results ?? [];
}
