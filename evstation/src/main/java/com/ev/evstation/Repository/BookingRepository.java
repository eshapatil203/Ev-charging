package com.ev.evstation.Repository;



import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ev.evstation.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserId(Long userId);

    List<Booking> findByStationId(Long stationId);

    List<Booking> findByStationIdAndBookingDateAndStatusNot(
            Long stationId, LocalDate bookingDate, String status
    );

    List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);

    List<Booking> findByStationEmailOrderByCreatedAtDesc(String email);

    boolean existsByStationIdAndBookingDateAndStartTimeAndStatusNot(
            Long stationId, LocalDate bookingDate, LocalTime startTime, String status
    );
}
