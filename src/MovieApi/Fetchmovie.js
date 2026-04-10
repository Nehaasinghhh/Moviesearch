const API_KEY = "3cae15d7501d639dc8d1be5d7cb115cc";

export const fetchMovies = async (search, page) => {
  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?query=${search}&page=${page}&api_key=${API_KEY}`
  );

  const data = await res.json();
  return data;
};