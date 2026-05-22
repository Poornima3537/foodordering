package com.example.practice.service;


import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.practice.dto.OrderResponse;
import com.example.practice.entity.Cart;
import com.example.practice.entity.CartItem;
import com.example.practice.entity.Order;
import com.example.practice.entity.OrderItem;
import com.example.practice.entity.Product;
import com.example.practice.entity.User;
import com.example.practice.repository.CartItemRepository;
import com.example.practice.repository.CartRepository;
import com.example.practice.repository.OrderItemRepository;
import com.example.practice.repository.OrderRepository;
import com.example.practice.repository.ProductRepository;
import com.example.practice.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final UserRepository userRepository;
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;

    // PLACE ORDER
    public String placeOrder(Long userId) {

        // FIND USER
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // FIND CART
        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        // GET CART ITEMS
        List<CartItem> cartItems = cartItemRepository.findByCart(cart);

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        // CALCULATE TOTAL AMOUNT
        double totalAmount = 0;

        for (CartItem item : cartItems) {

            totalAmount += item.getProduct().getPrice()
                    * item.getQuantity();
        }

        // CREATE ORDER
        Order order = Order.builder()
                .user(user)
                .totalAmount(totalAmount)
                .status("PLACED")
                .createdAt(LocalDateTime.now())
                .build();

        Order savedOrder = orderRepository.save(order);

        // SAVE ORDER ITEMS
        for (CartItem item : cartItems) {

            Product product = item.getProduct();

            // REDUCE STOCK
            product.setStock(
                    product.getStock() - item.getQuantity()
            );

            productRepository.save(product);

            // CREATE ORDER ITEM
            OrderItem orderItem = OrderItem.builder()
                    .order(savedOrder)
                    .product(product)
                    .quantity(item.getQuantity())
                    .price(product.getPrice())
                    .build();

            orderItemRepository.save(orderItem);
        }

        // CLEAR CART
        cartItemRepository.deleteAll(cartItems);

        return "Order placed successfully";
    }

    // GET USER ORDERS
    public List<OrderResponse> getUserOrders(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Order> orders = orderRepository.findByUser(user);

        return orders.stream()
                .map(order -> OrderResponse.builder()
                        .orderId(order.getId())
                        .totalAmount(order.getTotalAmount())
                        .status(order.getStatus())
                        .createdAt(order.getCreatedAt())
                        .build())
                .toList();
    }


    // GET ALL ORDERS (ADMIN)
public List<OrderResponse> getAllOrders() {

    List<Order> orders =
            orderRepository
                    .findAllByOrderByCreatedAtDesc();

    return orders.stream()
            .map(order -> OrderResponse.builder()
                    .orderId(order.getId())
                    .customerName(
                            order.getUser().getName()
                    )
                    .totalAmount(
                            order.getTotalAmount()
                    )
                    .status(order.getStatus())
                    .createdAt(order.getCreatedAt())
                    .build())
            .toList();
}

// UPDATE ORDER STATUS
public String updateOrderStatus(
        Long orderId,
        String status) {

    Order order = orderRepository
            .findById(orderId)
            .orElseThrow(() ->
                    new RuntimeException(
                            "Order Not Found"
                    ));

    order.setStatus(status);

    orderRepository.save(order);

    return "Order Status Updated";
}

}
