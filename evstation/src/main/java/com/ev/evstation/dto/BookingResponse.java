package com.ev.evstation.dto;



public class BookingResponse {

    private Long bookingId;
    private String message;
    private String stationName;
    private String bookingDate;
    private String startTime;
    private String endTime;
    private Double totalAmount;
    private String status;

    public BookingResponse() {
    }

    public BookingResponse(Long bookingId, String message, String stationName,
                           String bookingDate, String startTime, String endTime,
                           Double totalAmount, String status) {
        this.bookingId = bookingId;
        this.message = message;
        this.stationName = stationName;
        this.bookingDate = bookingDate;
        this.startTime = startTime;
        this.endTime = endTime;
        this.totalAmount = totalAmount;
        this.status = status;
    }

    public Long getBookingId() {
        return bookingId;
    }

    public String getMessage() {
        return message;
    }

    public String getStationName() {
        return stationName;
    }

    public String getBookingDate() {
        return bookingDate;
    }

    public String getStartTime() {
        return startTime;
    }

    public String getEndTime() {
        return endTime;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public String getStatus() {
        return status;
    }
}