const MovieDetails = ({ movie, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center">
      <div className="bg-white p-5 rounded w-[400px] relative">
        
        <button
          onClick={onClose}
          className="absolute top-2 right-2"
        >
        X
        </button>

        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <h2 className="text-xl font-bold">{movie.title}</h2>
        <p>{movie.overview}</p>
        <p>⭐ {movie.vote_average}</p>
      </div>
    </div>
  );
};

export default MovieDetails;