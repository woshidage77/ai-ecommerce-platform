package com.aidian.controller;

import com.aidian.common.R;
import com.aidian.entity.User;
import com.aidian.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping("/login")
    public R<Map<String, String>> login(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String password = body.get("password");
        String token = userService.login(username, password);
        return R.ok(Map.of("token", token));
    }

    @PostMapping("/register")
    public R<User> register(@RequestBody User user) {
        userService.save(user);
        return R.ok(user);
    }
}
