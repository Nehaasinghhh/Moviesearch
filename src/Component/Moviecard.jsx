const MovieCard = ({ movie, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(movie)}
      className="border p-2 cursor-pointer hover:scale-105 transition"
    >
      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "https://via.placeholder.com/200"
        }
        alt={movie.title}
      />

      <h2 className="font-bold">{movie.title}</h2>
      <p>{movie.release_date}</p>
      <p> Rating {movie.vote_average}</p>
    </div>
  );
};

export default MovieCard;