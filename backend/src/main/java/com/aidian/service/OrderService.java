package com.aidian.service;

import com.aidian.entity.Order;
import com.baomidou.mybatisplus.extension.service.IService;

public interface OrderService extends IService<Order> {

    /** 创建订单（发送 RabbitMQ 通知） */
    Order createOrder(Order order);

    /** 取消订单 */
    void cancelOrder(Long orderId);
}
