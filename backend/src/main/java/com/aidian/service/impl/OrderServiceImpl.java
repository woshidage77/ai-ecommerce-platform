package com.aidian.service.impl;

import cn.hutool.core.util.IdUtil;
import com.aidian.entity.Order;
import com.aidian.mapper.OrderMapper;
import com.aidian.service.OrderService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderServiceImpl extends ServiceImpl<OrderMapper, Order> implements OrderService {

    private final RabbitTemplate rabbitTemplate;
    private static final String ORDER_EXCHANGE = "aidian.order.exchange";
    private static final String ORDER_CREATE_ROUTING_KEY = "order.create";
    private static final String ORDER_CANCEL_ROUTING_KEY = "order.cancel";

    @Override
    @Transactional
    public Order createOrder(Order order) {
        // 生成订单号
        order.setOrderNo("AD" + System.currentTimeMillis() + IdUtil.fastSimpleUUID().substring(0, 4));
        order.setStatus(0);
        order.setCreateTime(LocalDateTime.now());
        order.setUpdateTime(LocalDateTime.now());

        save(order);
        log.info("Order created: {}", order.getOrderNo());

        // 异步发送订单创建通知
        rabbitTemplate.convertAndSend(ORDER_EXCHANGE, ORDER_CREATE_ROUTING_KEY, order);
        log.debug("Order notification sent to MQ: {}", order.getOrderNo());

        return order;
    }

    @Override
    @Transactional
    public void cancelOrder(Long orderId) {
        Order order = getById(orderId);
        if (order == null) {
            throw new RuntimeException("订单不存在");
        }
        order.setStatus(-1);
        order.setUpdateTime(LocalDateTime.now());
        updateById(order);

        rabbitTemplate.convertAndSend(ORDER_EXCHANGE, ORDER_CANCEL_ROUTING_KEY, order);
        log.info("Order cancelled: {}", order.getOrderNo());
    }
}
