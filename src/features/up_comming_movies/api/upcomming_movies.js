import { AxiosError } from "axios";
import { axios } from "../../../lib/axios";
import toast from "react-hot-toast";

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

  try {
    const upCommingMovies = (
      await axios.get("/movie/upcoming", {
        params: { page, language, region },
      })
    ).data;

    if (!upCommingMovies.results) {
      throw new Error("No Data Recieved From Server! May Be Some Error.");
    }

    return upCommingMovies?.results ?? [];
  } catch (error) {
    if (error instanceof AxiosError) {
      toast.error(error.response.data.message);
    } else {
      toast.error(error.message);
    }

    return [];
  }
}
