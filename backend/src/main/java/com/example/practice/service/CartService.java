package com.example.practice.service;


import java.util.List;

import org.springframework.stereotype.Service;

import com.example.practice.dto.CartRequest;
import com.example.practice.dto.CartResponse;
import com.example.practice.entity.Cart;
import com.example.practice.entity.CartItem;
import com.example.practice.entity.Product;
import com.example.practice.entity.User;
import com.example.practice.repository.CartItemRepository;
import com.example.practice.repository.CartRepository;
import com.example.practice.repository.ProductRepository;
import com.example.practice.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    // ADD TO CART
    public String addToCart(Long userId, CartRequest request) {

        // FIND USER
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // FIND PRODUCT
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // GET OR CREATE CART
        Cart cart = cartRepository.findByUser(user)
                .orElseGet(() -> {

                    Cart newCart = Cart.builder()
                            .user(user)
                            .build();

                    return cartRepository.save(newCart);
                });

        // CHECK PRODUCT ALREADY EXISTS IN CART
        CartItem cartItem = cartItemRepository
                .findByCartAndProduct(cart, product)
                .orElse(null);

        if (cartItem != null) {

            // UPDATE QUANTITY
            cartItem.setQuantity(
                    cartItem.getQuantity() + request.getQuantity()
            );

        } else {

            // CREATE NEW CART ITEM
            cartItem = CartItem.builder()
                    .cart(cart)
                    .product(product)
                    .quantity(request.getQuantity())
                    .build();
        }

        cartItemRepository.save(cartItem);

        return "Product added to cart";
    }

    // GET CART ITEMS
    public List<CartResponse> getCartItems(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        List<CartItem> cartItems = cartItemRepository.findByCart(cart);

        return cartItems.stream()
                .map(item -> CartResponse.builder()
                        .cartItemId(item.getId())
                        .productId(item.getProduct().getId())
                        .productName(item.getProduct().getName())
                        .price(item.getProduct().getPrice())
                        .quantity(item.getQuantity())
                        .totalPrice(
                                item.getProduct().getPrice()
                                        * item.getQuantity()
                        )
                        .build())
                .toList();
    }

    // REMOVE FROM CART
    public String removeFromCart(Long cartItemId) {

        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        cartItemRepository.delete(cartItem);

        return "Item removed from cart";
    }
}
