package com.moviebooking.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "seats")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Seat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "showtime_id")
    @JsonIgnoreProperties("seats")
    private Showtime showtime;

    @Column(name = "seat_label", nullable = false)
    private String seatLabel; // e.g., "A1", "B5"

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SeatType type;

    @Column(name = "is_booked", nullable = false)
    private Boolean isBooked = false;

    public enum SeatType {
        STANDARD,
        PREMIUM
    }
}
