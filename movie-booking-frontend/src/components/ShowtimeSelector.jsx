import React, { useState, useEffect } from 'react';
import { getMovieShowtimes } from '../services/api';

const ShowtimeSelector = ({ movie, onSelectShowtime, onBack }) => {
    const [showtimes, setShowtimes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchShowtimes();
    }, [movie.id]);

    const fetchShowtimes = async () => {
        try {
            setLoading(true);
            const response = await getMovieShowtimes(movie.id);
            setShowtimes(response.data);
            setError(null);
        } catch (err) {
            setError('Failed to load showtimes. Please try again.');
            console.error('Error fetching showtimes:', err);
        } finally {
            setLoading(false);
        }
    };

    const formatDateTime = (dateTimeString) => {
        const date = new Date(dateTimeString);
        return {
            date: date.toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
            }),
            time: date.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
            })
        };
    };

    const isMatinee = (dateTimeString) => {
        const date = new Date(dateTimeString);
        return date.getHours() < 16; // Before 4 PM
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="bg-red-500 text-white p-4 rounded-lg">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <button
                onClick={onBack}
                className="flex items-center gap-2 mb-8 text-white/80 hover:text-white transition-all duration-300 group"
            >
                <div className="p-2 rounded-full glass group-hover:bg-white/20 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                    </svg>
                </div>
                <span className="font-semibold tracking-wide uppercase text-sm">Back to Movies</span>
            </button>

            <div className="glass rounded-3xl p-8 mb-12 flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                    <h1 className="text-4xl font-black text-white mb-3 tracking-tight">{movie.title}</h1>
                    <div className="flex items-center gap-6 text-indigo-200">
                        <span className="flex items-center gap-2">
                            <span className="text-lg opacity-70">🎭</span> {movie.genre}
                        </span>
                        <span className="flex items-center gap-2">
                            <span className="text-lg opacity-70">⏱️</span> {movie.duration} min
                        </span>
                    </div>
                </div>
                <div className="mt-6 md:mt-0 relative z-10">
                    <span className="px-5 py-2 rounded-full bg-white/10 border border-white/20 text-white font-bold backdrop-blur-md">
                        Standard Admission
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-4 mb-8">
                <div className="h-8 w-1.5 bg-purple-500 rounded-full"></div>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">Select Showtime</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {showtimes.map((showtime) => {
                    const { date, time } = formatDateTime(showtime.startTime);
                    const matinee = isMatinee(showtime.startTime);

                    return (
                        <div
                            key={showtime.id}
                            className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 cursor-pointer transition-all duration-500 hover:scale-[1.03] hover:bg-white/10 hover:border-purple-500/50 hover:shadow-[0_20px_50px_rgba(139,92,246,0.3)]"
                            onClick={() => onSelectShowtime(showtime)}
                        >
                            {matinee && (
                                <div className="absolute -top-3 -right-3 bg-gradient-to-br from-yellow-400 to-orange-500 text-white text-xs font-black px-4 py-1.5 rounded-full shadow-lg transform rotate-6 group-hover:rotate-0 transition-transform duration-300">
                                    20% OFF
                                </div>
                            )}
                            <div className="text-left space-y-4">
                                <div className="flex items-center gap-2 text-indigo-300 font-medium">
                                    <span>📅</span>
                                    <span>{date}</span>
                                </div>
                                <div className="text-4xl font-black text-white group-hover:text-purple-400 transition-colors duration-300">
                                    {time}
                                </div>
                                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                                    <div className="text-indigo-200">
                                        <span className="text-xs uppercase font-bold tracking-widest opacity-60 block">Price</span>
                                        <span className="text-lg font-bold">${showtime.basePrice.toFixed(2)}</span>
                                    </div>
                                    <button className="h-10 w-10 flex items-center justify-center rounded-full bg-purple-600/20 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                                {matinee && (
                                    <div className="text-sm text-yellow-500 font-bold flex items-center gap-1">
                                        ✨ Matinee Discount Applied
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ShowtimeSelector;
