package com.example.practice.dto;


import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductRequest {

    private String name;

    private String description;

    private Double price;

    private Integer stock;

    private String imageUrl;

    private Long categoryId;
}
