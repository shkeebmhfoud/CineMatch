import { axios } from "../../../lib/axios";

export default async function getGenres() {
  const genresData = (await axios.get("/genre/movie/list")).data;

  return genresData?.genres ?? [];
}
