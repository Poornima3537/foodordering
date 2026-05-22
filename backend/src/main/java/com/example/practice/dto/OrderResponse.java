package com.example.practice.dto;


import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@Builder
public class OrderResponse {

    private Long orderId;

    private String customerName;

    private Double totalAmount;

    private String status;

    private LocalDateTime createdAt;
}