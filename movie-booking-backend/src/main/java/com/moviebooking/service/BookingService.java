package com.moviebooking.service;

import com.moviebooking.entity.Booking;
import com.moviebooking.entity.Seat;
import com.moviebooking.entity.Showtime;
import com.moviebooking.repository.BookingRepository;
import com.moviebooking.repository.SeatRepository;
import com.moviebooking.repository.ShowtimeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;

@Service
public class BookingService {
    
    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private SeatRepository seatRepository;
    
    @Autowired
    private ShowtimeRepository showtimeRepository;
    
    @Autowired
    private PricingService pricingService;
    
    /**
     * Create a new booking
     * @param userEmail User's email
     * @param showtimeId Showtime ID
     * @param seatIds List of seat IDs to book
     * @return Created booking
     */
    @Transactional
    public Booking createBooking(String userEmail, Long showtimeId, List<Long> seatIds) {
        // Validate showtime exists
        Showtime showtime = showtimeRepository.findById(showtimeId)
                .orElseThrow(() -> new RuntimeException("Showtime not found"));
        
        // Validate and fetch seats
        List<Seat> seats = seatRepository.findAllById(seatIds);
        if (seats.size() != seatIds.size()) {
            throw new RuntimeException("One or more seats not found");
        }
        
        // Check if any seat is already booked
        for (Seat seat : seats) {
            if (seat.getIsBooked()) {
                throw new RuntimeException("Seat " + seat.getSeatLabel() + " is already booked");
            }
            if (!seat.getShowtime().getId().equals(showtimeId)) {
                throw new RuntimeException("Seat " + seat.getSeatLabel() + " does not belong to this showtime");
            }
        }
        
        // Calculate total amount
        double totalAmount = pricingService.calculateTotalPrice(showtime, seats);
        
        // Mark seats as booked
        for (Seat seat : seats) {
            seat.setIsBooked(true);
        }
        seatRepository.saveAll(seats);
        
        // Create booking
        Booking booking = new Booking();
        booking.setUserEmail(userEmail);
        booking.setShowtime(showtime);
        booking.setSeats(seats);
        booking.setTotalAmount(totalAmount);
        booking.setBookingDate(LocalDateTime.now());
        booking.setQrCodeString(generateQRCode());
        
        return bookingRepository.save(booking);
    }
    
    /**
     * Cancel/refund a booking
     * @param bookingId Booking ID to cancel
     * @return true if successful
     */
    @Transactional
    public boolean cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        // Check if showtime is more than 24 hours away
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime showtimeStart = booking.getShowtime().getStartTime();
        long hoursUntilShowtime = ChronoUnit.HOURS.between(now, showtimeStart);
        
        if (hoursUntilShowtime < 24) {
            throw new RuntimeException("Cannot cancel booking less than 24 hours before showtime");
        }
        
        // Free up the seats
        List<Seat> seats = booking.getSeats();
        for (Seat seat : seats) {
            seat.setIsBooked(false);
        }
        seatRepository.saveAll(seats);
        
        // Delete the booking
        bookingRepository.delete(booking);
        
        return true;
    }
    
    /**
     * Get booking by ID
     * @param bookingId Booking ID
     * @return Booking
     */
    public Booking getBooking(Long bookingId) {
        return bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
    }
    
    /**
     * Get all bookings for a user
     * @param userEmail User's email
     * @return List of bookings
     */
    public List<Booking> getUserBookings(String userEmail) {
        return bookingRepository.findByUserEmail(userEmail);
    }
    
    /**
     * Generate a unique QR code string
     * @return QR code string
     */
    private String generateQRCode() {
        return "BOOKING-" + UUID.randomUUID().toString().toUpperCase();
    }
}
