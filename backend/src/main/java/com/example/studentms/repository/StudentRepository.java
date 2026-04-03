package com.example.studentms.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.studentms.model.Student;

public interface StudentRepository extends JpaRepository<Student,Long>{}
