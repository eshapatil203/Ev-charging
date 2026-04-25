package com.ev.evstation.controller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ev.evstation.dto.StationRequest;
import com.ev.evstation.entity.Station;
import com.ev.evstation.service.StationService;
@RestController
@RequestMapping("/api/stations")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:5175"})
public class StationController {

    @Autowired
    private StationService stationService;

    @PostMapping
    public Station addStation(@RequestBody StationRequest request) {
        return stationService.addStation(request);
    }
     @GetMapping
    public List<Station> getAllStations() {
        return stationService.getAllStations();
    }

    @GetMapping("/my")
    public List<Station> getMyStations(@RequestParam String email) {
        return stationService.getStationsByEmail(email);
    }

    @GetMapping("/{id}")
    public Station getStationById(@PathVariable Long id) {
        return stationService.getStationById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteStation(@PathVariable Long id) {
        stationService.deleteStation(id);
        return "Station deleted successfully";
    }
}
