package com.sandeep.e_Cart.controller;

import com.sandeep.e_Cart.io.OrderResponse;
import com.sandeep.e_Cart.service.OrderService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class BotController {
    private final OrderService orderService;

    public BotController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping("/last-order")
    public OrderResponse getLastOrder(){
        return orderService.getLatestOrders().stream().findFirst()
                .orElseThrow(() -> new RuntimeException("No orders found"));
    }

    @GetMapping("/latest-orders")
    public List<OrderResponse> getLatestOrders(){
        return orderService.getLatestOrders();
    }

}
