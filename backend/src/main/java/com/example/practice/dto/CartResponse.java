package com.example.practice.dto;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@Builder
public class CartResponse {

    private Long cartItemId;

    private Long productId;

    private String productName;

    private Double price;

    private Integer quantity;

    private Double totalPrice;
}
