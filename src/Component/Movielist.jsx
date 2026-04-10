
import MovieCard from './Moviecard';
const Movielist = ({ movies, onSelect }) => {
  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      {movies.map((movie) => (
        <MovieCard 
          key={movie.id} 
          movie={movie} 
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

export default Movielist;