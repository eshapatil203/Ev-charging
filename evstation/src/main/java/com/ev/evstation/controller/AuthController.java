package com.ev.evstation.controller;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ev.evstation.dto.ForgotPasswordRequest;
import com.ev.evstation.dto.LoginRequest;
import com.ev.evstation.dto.ResetPasswordRequest;
import com.ev.evstation.dto.SignupRequest;
import com.ev.evstation.entity.User;
import com.ev.evstation.service.UserService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:5175"})
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/signup")
    public String signup(@RequestBody SignupRequest request) {
        return userService.signup(request);
    }

   @PostMapping("/login")
public User login(@RequestBody LoginRequest request) {
    return userService.login(request);
}
    @PostMapping("/forgot-password")
public String forgotPassword(@RequestBody ForgotPasswordRequest request) {
    return userService.forgotPassword(request);
}

@PostMapping("/reset-password")
public String resetPassword(@RequestBody ResetPasswordRequest request) {
    return userService.resetPassword(request);
}
}