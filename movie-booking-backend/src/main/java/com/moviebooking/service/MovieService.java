package com.moviebooking.service;

import com.moviebooking.entity.Movie;
import com.moviebooking.entity.Showtime;
import com.moviebooking.repository.MovieRepository;
import com.moviebooking.repository.ShowtimeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MovieService {
    
    @Autowired
    private MovieRepository movieRepository;
    
    @Autowired
    private ShowtimeRepository showtimeRepository;
    
    /**
     * Get all movies
     * @return List of all movies
     */
    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }
    
    /**
     * Get movie by ID
     * @param id Movie ID
     * @return Movie
     */
    public Movie getMovieById(Long id) {
        return movieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Movie not found"));
    }
    
    /**
     * Get showtimes for a movie
     * @param movieId Movie ID
     * @return List of showtimes
     */
    public List<Showtime> getShowtimesByMovie(Long movieId) {
        return showtimeRepository.findByMovieId(movieId);
    }
    
    /**
     * Get showtime by ID
     * @param id Showtime ID
     * @return Showtime
     */
    public Showtime getShowtimeById(Long id) {
        return showtimeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Showtime not found"));
    }
}
