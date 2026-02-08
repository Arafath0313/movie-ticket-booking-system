import React, { useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

const BookingConfirmation = ({ booking, onNewBooking }) => {
    // Add a class to the body during mount for print targeting
    useEffect(() => {
        document.body.classList.add('on-confirmation-view');
        return () => document.body.classList.remove('on-confirmation-view');
    }, []);

    if (!booking) return (
        <div className="min-h-screen flex items-center justify-center text-white">
            <div className="text-center p-8 glass rounded-3xl">
                <h2 className="text-2xl font-bold mb-4">No Booking Found</h2>
                <button onClick={onNewBooking} className="btn-premium px-8 py-3 rounded-xl">Go Home</button>
            </div>
        </div>
    );

    const formatDateTime = (dateTimeString) => {
        try {
            const date = new Date(dateTimeString);
            if (isNaN(date.getTime())) return 'TBA';
            return date.toLocaleString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        } catch (e) {
            return 'Date Error';
        }
    };

    const totalAmount = Number(booking.totalAmount) || 0;
    const seatCount = booking.seats?.length || 0;
    const movieTitle = booking.showtime?.movie?.title || 'Unknown Movie';
    const startTime = booking.showtime?.startTime || '';
    const genre = booking.showtime?.movie?.genre || 'Cinema';
    const duration = booking.showtime?.movie?.duration || 0;
    const qrCode = booking.qrCodeString || 'CINEMA-GATE-PASS';
    const userEmail = booking.userEmail || 'customer@example.com';
    const bookingId = booking.id || 'N/A';

    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl animate-fade-in print-ticket">
            {/* Screen View: Success Header (Hidden in Print) */}
            <div className="text-center mb-12 success-icon print:hidden">
                <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-emerald-500/20 text-emerald-400 mb-6 shadow-[0_0_50px_rgba(16,185,129,0.3)] border border-emerald-500/30">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h1 className="text-4xl font-black text-white mb-3 tracking-tight">Booking Confirmed!</h1>
                <p className="text-indigo-200/60 font-medium">Your cinematic journey is secured. See you at the movies!</p>
            </div>

            {/* Ticket Card */}
            <div className="relative">
                <div className="ticket-container glass rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 backdrop-blur-3xl print:border-black print:rounded-2xl print:bg-white print:backdrop-blur-none print:shadow-none">
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        {/* Information Section (Main Pass) */}
                        <div className="ticket-main md:col-span-2 p-8 md:p-12">
                            <div className="flex justify-between items-start mb-10">
                                <div>
                                    <span className="ticket-label text-[10px] font-black text-white/40 uppercase tracking-[0.3em] block mb-2">Movie Pass</span>
                                    <h2 className="ticket-title text-3xl font-black text-white tracking-tight">{movieTitle}</h2>
                                </div>
                                <div className="text-right">
                                    <span className="ticket-label text-[10px] font-black text-white/40 uppercase tracking-[0.3em] block mb-1">Pass ID</span>
                                    <span className="ticket-value text-sm font-black text-purple-400 font-mono tracking-tighter print:text-black">#{bookingId}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-8 mb-10">
                                <div>
                                    <span className="ticket-label text-[10px] font-black text-white/40 uppercase tracking-[0.3em] block mb-2">Showtime</span>
                                    <p className="ticket-value text-sm font-bold text-white leading-tight">
                                        {formatDateTime(startTime)}
                                    </p>
                                </div>
                                <div>
                                    <span className="ticket-label text-[10px] font-black text-white/40 uppercase tracking-[0.3em] block mb-2">Genre & Duration</span>
                                    <p className="ticket-value text-sm font-bold text-white">
                                        {genre} • {duration}m
                                    </p>
                                </div>
                            </div>

                            <div className="mb-10">
                                <span className="ticket-label text-[10px] font-black text-white/40 uppercase tracking-[0.3em] block mb-3">Allocated Seats</span>
                                <div className="flex flex-wrap gap-2">
                                    {booking.seats?.map((seat) => (
                                        <div key={seat.id} className="seat-tag px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-white font-black text-sm">
                                            {seat.seatLabel}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="total-box pt-8 border-t border-white/10 flex items-center justify-between">
                                <div>
                                    <span className="ticket-label text-[10px] font-black text-white/40 uppercase tracking-[0.3em] block mb-1">Admit</span>
                                    <span className="ticket-value text-lg font-black text-white uppercase tracking-wider">{seatCount} Person{seatCount !== 1 ? 's' : ''}</span>
                                </div>
                                <div className="text-right">
                                    <span className="ticket-label text-[10px] font-black text-white/40 uppercase tracking-[0.2em] block mb-1">Total Paid</span>
                                    <span className="total-price text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 print:text-black print:bg-none">${totalAmount.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Gate Stub (QR Section) */}
                        <div className="ticket-stub relative border-t md:border-t-0 md:border-l border-dashed border-white/20 flex flex-col items-center justify-center p-8 bg-white/5 print:border-black print:bg-white">
                            <div className="text-center relative z-10 w-full flex flex-col items-center">
                                <div className="bg-white p-4 rounded-2xl shadow-2xl mb-6 inline-block qr-container">
                                    <QRCodeCanvas
                                        value={qrCode}
                                        size={140}
                                        level="H"
                                        includeMargin={false}
                                    />
                                </div>
                                <span className="ticket-label text-[10px] font-black text-white/30 uppercase tracking-[0.4em] block mb-2">Gate Scan</span>
                                <div className="font-mono text-[10px] text-white/40 tracking-widest bg-black/30 py-1 px-4 rounded-full border border-white/5 print:text-black print:bg-transparent print:border-black">
                                    {qrCode.length > 20 ? qrCode.substring(0, 20) + '...' : qrCode}
                                </div>
                                <div className="mt-8 hidden print:block">
                                    <p className="ticket-label text-[8px]">Keep this stub for entry</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Instruction Highlights */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 instruction-highlights print:hidden">
                <div className="glass p-6 rounded-3xl border border-white/5 flex items-start gap-4">
                    <span className="text-2xl">📱</span>
                    <div>
                        <h4 className="text-white font-bold mb-1 text-sm">Digital Admission</h4>
                        <p className="text-[10px] text-indigo-100/60 leading-relaxed">Present this QR code on your device for direct admission.</p>
                    </div>
                </div>
                <div className="glass p-6 rounded-3xl border border-white/5 flex items-start gap-4">
                    <span className="text-2xl">📧</span>
                    <div>
                        <h4 className="text-white font-bold mb-1 text-sm">Stay Confirmed</h4>
                        <p className="text-[10px] text-indigo-100/60 leading-relaxed">A digital copy has been sent to {userEmail}.</p>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-12 flex flex-col md:flex-row gap-4 print:hidden">
                <button
                    onClick={onNewBooking}
                    className="flex-1 py-5 rounded-2xl bg-white/10 text-white font-black text-lg tracking-tight hover:bg-white/20 transition-all duration-300 active:scale-95"
                >
                    Book New
                </button>
                <button
                    onClick={() => {
                        window.scrollTo(0, 0);
                        setTimeout(() => window.print(), 200);
                    }}
                    className="flex-1 py-5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-lg tracking-tight shadow-xl hover:shadow-purple-500/25 transition-all duration-300 active:scale-95 flex items-center justify-center gap-3"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Print Ticket
                </button>
            </div>

            {/* Hidden Print Footer */}
            <div className="print-footer">
                <div className="mt-20 border-t-2 border-dashed border-black pt-10">
                    <p className="text-lg font-black mb-2">CINEMA ELITE OFFICIAL PASS</p>
                    <p>This ticket is valid only for the specified showtime and location. Please arrive 15 minutes early. No refunds after showtime begins. Thank you for choosing Cinema Elite!</p>
                </div>
            </div>
        </div>
    );
};

export default BookingConfirmation;
