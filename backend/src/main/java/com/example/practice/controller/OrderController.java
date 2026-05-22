package com.example.practice.controller;


import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.practice.dto.OrderResponse;
import com.example.practice.service.OrderService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin("*")
public class OrderController {

    private final OrderService orderService;

    // PLACE ORDER
    @PostMapping("/place/{userId}")
    public String placeOrder(
            @PathVariable Long userId) {

        return orderService.placeOrder(userId);
    }

    // GET USER ORDERS
    @GetMapping("/{userId}")
    public List<OrderResponse> getUserOrders(
            @PathVariable Long userId) {

        return orderService.getUserOrders(userId);
    }

    // GET ALL ORDERS (ADMIN)
@GetMapping
public List<OrderResponse> getAllOrders() {

    return orderService.getAllOrders();
}

// UPDATE ORDER STATUS
@PutMapping("/{orderId}/status")
public String updateOrderStatus(
        @PathVariable Long orderId,
        @RequestParam String status) {

    return orderService
            .updateOrderStatus(
                    orderId,
                    status
            );
}

}