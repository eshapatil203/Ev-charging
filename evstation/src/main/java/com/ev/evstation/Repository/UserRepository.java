package com.ev.evstation.Repository;



import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ev.evstation.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}