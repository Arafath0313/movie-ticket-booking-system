package com.moviebooking.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SeatPriceInfo {
    private Long seatId;
    private String seatLabel;
    private String type;
    private Boolean isBooked;
    private Double price;
}
