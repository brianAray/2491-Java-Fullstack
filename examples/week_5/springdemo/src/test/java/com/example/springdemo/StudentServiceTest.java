package com.example.springdemo;

import com.example.springdemo.controller.dto.CreateStudentRequest;
import com.example.springdemo.controller.dto.StudentResponse;
import com.example.springdemo.repository.CourseRepository;
import com.example.springdemo.repository.DepartmentRepository;
import com.example.springdemo.repository.StudentRepository;
import com.example.springdemo.repository.entity.Department;
import com.example.springdemo.repository.entity.Student;
import com.example.springdemo.service.StudentService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class StudentServiceTest {

    @Mock
    private StudentRepository studentRepo;

    @Mock
    private DepartmentRepository departmentRepo;

    @Mock
    private CourseRepository courseRepo;

    @InjectMocks
    private StudentService studentService;

    @Test
    @DisplayName("Successfully register student with existing department and profile")
    void registerStudent_Success(){

        // AAA
        // Arrange
        Department dept = new Department(1, "Computer Science");
        when(departmentRepo.findById(1)).thenReturn(Optional.of(dept));

        when(studentRepo.save(any(Student.class))).thenAnswer(invocation -> {
            Student entity = invocation.getArgument(0);
            entity.setId(10);
            return entity;
        });

        CreateStudentRequest req = new CreateStudentRequest("John Doe", 1, "Interested in Comp Sci");

        // Act
        StudentResponse response = studentService.registerStudent(req);

        // Assert
        assertNotNull(response);
        assertEquals(10, response.getId());
        assertEquals("John Doe", response.getName());
        assertEquals("Computer Science", response.getDepartmentName());
        assertEquals("Interested in Comp Sci", response.getBio());

        verify(departmentRepo).findById(1);
        verify(studentRepo).save(any(Student.class));
    }

    @Test
    @DisplayName("Fail student registration if Department ID does not exist")
    void registerStudent_DepartmentNotFound(){
        when(departmentRepo.findById(99)).thenReturn(Optional.empty());

        CreateStudentRequest req = new CreateStudentRequest("John Doe", 99, "Bio");

        assertThrows(IllegalArgumentException.class, () -> studentService.registerStudent(req));

        verify(studentRepo, never()).save(any(Student.class));

    }
}
