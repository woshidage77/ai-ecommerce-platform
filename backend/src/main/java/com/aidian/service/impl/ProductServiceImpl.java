package com.aidian.service.impl;

import cn.hutool.core.util.StrUtil;
import cn.hutool.json.JSONUtil;
import com.aidian.entity.Product;
import com.aidian.mapper.ProductMapper;
import com.aidian.service.ProductService;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProductServiceImpl extends ServiceImpl<ProductMapper, Product> implements ProductService {

    private final StringRedisTemplate redisTemplate;
    private static final String HOT_PRODUCTS_KEY = "hot:products";
    private static final long CACHE_TTL_MINUTES = 30;

    @Override
    public List<Product> getHotProducts() {
        // 先从 Redis 取
        String cached = redisTemplate.opsForValue().get(HOT_PRODUCTS_KEY);
        if (StrUtil.isNotBlank(cached)) {
            log.debug("Hit Redis cache for hot products");
            return JSONUtil.toList(cached, Product.class);
        }

        // 缓存未命中，查 DB
        List<Product> products = list(new LambdaQueryWrapper<Product>()
                .eq(Product::getStatus, 1)
                .orderByDesc(Product::getCreateTime)
                .last("LIMIT 20"));

        // 写入 Redis
        redisTemplate.opsForValue().set(
                HOT_PRODUCTS_KEY,
                JSONUtil.toJsonStr(products),
                CACHE_TTL_MINUTES,
                TimeUnit.MINUTES
        );
        return products;
    }

    @Override
    public List<Product> getByCategory(Long categoryId) {
        return list(new LambdaQueryWrapper<Product>()
                .eq(Product::getCategoryId, categoryId)
                .eq(Product::getStatus, 1));
    }
}
