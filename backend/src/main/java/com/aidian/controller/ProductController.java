package com.aidian.controller;

import com.aidian.client.AIServiceClient;
import com.aidian.common.R;
import com.aidian.entity.Product;
import com.aidian.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/product")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;
    private final AIServiceClient aiServiceClient;

    @GetMapping("/list")
    public R<List<Product>> list() {
        return R.ok(productService.list());
    }

    @GetMapping("/hot")
    public R<List<Product>> hot() {
        return R.ok(productService.getHotProducts());
    }

    @GetMapping("/{id}")
    public R<Product> detail(@PathVariable Long id) {
        return R.ok(productService.getById(id));
    }

    @GetMapping("/category/{categoryId}")
    public R<List<Product>> byCategory(@PathVariable Long categoryId) {
        return R.ok(productService.getByCategory(categoryId));
    }

    @PostMapping
    public R<Product> save(@RequestBody Product product) {
        productService.save(product);
        return R.ok(product);
    }

    @PutMapping
    public R<Product> update(@RequestBody Product product) {
        productService.updateById(product);
        return R.ok(product);
    }

    @DeleteMapping("/{id}")
    public R<Void> delete(@PathVariable Long id) {
        productService.removeById(id);
        return R.ok();
    }

    /** AI 生成商品文案 */
    @PostMapping("/ai-copy")
    public R<Map<String, Object>> generateAICopy(@RequestBody Map<String, String> body) {
        String name = body.get("name");
        String params = body.getOrDefault("parameters", "");
        Map<String, Object> result = aiServiceClient.generateProductCopy(name, params);
        return R.ok(result);
    }

    /** AI 语义搜索 */
    @PostMapping("/ai-search")
    public R<Map<String, Object>> aiSearch(@RequestBody Map<String, String> body) {
        String query = body.get("query");
        Map<String, Object> result = aiServiceClient.semanticSearch(query);
        return R.ok(result);
    }
}
