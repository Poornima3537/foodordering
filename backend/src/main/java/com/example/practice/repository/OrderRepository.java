package com.example.practice.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.practice.entity.Order;
import com.example.practice.entity.User;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUser(User user);

    List<Order> findAllByOrderByCreatedAtDesc();
}