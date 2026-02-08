import React, { useState, useEffect } from "react";
import { getAllMovies } from "../services/api";

const MovieList = ({ onSelectMovie }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const response = await getAllMovies();

      if (Array.isArray(response.data)) {
        setMovies(response.data);
      } else {
        throw new Error("Invalid movies data");
      }

      setError(null);
    } catch (err) {
      console.error("Error fetching movies:", err);
      setError("Failed to load movies. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // 🔄 Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] bg-mesh">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
      </div>
    );
  }

  // ❌ Error state
  if (error) {
    return (
      <div className="min-h-[60vh] flex justify-center items-center bg-mesh">
        <div className="glass-premium text-white p-8 rounded-3xl border-red-500/30">
          <p className="text-xl font-bold flex items-center gap-3">
            <span className="text-3xl">⚠️</span> {error}
          </p>
          <button onClick={fetchMovies} className="mt-6 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-mesh min-h-screen pt-12 pb-20">
      {/* Movie Grid Section */}
      <section className="container-custom relative z-20">
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <h2 className="text-5xl font-black text-white tracking-tightest mb-4">NOW SHOWING</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full"></div>
        </div>

        {movies.length === 0 ? (
          <p className="text-indigo-200/40 text-center py-20 text-2xl font-black tracking-widest uppercase">No Movies Available</p>
        ) : (
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {movies.slice(0, 3).map((movie) => (
              <div
                key={movie.id}
                className="movie-card-ultimate group cursor-pointer"
                onClick={() => onSelectMovie && onSelectMovie(movie)}
              >
                {/* Poster Container */}
                <div className="relative aspect-square overflow-hidden bg-black/20">
                  {movie.imageUrl ? (
                    <img
                      src={movie.imageUrl}
                      alt={movie.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                  ) : (
                    <div className="bg-white/5 h-full flex items-center justify-center">
                      <span className="text-7xl grayscale opacity-20">🎬</span>
                    </div>
                  )}

                  {/* Cinematic Vignette */}
                  <div className="movie-poster-vignette opacity-80"></div>

                  {/* Premium Badge */}
                  <div className="absolute top-8 left-8 z-20">
                    <span className="ultimate-badge shadow-xl">
                      {movie.genre}
                    </span>
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-8 right-8 z-20">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-yellow-400 rounded-2xl shadow-2xl">
                      <span className="text-black text-[10px] font-black tracking-tighter">★ 4.9</span>
                    </div>
                  </div>

                  {/* Information Reveal Layer */}
                  <div className="ultimate-info-layer text-center">
                    <div className="mb-6 px-4">
                      <span className="text-purple-400 text-[10px] font-black uppercase tracking-widest mb-1 block">Quick Booking</span>
                      <p className="text-white/60 text-[10px] leading-relaxed line-clamp-2">
                        Premium {movie.genre} experience in immersive surround sound.
                      </p>
                    </div>
                    <button className="w-full py-4 bg-white text-black font-black text-xs rounded-2xl shadow-xl flex items-center justify-center gap-2 transform active:scale-95 transition-all hover:bg-purple-50">
                      GET TICKETS <span className="text-lg">→</span>
                    </button>
                  </div>
                </div>

                {/* Visible Info Area */}
                <div className="p-10 text-center bg-gradient-to-b from-transparent to-white/5">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-2 block">{movie.duration} Minutes</span>
                  <h3 className="text-2xl font-black text-white group-hover:text-purple-400 transition-colors line-clamp-1 mb-4">
                    {movie.title}
                  </h3>
                  <div className="flex gap-3 justify-center">
                    <span className="text-[10px] font-bold text-white/10 border border-white/5 px-3 py-1 rounded-full uppercase">Dolby Atmos</span>
                    <span className="text-[10px] font-bold text-white/10 border border-white/5 px-3 py-1 rounded-full uppercase">4K Laser</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default MovieList;
