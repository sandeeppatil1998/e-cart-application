package com.sandeep.e_Cart.service;

import com.sandeep.e_Cart.io.OrderRequest;
import com.sandeep.e_Cart.io.OrderResponse;

import java.util.List;

public interface OrderService {
    OrderResponse createOrder(OrderRequest request);

    void deleteOrder(String orderId);

    List<OrderResponse> getLatestOrders();
}
