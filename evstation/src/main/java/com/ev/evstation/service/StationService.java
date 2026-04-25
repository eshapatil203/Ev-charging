package com.ev.evstation.service;



import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ev.evstation.Repository.StationRepository;
import com.ev.evstation.dto.StationRequest;
import com.ev.evstation.entity.Station;
@Service
public class StationService {

    @Autowired
    private StationRepository stationRepository;

    public Station addStation(StationRequest request) {
        if (request.getPricePerHour() == null || request.getPricePerHour() <= 0) {
            throw new RuntimeException("Valid price per hour is required");
        }

        if (request.getNumberOfChargers() == null || request.getNumberOfChargers() <= 0) {
            throw new RuntimeException("Valid number of chargers is required");
        }

        Station station = new Station();

        station.setOwnerName(request.getOwnerName());
        station.setPhone(request.getPhone());
        station.setEmail(request.getEmail());
        station.setBusinessName(request.getBusinessName());

        station.setStationName(request.getStationName());
        station.setAddress(request.getAddress());
        station.setCity(request.getCity());
        station.setState(request.getState());
        station.setPincode(request.getPincode());
        station.setLandmark(request.getLandmark());

        station.setLatitude(request.getLatitude());
        station.setLongitude(request.getLongitude());

        station.setChargerType(request.getChargerType());
        station.setConnectorType(request.getConnectorType());
        station.setPowerRating(request.getPowerRating());
        station.setNumberOfChargers(request.getNumberOfChargers());

        station.setPricePerHour(request.getPricePerHour());

        station.setOpenTime(request.getOpenTime());
        station.setCloseTime(request.getCloseTime());
        station.setIs24Hours(request.getIs24Hours());

        return stationRepository.save(station);
    }
     public List<Station> getAllStations() {
        return stationRepository.findAll();
    }

    public List<Station> getStationsByEmail(String email) {
        return stationRepository.findByEmail(email);
    }

    public Station getStationById(Long id) {
        return stationRepository.findById(id).orElse(null);
    }

    public void deleteStation(Long id) {
        stationRepository.deleteById(id);
    }
}
