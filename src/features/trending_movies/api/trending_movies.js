import { AxiosError } from "axios";
import { axios } from "../../../lib/axios";
import toast from "react-hot-toast";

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

  try {
    const trending_movies = (
      await axios.get(`/trending/movie/${time_frame}`, {
        params: { page, language },
      })
    ).data;

    if (!trending_movies.results) {
      throw new Error("No Data Recieved From Server! May Be Some Error.");
    }

    return trending_movies?.results ?? [];
  } catch (error) {
    if (error instanceof AxiosError) {
      toast.error(error.response.data.message);
    } else {
      toast.error(error.message);
    }

    return [];
  }
}
