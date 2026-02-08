// Save selected seats to localStorage
export const saveSelectedSeats = (showtimeId, seatIds) => {
    const key = `selectedSeats_${showtimeId}`;
    localStorage.setItem(key, JSON.stringify(seatIds));
};

// Get selected seats from localStorage
export const getSelectedSeats = (showtimeId) => {
    const key = `selectedSeats_${showtimeId}`;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
};

// Clear selected seats from localStorage
export const clearSelectedSeats = (showtimeId) => {
    const key = `selectedSeats_${showtimeId}`;
    localStorage.removeItem(key);
};

// Save booking info
export const saveBookingInfo = (bookingId, bookingData) => {
    const key = `booking_${bookingId}`;
    localStorage.setItem(key, JSON.stringify(bookingData));
};

// Get booking info
export const getBookingInfo = (bookingId) => {
    const key = `booking_${bookingId}`;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
};
