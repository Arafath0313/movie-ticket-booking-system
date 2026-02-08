package com.moviebooking.controller;

import com.moviebooking.entity.Movie;
import com.moviebooking.entity.Showtime;
import com.moviebooking.service.MovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/movies")
@CrossOrigin(origins = "http://localhost:5174")
public class MovieController {

    @Autowired
    private MovieService movieService;

    /**
     * Get all movies
     */
    @GetMapping
    public ResponseEntity<List<Movie>> getAllMovies() {
        return ResponseEntity.ok(movieService.getAllMovies());
    }

    /**
     * Get movie by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<Movie> getMovieById(@PathVariable Long id) {
        return ResponseEntity.ok(movieService.getMovieById(id));
    }

    /**
     * Get showtimes for a movie
     */
    @GetMapping("/{id}/showtimes")
    public ResponseEntity<List<Showtime>> getMovieShowtimes(@PathVariable Long id) {
        return ResponseEntity.ok(movieService.getShowtimesByMovie(id));
    }
}
