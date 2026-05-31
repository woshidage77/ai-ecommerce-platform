package com.aidian.client;

import cn.hutool.json.JSONObject;
import cn.hutool.json.JSONUtil;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@Component
public class AIServiceClient {

    private final RestTemplate restTemplate;

    @Value("${ai.service.url:http://ai-service:8000}")
    private String aiServiceUrl;

    public AIServiceClient() {
        this.restTemplate = new RestTemplate();
    }

    /** 调用 AI 商品文案生成 */
    public Map<String, Object> generateProductCopy(String productName, String parameters) {
        String url = aiServiceUrl + "/api/ai/product-copy";

        Map<String, String> body = new HashMap<>();
        body.put("product_name", productName);
        body.put("parameters", parameters);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String, String>> request = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(url, request, String.class);
            JSONObject json = JSONUtil.parseObj(response.getBody());
            JSONObject data = json.getJSONObject("data");
            if (data == null) {
                // FastAPI 直接返回 data
                data = json;
            }
            return data.toBean(Map.class);
        } catch (Exception e) {
            log.error("AI product copy generation failed: {}", e.getMessage());
            Map<String, Object> fallback = new HashMap<>();
            fallback.put("title", productName);
            fallback.put("selling_points", new String[]{"品质保证", "性价比高", "售后无忧"});
            fallback.put("description", productName + " - 优质商品，值得信赖。");
            return fallback;
        }
    }

    /** 调用 AI 客服 */
    public String customerService(String productInfo, String question) {
        String url = aiServiceUrl + "/api/ai/customer-service";

        Map<String, String> body = new HashMap<>();
        body.put("product_info", productInfo);
        body.put("question", question);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String, String>> request = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(url, request, String.class);
            JSONObject json = JSONUtil.parseObj(response.getBody());
            return json.getStr("answer", "抱歉，我暂时无法回答这个问题。");
        } catch (Exception e) {
            log.error("AI customer service failed: {}", e.getMessage());
            return "抱歉，AI 客服暂时不可用，请稍后再试。";
        }
    }

    /** 调用 AI 语义搜索 */
    public Map<String, Object> semanticSearch(String query) {
        String url = aiServiceUrl + "/api/ai/search";

        Map<String, String> body = new HashMap<>();
        body.put("query", query);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String, String>> request = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(url, request, String.class);
            JSONObject json = JSONUtil.parseObj(response.getBody());
            return json.toBean(Map.class);
        } catch (Exception e) {
            log.error("AI semantic search failed: {}", e.getMessage());
            Map<String, Object> fallback = new HashMap<>();
            fallback.put("matched_keywords", new String[]{query});
            fallback.put("recommendations", "建议使用关键词搜索。");
            fallback.put("suggested_filters", new String[]{});
            return fallback;
        }
    }
}
