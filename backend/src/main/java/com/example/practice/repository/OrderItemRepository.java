package com.example.practice.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.practice.entity.Order;
import com.example.practice.entity.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    List<OrderItem> findByOrder(Order order);
}
