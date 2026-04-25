package com.ev.evstation.service;


import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ev.evstation.Repository.BookingRepository;
import com.ev.evstation.Repository.StationRepository;
import com.ev.evstation.Repository.UserRepository;
import com.ev.evstation.dto.BookingRequest;
import com.ev.evstation.dto.BookingResponse;
import com.ev.evstation.entity.Booking;
import com.ev.evstation.entity.Station;
import com.ev.evstation.entity.User;
//import com.ev.evstation.Repository.epository.StationRepository;
//import com.ev.evstation.Repository.epository.UserRepository;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StationRepository stationRepository;

    public BookingResponse createBooking(BookingRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Station station = stationRepository.findById(request.getStationId())
                .orElseThrow(() -> new RuntimeException("Station not found"));

        LocalDate bookingDate = LocalDate.parse(request.getBookingDate());
        LocalTime startTime = LocalTime.parse(request.getStartTime());
        LocalTime endTime = LocalTime.parse(request.getEndTime());

        if (bookingDate.isBefore(LocalDate.now())) {
            throw new RuntimeException("Past date booking is not allowed");
        }

        if (!endTime.isAfter(startTime)) {
            throw new RuntimeException("End time must be after start time");
        }

        // basic slot conflict check
        List<Booking> existingBookings =
                bookingRepository.findByStationIdAndBookingDateAndStatusNot(
                        station.getId(), bookingDate, "Cancelled"
                );

        for (Booking existing : existingBookings) {
            boolean overlap =
                    startTime.isBefore(existing.getEndTime()) &&
                    endTime.isAfter(existing.getStartTime());

            if (overlap) {
                throw new RuntimeException("Selected slot is already booked");
            }
        }

        double durationInMinutes = Duration.between(startTime, endTime).toMinutes();
        double durationInHours = durationInMinutes / 60.0;

        Double pricePerHour = station.getPricePerHour();
        if (pricePerHour == null || pricePerHour <= 0) {
            throw new RuntimeException("Station price is not available");
        }

        double totalAmount = durationInHours * pricePerHour;

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setStation(station);
        booking.setBookingDate(bookingDate);
        booking.setStartTime(startTime);
        booking.setEndTime(endTime);
        booking.setChargerType(request.getChargerType());
        booking.setConnectorType(request.getConnectorType());
        booking.setVehicleNumber(request.getVehicleNumber());
        booking.setTotalAmount(totalAmount);
        booking.setStatus("Confirmed");

        Booking saved = bookingRepository.save(booking);

        return new BookingResponse(
                saved.getId(),
                "Booking confirmed successfully",
                station.getStationName(),
                saved.getBookingDate().toString(),
                saved.getStartTime().toString(),
                saved.getEndTime().toString(),
                saved.getTotalAmount(),
                saved.getStatus()
        );
    }

    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public List<Booking> getBookingsByStation(Long stationId) {
        return bookingRepository.findByStationId(stationId);
    }

    public List<Booking> getBookingsByStationOwner(String email) {
        return bookingRepository.findByStationEmailOrderByCreatedAtDesc(email);
    }

    public String cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus("Cancelled");
        bookingRepository.save(booking);

        return "Booking cancelled successfully";
    }
}
