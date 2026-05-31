package com.aidian.controller;

import com.aidian.client.AIServiceClient;
import com.aidian.common.R;
import com.aidian.entity.Order;
import com.aidian.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/order")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final AIServiceClient aiServiceClient;

    @GetMapping("/list")
    public R<List<Order>> list() {
        return R.ok(orderService.list());
    }

    @GetMapping("/{id}")
    public R<Order> detail(@PathVariable Long id) {
        return R.ok(orderService.getById(id));
    }

    @PostMapping
    public R<Order> create(@RequestBody Order order) {
        return R.ok(orderService.createOrder(order));
    }

    @PostMapping("/cancel/{id}")
    public R<Void> cancel(@PathVariable Long id) {
        orderService.cancelOrder(id);
        return R.ok();
    }

    /** AI 客服 */
    @PostMapping("/ai-cs")
    public R<Map<String, String>> customerService(@RequestBody Map<String, String> body) {
        String productInfo = body.get("product_info");
        String question = body.get("question");
        String answer = aiServiceClient.customerService(productInfo, question);
        return R.ok(Map.of("answer", answer));
    }
}
