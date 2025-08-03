package com.ictak.employee;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface EmployeeRepo extends JpaRepository<EmployeeModel,Integer> {
    @Query(value = "SELECT `user_id`, `email`, `password` FROM `employee_model` where `email`=?1 and `password`=?2",nativeQuery = true)
    List<EmployeeModel> login(String email, String password);
}
