package com.moviebooking.controller;

import com.moviebooking.dto.SeatPriceInfo;
import com.moviebooking.entity.Seat;
import com.moviebooking.entity.Showtime;
import com.moviebooking.repository.SeatRepository;
import com.moviebooking.service.MovieService;
import com.moviebooking.service.PricingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/seats")
public class SeatController {

    @Autowired
    private SeatRepository seatRepository;

    @Autowired
    private MovieService movieService;

    @Autowired
    private PricingService pricingService;

    @GetMapping("/showtime/{showtimeId}")
    public ResponseEntity<List<SeatPriceInfo>> getSeatsForShowtime(
            @PathVariable Long showtimeId) {

        Showtime showtime = movieService.getShowtimeById(showtimeId);
        List<Seat> seats = seatRepository.findByShowtimeId(showtimeId);

        List<SeatPriceInfo> seatPriceInfos = seats.stream()
                .map(seat -> new SeatPriceInfo(
                        seat.getId(),
                        seat.getSeatLabel(),
                        seat.getType().toString(),
                        seat.getIsBooked(),
                        pricingService.calculateSeatPrice(showtime, seat)
                ))
                .collect(Collectors.toList());

        return ResponseEntity.ok(seatPriceInfos);
    }
}
