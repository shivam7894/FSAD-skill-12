package com.example.studentms.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.studentms.model.Student;
import com.example.studentms.repository.StudentRepository;

@Service
public class StudentService {

@Autowired
private StudentRepository repo;

public Student save(Student s){return repo.save(s);}
public List<Student> getAll(){return repo.findAll();}
public Student update(Long id, Student s){
Student e=repo.findById(id).orElseThrow();
e.setName(s.getName());
e.setEmail(s.getEmail());
e.setCourse(s.getCourse());
return repo.save(e);
}
public void delete(Long id){repo.deleteById(id);}
}
