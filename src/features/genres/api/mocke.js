import genres from "../json/response.example.json";

export function getMovieGenres(genresArray) {
  if (!Array.isArray(genresArray)) {
    throw new TypeError("Genres must be array");
  }

  const genresData = genres.genres;

  return genresData
    ?.filter((genre) => genresArray.includes(genre?.id))
    .map((genre) => genre.name)
    .join(" / ");
}

export function getAllGenres (){
  return genres.genres;
}