package com.aidian.service;

import com.aidian.entity.User;
import com.baomidou.mybatisplus.extension.service.IService;

public interface UserService extends IService<User> {

    User findByUsername(String username);

    String login(String username, String password);
}
