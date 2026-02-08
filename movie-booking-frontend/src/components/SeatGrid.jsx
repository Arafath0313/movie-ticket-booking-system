import React, { useState, useEffect } from 'react';
import { getSeatsForShowtime } from '../services/api';
import { saveSelectedSeats, getSelectedSeats } from '../utils/localStorage';

const SeatGrid = ({ showtime, onContinue, onBack }) => {
    const [seats, setSeats] = useState([]);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchSeats();
        // Load previously selected seats from localStorage
        const savedSeats = getSelectedSeats(showtime.id);
        setSelectedSeats(savedSeats);
    }, [showtime.id]);

    // Save selected seats to localStorage whenever they change
    useEffect(() => {
        saveSelectedSeats(showtime.id, selectedSeats);
    }, [selectedSeats, showtime.id]);

    const fetchSeats = async () => {
        try {
            setLoading(true);
            const response = await getSeatsForShowtime(showtime.id);
            setSeats(response.data);
            setError(null);
        } catch (err) {
            setError('Failed to load seats. Please try again.');
            console.error('Error fetching seats:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSeatClick = (seat) => {
        if (seat.isBooked) return;

        setSelectedSeats((prev) => {
            if (prev.includes(seat.seatId)) {
                return prev.filter((id) => id !== seat.seatId);
            } else {
                return [...prev, seat.seatId];
            }
        });
    };

    const getSeatClass = (seat) => {
        let classes = 'seat w-12 h-12 rounded-lg flex items-center justify-center text-white font-semibold text-sm ';

        if (seat.isBooked) {
            classes += 'booked ';
        } else if (selectedSeats.includes(seat.seatId)) {
            classes += 'selected ';
        } else {
            classes += 'available ';
        }

        if (seat.type === 'PREMIUM') {
            classes += 'premium ';
        }

        return classes;
    };

    const getSelectedSeatsData = () => {
        return seats.filter((seat) => selectedSeats.includes(seat.seatId));
    };

    const calculateTotal = () => {
        return getSelectedSeatsData().reduce((sum, seat) => sum + seat.price, 0);
    };

    // Organize seats by row
    const organizeSeats = () => {
        const rows = {};
        seats.forEach((seat) => {
            const row = seat.seatLabel.charAt(0);
            if (!rows[row]) {
                rows[row] = [];
            }
            rows[row].push(seat);
        });
        return rows;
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

    const seatRows = organizeSeats();
    const rowKeys = Object.keys(seatRows).sort();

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
                <span className="font-semibold tracking-wide uppercase text-sm">Back to Showtimes</span>
            </button>

            <div className="glass rounded-3xl p-4 md:p-8 mb-8 shadow-2xl relative overflow-hidden backdrop-blur-2xl border border-white/10">
                <div className="max-w-4xl mx-auto">
                    <div className="flex flex-col items-center mb-16">
                        <h1 className="text-3xl font-black text-white mb-8 tracking-tight">Choose Your Experience</h1>

                        {/* Legend */}
                        <div className="flex flex-wrap items-center justify-center gap-6 mb-12 bg-black/20 p-4 rounded-2xl border border-white/5">
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-md bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/20"></div>
                                <span className="text-xs font-bold text-emerald-100/70 tracking-wider">AVAILABLE</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-500/20"></div>
                                <span className="text-xs font-bold text-blue-100/70 tracking-wider">SELECTED</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-md bg-zinc-700"></div>
                                <span className="text-xs font-bold text-zinc-500 tracking-wider">BOOKED</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-md border-2 border-yellow-400/50 bg-emerald-500/20"></div>
                                <span className="text-xs font-bold text-yellow-100/70 tracking-wider">PREMIUM</span>
                            </div>
                        </div>

                        {/* Screen */}
                        <div className="relative w-full max-w-2xl mb-24 perspective-1000">
                            <div className="h-2 w-full bg-gradient-to-r from-transparent via-blue-400 to-transparent blur-md absolute -top-4"></div>
                            <div className="cinema-screen h-12 w-full bg-gradient-to-b from-blue-100/20 to-transparent rounded-[50%] flex items-center justify-center border-t-2 border-blue-400/30">
                                <span className="text-[10px] font-black tracking-[0.5em] text-blue-300 opacity-50 uppercase">Cinema Screen</span>
                            </div>
                        </div>

                        {/* Seat Grid */}
                        <div className="flex flex-col items-center gap-5 scale-90 md:scale-100 overflow-x-auto pb-4 w-full">
                            {rowKeys.map((row) => (
                                <div key={row} className="flex items-center gap-4">
                                    <span className="w-6 text-center font-black text-white/30 text-xs">{row}</span>
                                    <div className="flex gap-3">
                                        {seatRows[row].map((seat) => (
                                            <div
                                                key={seat.seatId}
                                                className={`
                                                    ${getSeatClass(seat)}
                                                    w-8 h-8 md:w-10 md:h-10 text-[10px] md:text-xs rounded-lg
                                                    transition-all duration-300 transform
                                                    ${!seat.isBooked && 'hover:-translate-y-1 hover:brightness-125'}
                                                `}
                                                onClick={() => handleSeatClick(seat)}
                                                title={`${seat.seatLabel} - $${seat.price.toFixed(2)}`}
                                            >
                                                {seat.seatLabel.substring(1)}
                                            </div>
                                        ))}
                                    </div>
                                    <span className="w-6 text-center font-black text-white/30 text-xs">{row}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Footer Summary */}
                    {selectedSeats.length > 0 && (
                        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 animate-fade-in">
                            <div>
                                <h3 className="text-xs font-black text-white/40 uppercase tracking-widest mb-3">Selected Experience</h3>
                                <div className="flex flex-wrap gap-2">
                                    {getSelectedSeatsData().map((seat) => (
                                        <span
                                            key={seat.seatId}
                                            className="px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-white font-bold text-xs backdrop-blur-md"
                                        >
                                            {seat.seatLabel}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="text-center md:text-right">
                                <span className="text-xs font-black text-white/40 uppercase tracking-widest block mb-1">Total Payable</span>
                                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-400">
                                    ${calculateTotal().toFixed(2)}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <button
                onClick={() => onContinue(getSelectedSeatsData(), calculateTotal())}
                disabled={selectedSeats.length === 0}
                className={`
                    w-full py-5 rounded-3xl font-black text-xl tracking-tight transition-all duration-500
                    ${selectedSeats.length === 0
                        ? 'bg-white/5 text-white/20 cursor-not-allowed grayscale'
                        : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_20px_50px_rgba(37,99,235,0.4)] hover:scale-[1.02] active:scale-95'
                    }
                `}
            >
                {selectedSeats.length === 0
                    ? 'Pick Your Seats'
                    : `Reserve ${selectedSeats.length} Selected Seat${selectedSeats.length !== 1 ? 's' : ''}`
                }
            </button>
        </div>
    );
};

export default SeatGrid;
