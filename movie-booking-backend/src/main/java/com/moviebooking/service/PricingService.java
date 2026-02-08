package com.moviebooking.service;

import com.moviebooking.entity.Seat;
import com.moviebooking.entity.Showtime;
import org.springframework.stereotype.Service;

import java.time.LocalTime;

@Service
public class PricingService {

    private static final double PREMIUM_MULTIPLIER = 1.30; // +30% for Premium seats
    private static final double MATINEE_MULTIPLIER = 0.80; // -20% for showtimes before 4 PM
    private static final LocalTime MATINEE_CUTOFF = LocalTime.of(16, 0); // 4:00 PM

    /**
     * Calculate the price for a seat based on showtime and seat type
     * 
     * @param showtime The showtime
     * @param seat     The seat
     * @return The calculated price
     */
    public double calculateSeatPrice(Showtime showtime, Seat seat) {
        double basePrice = showtime.getBasePrice();
        double finalPrice = basePrice;

        // Apply premium seat pricing
        if (seat.getType() == Seat.SeatType.PREMIUM) {
            finalPrice *= PREMIUM_MULTIPLIER;
        }

        // Apply matinee discount (before 4:00 PM)
        LocalTime showtimeTime = showtime.getStartTime().toLocalTime();
        if (showtimeTime.isBefore(MATINEE_CUTOFF)) {
            finalPrice *= MATINEE_MULTIPLIER;
        }

        return Math.round(finalPrice * 100.0) / 100.0; // Round to 2 decimal places
    }

    /**
     * Calculate total price for multiple seats
     * 
     * @param showtime The showtime
     * @param seats    List of seats
     * @return Total price
     */
    public double calculateTotalPrice(Showtime showtime, java.util.List<Seat> seats) {
        return seats.stream()
                .mapToDouble(seat -> calculateSeatPrice(showtime, seat))
                .sum();
    }
}
