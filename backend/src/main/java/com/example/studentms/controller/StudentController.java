package com.example.studentms.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.studentms.model.Student;
import com.example.studentms.service.StudentService;

@RestController
@CrossOrigin
@RequestMapping("/students")
public class StudentController {

@Autowired
private StudentService service;

@PostMapping
public ResponseEntity<Student> add(@RequestBody Student s){
return ResponseEntity.ok(service.save(s));
}

@GetMapping
public ResponseEntity<List<Student>> get(){
return ResponseEntity.ok(service.getAll());
}

@PutMapping("/{id}")
public ResponseEntity<Student> update(@PathVariable Long id,@RequestBody Student s){
return ResponseEntity.ok(service.update(id,s));
}

@DeleteMapping("/{id}")
public ResponseEntity<String> delete(@PathVariable Long id){
service.delete(id);
return ResponseEntity.ok("Deleted");
}
}
