package com.moviebooking.config;

import com.moviebooking.entity.Movie;
import com.moviebooking.entity.Seat;
import com.moviebooking.entity.Showtime;
import com.moviebooking.repository.MovieRepository;
import com.moviebooking.repository.SeatRepository;
import com.moviebooking.repository.ShowtimeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private ShowtimeRepository showtimeRepository;

    @Autowired
    private SeatRepository seatRepository;

    @Override
    public void run(String... args) throws Exception {
        // Check if data already exists
        if (movieRepository.count() > 0) {
            return;
        }

        // Create sample movies
        Movie movie1 = new Movie();
        movie1.setTitle("Avengers: Endgame");
        movie1.setGenre("Action");
        movie1.setDuration(181);
        movie1.setImageUrl(
                "https://image.tmdb.org/t/p/original/or06vS3STuS5jORoueEk0STTCrO.jpg");
        movieRepository.save(movie1);

        Movie movie2 = new Movie();
        movie2.setTitle("Inception");
        movie2.setGenre("Sci-Fi");
        movie2.setDuration(148);
        movie2.setImageUrl(
                "https://image.tmdb.org/t/p/original/edv5CZvR0rEkS9Q6DTivU9M5PTt.jpg");
        movieRepository.save(movie2);

        Movie movie3 = new Movie();
        movie3.setTitle("The Dark Knight");
        movie3.setGenre("Action");
        movie3.setDuration(152);
        movie3.setImageUrl(
                "https://image.tmdb.org/t/p/original/qJ2tW6WMUDp9s1vmsTu9X3qUvS4.jpg");
        movieRepository.save(movie3);

        // Create showtimes for each movie
        createShowtimesForMovie(movie1);
        createShowtimesForMovie(movie2);
        createShowtimesForMovie(movie3);
    }

    private void createShowtimesForMovie(Movie movie) {
        // Morning showtime (before 4 PM - gets discount)
        Showtime morningShow = new Showtime();
        morningShow.setMovie(movie);
        morningShow.setStartTime(LocalDateTime.now().plusDays(2).withHour(11).withMinute(0));
        morningShow.setBasePrice(10.0);
        showtimeRepository.save(morningShow);
        createSeatsForShowtime(morningShow);

        // Afternoon showtime (before 4 PM - gets discount)
        Showtime afternoonShow = new Showtime();
        afternoonShow.setMovie(movie);
        afternoonShow.setStartTime(LocalDateTime.now().plusDays(2).withHour(14).withMinute(30));
        afternoonShow.setBasePrice(10.0);
        showtimeRepository.save(afternoonShow);
        createSeatsForShowtime(afternoonShow);

        // Evening showtime (after 4 PM - no discount)
        Showtime eveningShow = new Showtime();
        eveningShow.setMovie(movie);
        eveningShow.setStartTime(LocalDateTime.now().plusDays(2).withHour(18).withMinute(0));
        eveningShow.setBasePrice(10.0);
        showtimeRepository.save(eveningShow);
        createSeatsForShowtime(eveningShow);

        // Night showtime (after 4 PM - no discount)
        Showtime nightShow = new Showtime();
        nightShow.setMovie(movie);
        nightShow.setStartTime(LocalDateTime.now().plusDays(3).withHour(21).withMinute(0));
        nightShow.setBasePrice(10.0);
        showtimeRepository.save(nightShow);
        createSeatsForShowtime(nightShow);
    }

    private void createSeatsForShowtime(Showtime showtime) {
        List<Seat> seats = new ArrayList<>();
        String[] rows = { "A", "B", "C", "D", "E", "F", "G", "H" };
        int seatsPerRow = 10;

        for (String row : rows) {
            for (int i = 1; i <= seatsPerRow; i++) {
                Seat seat = new Seat();
                seat.setShowtime(showtime);
                seat.setSeatLabel(row + i);

                // First 2 rows are premium
                if (row.equals("A") || row.equals("B")) {
                    seat.setType(Seat.SeatType.PREMIUM);
                } else {
                    seat.setType(Seat.SeatType.STANDARD);
                }

                seat.setIsBooked(false);
                seats.add(seat);
            }
        }

        seatRepository.saveAll(seats);
    }
}
