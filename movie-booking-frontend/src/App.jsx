import React, { useState } from 'react';
import MovieList from './components/MovieList';
import ShowtimeSelector from './components/ShowtimeSelector';
import SeatGrid from './components/SeatGrid';
import BookingSummary from './components/BookingSummary';
import BookingConfirmation from './components/BookingConfirmation';
import './index.css';

function App() {
    const [step, setStep] = useState('movies'); // movies, showtimes, seats, summary, confirmation
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [selectedShowtime, setSelectedShowtime] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [totalAmount, setTotalAmount] = useState(0);
    const [booking, setBooking] = useState(null);

    const handleSelectMovie = (movie) => {
        setSelectedMovie(movie);
        setStep('showtimes');
        window.scrollTo(0, 0);
    };

    const handleSelectShowtime = (showtime) => {
        setSelectedShowtime(showtime);
        setStep('seats');
        window.scrollTo(0, 0);
    };

    const handleContinueToBooking = (seats, total) => {
        setSelectedSeats(seats);
        setTotalAmount(total);
        setStep('summary');
        window.scrollTo(0, 0);
    };

    const handleBookingSuccess = (bookingData) => {
        setBooking(bookingData);
        setStep('confirmation');
        window.scrollTo(0, 0);
    };

    const handleNewBooking = () => {
        setStep('movies');
        setSelectedMovie(null);
        setSelectedShowtime(null);
        setSelectedSeats([]);
        setTotalAmount(0);
        setBooking(null);
        window.scrollTo(0, 0);
    };

    return (
        <div className={`min-h-screen bg-mesh flex flex-col ${step === 'confirmation' ? 'is-confirmation-page' : ''}`}>
            {/* Professional Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
                <div className="container-custom h-20 flex items-center justify-between">
                    <div
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={handleNewBooking}
                    >
                        <div className="h-10 w-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                            <span className="text-xl">🎬</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-black tracking-tighter text-white leading-none">CINEMA<span className="text-purple-500">ELITE</span></span>
                            <span className="text-[10px] font-bold text-white/40 tracking-[0.2em] uppercase">Movies & Theaters</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleNewBooking}
                            className="px-6 py-2.5 bg-white text-black text-xs font-black rounded-full hover:bg-purple-50 transition-all"
                        >
                            BOOK NOW
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="flex-grow pt-20">
                {step === 'movies' && (
                    <MovieList onSelectMovie={handleSelectMovie} />
                )}

                {step === 'showtimes' && (
                    <ShowtimeSelector
                        movie={selectedMovie}
                        onSelectShowtime={handleSelectShowtime}
                        onBack={() => setStep('movies')}
                    />
                )}

                {step === 'seats' && (
                    <SeatGrid
                        showtime={selectedShowtime}
                        onContinue={handleContinueToBooking}
                        onBack={() => setStep('showtimes')}
                    />
                )}

                {step === 'summary' && (
                    <BookingSummary
                        movie={selectedMovie}
                        showtime={selectedShowtime}
                        selectedSeats={selectedSeats}
                        totalAmount={totalAmount}
                        onBack={() => setStep('seats')}
                        onSuccess={handleBookingSuccess}
                    />
                )}

                {step === 'confirmation' && (
                    <BookingConfirmation
                        booking={booking}
                        onNewBooking={handleNewBooking}
                    />
                )}
            </main>
        </div>
    );
}

export default App;
