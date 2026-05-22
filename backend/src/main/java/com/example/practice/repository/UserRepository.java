package com.example.practice.repository;


import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.practice.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

        Optional<User> findByMobileNumber(String mobileNumber);

}
