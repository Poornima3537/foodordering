package com.example.practice.controller;


import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.practice.dto.CartRequest;
import com.example.practice.dto.CartResponse;
import com.example.practice.service.CartService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@CrossOrigin("*")
public class CartController {

    private final CartService cartService;

    // ADD TO CART
    @PostMapping("/add/{userId}")
    public String addToCart(
            @PathVariable Long userId,
            @RequestBody CartRequest request) {

        return cartService.addToCart(userId, request);
    }

    // GET CART ITEMS
    @GetMapping("/{userId}")
    public List<CartResponse> getCartItems(
            @PathVariable Long userId) {

        return cartService.getCartItems(userId);
    }

    // REMOVE CART ITEM
    @DeleteMapping("/remove/{cartItemId}")
    public String removeFromCart(
            @PathVariable Long cartItemId) {

        return cartService.removeFromCart(cartItemId);
    }
}