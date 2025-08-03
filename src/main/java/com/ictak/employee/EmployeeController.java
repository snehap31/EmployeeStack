package com.ictak.employee;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@CrossOrigin(origins = "http://localhost:5179")
public class EmployeeController {

    public static final Map<String,String> tokenStore=new HashMap<>();
    @Autowired
    EmployeeRepo repo;
    @PostMapping("/")
    public ResponseEntity<Map<String, String>> login(@RequestBody EmployeeModel input) {
        Map<String, String> response = new HashMap<>();
        try {
            List<EmployeeModel> loginData = repo.login(input.getEmail(),input.getPassword());
            if (loginData.isEmpty()) {
                response.put("status", "Login Failed");

            } else {
                String token = UUID.randomUUID().toString();
                tokenStore.put(token,input.getEmail());
                response.put("token",token);
                response.put("status", "Login Successful");
            }
        } catch (Exception e) {
            throw new RuntimeException(e);
        }

        return ResponseEntity.ok(response);
    }
}
