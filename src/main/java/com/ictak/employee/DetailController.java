package com.ictak.employee;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:5179")
public class DetailController {
    @Autowired
    private DetailRepo repo;

    @PostMapping("/add")
    public ResponseEntity<Map<String,String>> postDetail(@RequestBody DetailModel input)
    {
        Map<String,String> response = new HashMap<>();
        try {
            repo.save(input);
            response.put("status", "success");
            response.put("message", "Employee details saved successfully.");
        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", "Failed to save employee details: " + e.getMessage());
        }

        return ResponseEntity.ok(response);
    }
}
