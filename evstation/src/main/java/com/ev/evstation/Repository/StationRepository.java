package com.ev.evstation.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ev.evstation.entity.Station;

public interface StationRepository extends JpaRepository<Station, Long> {
    List<Station> findByEmail(String email);
}
