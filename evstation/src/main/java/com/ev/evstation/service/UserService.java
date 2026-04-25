package com.ev.evstation.service;


import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import com.ev.evstation.Repository.PasswordResetTokenRepository;
import com.ev.evstation.Repository.UserRepository;
import com.ev.evstation.dto.ForgotPasswordRequest;
import com.ev.evstation.dto.LoginRequest;
import com.ev.evstation.dto.ResetPasswordRequest;
import com.ev.evstation.dto.SignupRequest;
import com.ev.evstation.entity.PasswordResetToken;
import com.ev.evstation.entity.User;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    @Autowired
    private JavaMailSender mailSender;

    // ✅ SIGNUP
    public String signup(SignupRequest request) {

        Optional<User> existingUser = userRepository.findByEmail(request.getEmail());

        if (existingUser.isPresent()) {
            return "Email already registered";
        }

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword()); // ⚠️ plain text

        userRepository.save(user);

        return "Signup successful";
    }

    // ✅ LOGIN
    public User login(LoginRequest request) {

        Optional<User> existingUser = userRepository.findByEmail(request.getEmail());

        if (existingUser.isEmpty()) {
            throw new RuntimeException("User not found");
        }

        User user = existingUser.get();

        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return user;
    }

    // ✅ FORGOT PASSWORD
    public String forgotPassword(ForgotPasswordRequest request) {

        Optional<User> existingUser = userRepository.findByEmail(request.getEmail());

        if (existingUser.isEmpty()) {
            return "Email not registered";
        }

        User user = existingUser.get();

        // 🔥 generate token
        String token = UUID.randomUUID().toString();

        PasswordResetToken resetToken = new PasswordResetToken();
        resetToken.setToken(token);
        resetToken.setExpiryTime(LocalDateTime.now().plusMinutes(15));
        resetToken.setUser(user);

        tokenRepository.save(resetToken);

        // 🔥 send email
        String resetLink = "http://localhost:5174/reset-password?token=" + token;

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(user.getEmail());
        message.setSubject("Reset Password");
        message.setText("Click the link to reset your password:\n" + resetLink);

//        mailSender.send(message);

        return "Password reset link sent to your email";
    }

    // ✅ RESET PASSWORD
    public String resetPassword(ResetPasswordRequest request) {

        Optional<PasswordResetToken> optionalToken =
                tokenRepository.findByToken(request.getToken());

        if (optionalToken.isEmpty()) {
            return "Invalid token";
        }

        PasswordResetToken resetToken = optionalToken.get();

        // 🔥 check expiry
        if (resetToken.getExpiryTime().isBefore(LocalDateTime.now())) {
            return "Token expired";
        }

        User user = resetToken.getUser();

        user.setPassword(request.getNewPassword());
        userRepository.save(user);

        tokenRepository.delete(resetToken);

        return "Password reset successful";
    }
}