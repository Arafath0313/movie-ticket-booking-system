import React, { useState } from 'react';
import { createBooking } from '../services/api';
import { clearSelectedSeats } from '../utils/localStorage';

const BookingSummary = ({ movie, showtime, selectedSeats, totalAmount, onBack, onSuccess }) => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleBooking = async () => {
        if (!email || !email.includes('@')) {
            setError('Please enter a valid email address');
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const bookingData = {
                userEmail: email,
                showtimeId: showtime.id,
                seatIds: selectedSeats.map((seat) => seat.seatId),
            };

            const response = await createBooking(bookingData);

            // Clear selected seats from localStorage
            clearSelectedSeats(showtime.id);

            // Pass booking data to success handler
            onSuccess(response.data);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to create booking. Please try again.');
            console.error('Error creating booking:', err);
        } finally {
            setLoading(false);
        }
    };

    const formatDateTime = (dateTimeString) => {
        const date = new Date(dateTimeString);
        return date.toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <button
                onClick={onBack}
                className="flex items-center gap-2 mb-8 text-white/80 hover:text-white transition-all duration-300 group"
            >
                <div className="p-2 rounded-full glass group-hover:bg-white/20 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                    </svg>
                </div>
                <span className="font-semibold tracking-wide uppercase text-sm">Modify Seats</span>
            </button>

            <div className="glass rounded-[2rem] shadow-2xl overflow-hidden border border-white/10 backdrop-blur-3xl">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Left Side: Summary Info */}
                    <div className="p-8 lg:p-12 bg-white/5">
                        <h1 className="text-3xl font-black text-white mb-8 tracking-tight">Booking Summary</h1>

                        <div className="space-y-8">
                            <div className="group">
                                <span className="text-xs font-black text-white/40 uppercase tracking-[0.2em] block mb-2">Movie</span>
                                <h2 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors duration-300">{movie.title}</h2>
                                <div className="flex items-center gap-4 mt-1 text-indigo-200/60 font-medium">
                                    <span>🎭 {movie.genre}</span>
                                    <span>⏱️ {movie.duration} min</span>
                                </div>
                            </div>

                            <div>
                                <span className="text-xs font-black text-white/40 uppercase tracking-[0.2em] block mb-2">Showtime</span>
                                <div className="flex items-center gap-2 text-indigo-100 font-bold bg-white/5 py-3 px-4 rounded-2xl border border-white/5">
                                    <span>📅</span>
                                    <span>{formatDateTime(showtime.startTime)}</span>
                                </div>
                            </div>

                            <div>
                                <span className="text-xs font-black text-white/40 uppercase tracking-[0.2em] block mb-3">Selected Seats</span>
                                <div className="flex flex-wrap gap-2">
                                    {selectedSeats.map((seat) => (
                                        <div key={seat.seatId} className="flex flex-col bg-white/10 px-4 py-2 rounded-xl border border-white/10 min-w-[80px]">
                                            <span className="text-white font-black">{seat.seatLabel}</span>
                                            <span className="text-[10px] text-indigo-300 font-bold">${seat.price.toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-white/10">
                            <div className="flex justify-between items-end">
                                <div>
                                    <span className="text-xs font-black text-white/40 uppercase tracking-[0.2em] block mb-1">Grand Total</span>
                                    <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-300 to-indigo-400">
                                        ${totalAmount.toFixed(2)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Email Input & Confirmation */}
                    <div className="p-8 lg:p-12 border-t lg:border-t-0 lg:border-l border-white/10">
                        <div className="h-full flex flex-col justify-center">
                            <div className="mb-8 overflow-hidden rounded-2xl bg-indigo-600/20 p-6 border border-indigo-500/20">
                                <h3 className="text-lg font-bold text-indigo-200 mb-2">Secure Checkout</h3>
                                <p className="text-sm text-indigo-100/60 leading-relaxed">
                                    Please provide your email to receive your digital tickets and booking confirmation.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs font-black text-white/40 uppercase tracking-[0.2em] mb-3 ml-1">
                                        Email Address
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-white/30 group-focus-within:text-purple-400 transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                            </svg>
                                        </div>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="you@cinema.com"
                                            className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-medium focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:bg-white/10 transition-all placeholder:text-white/20"
                                            disabled={loading}
                                        />
                                    </div>
                                </div>

                                {error && (
                                    <div className="flex gap-3 bg-red-500/10 border border-red-500/50 p-4 rounded-2xl text-red-100 text-sm animate-shake">
                                        <span>⚠️</span>
                                        {error}
                                    </div>
                                )}

                                <button
                                    onClick={handleBooking}
                                    disabled={loading || !email}
                                    className={`
                                        w-full py-5 rounded-2xl font-black text-xl tracking-tight transition-all duration-500 group relative overflow-hidden
                                        ${loading || !email
                                            ? 'bg-white/5 text-white/20 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xl hover:shadow-purple-500/25 active:scale-95'
                                        }
                                    `}
                                >
                                    <span className="relative z-10">{loading ? 'Processing...' : 'Complete Booking'}</span>
                                    {!loading && email && (
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                                    )}
                                </button>

                                <p className="text-[10px] text-center text-white/20 uppercase font-black tracking-widest pt-4">
                                    🔒 256-bit Encrypted Transaction
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingSummary;
