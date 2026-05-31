package com.aidian.service;

import com.aidian.entity.Product;
import com.baomidou.mybatisplus.extension.service.IService;
import java.util.List;

public interface ProductService extends IService<Product> {

    /** 获取热门商品（走 Redis 缓存） */
    List<Product> getHotProducts();

    /** 根据分类查商品 */
    List<Product> getByCategory(Long categoryId);
}
