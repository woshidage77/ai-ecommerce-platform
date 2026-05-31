package com.aidian.mq;

import com.aidian.entity.Order;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.Exchange;
import org.springframework.amqp.rabbit.annotation.Queue;
import org.springframework.amqp.rabbit.annotation.QueueBinding;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class OrderMessageListener {

    @RabbitListener(bindings = @QueueBinding(
            value = @Queue(value = "aidian.order.create.queue", durable = "true"),
            exchange = @Exchange(value = "aidian.order.exchange", type = "topic"),
            key = "order.create"
    ))
    public void handleOrderCreated(Order order) {
        log.info("Order created: {}, amount: {}", order.getOrderNo(), order.getTotalAmount());
    }

    @RabbitListener(bindings = @QueueBinding(
            value = @Queue(value = "aidian.order.cancel.queue", durable = "true"),
            exchange = @Exchange(value = "aidian.order.exchange", type = "topic"),
            key = "order.cancel"
    ))
    public void handleOrderCancelled(Order order) {
        log.info("Order cancelled: {}", order.getOrderNo());
    }
}
