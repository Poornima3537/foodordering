package com.example.practice.dto;


import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderRequest {

    private String address;

    private String paymentMethod;
}
