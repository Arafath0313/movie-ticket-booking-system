import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Movie APIs
export const getAllMovies = () => api.get('/movies');
export const getMovieById = (id) => api.get(`/movies/${id}`);
export const getMovieShowtimes = (id) => api.get(`/movies/${id}/showtimes`);

// Seat APIs
export const getSeatsForShowtime = (showtimeId) => api.get(`/seats/showtime/${showtimeId}`);

// Booking APIs
export const createBooking = (bookingData) => api.post('/bookings', bookingData);
export const getBooking = (id) => api.get(`/bookings/${id}`);
export const getUserBookings = (email) => api.get(`/bookings/user/${email}`);
export const cancelBooking = (id) => api.delete(`/bookings/${id}`);

export default api;
