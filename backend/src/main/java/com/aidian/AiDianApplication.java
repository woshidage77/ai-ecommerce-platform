package com.aidian;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("com.aidian.mapper")
public class AiDianApplication {

    public static void main(String[] args) {
        SpringApplication.run(AiDianApplication.class, args);
    }
}
