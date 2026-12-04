import { SORTBY_VALUES } from "../../../config/tmdb_config";
import { axios } from "../../../lib/axios";

export default async function discoverMovies({
  with_genres = [],
  page = 1,
  vote_average = 0.0,
  primary_release_date = "",
  sortBy = "popularity.desc",
  with_watch_providers = "",
}) {
  if (
    typeof page !== "number" ||
    typeof vote_average !== "number" ||
    typeof primary_release_date !== "string" ||
    typeof sortBy !== "string" ||
    !SORTBY_VALUES.includes(sortBy) ||
    !Array.isArray(with_genres)
  ) {
    throw new TypeError("Some types should be corrected.");
  }

  const discover = (
    await axios.get("/discover/movie", {
      params: {
        page,
        with_genres: with_genres.join(","),
        with_watch_providers,
        sortBy,
        "vote_average.gte": vote_average,
        "primary_release_date.gte": primary_release_date,
      },
    })
  ).data;

  return discover?.results ?? [];
}
