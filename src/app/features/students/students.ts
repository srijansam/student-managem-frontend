import { Component, OnInit } from '@angular/core';
import { StudentService } from './studentservice';
import { Student } from './studentInterface';
import {FormsModule} from "@angular/forms";
@Component({
  selector: 'app-students',
  imports: [FormsModule],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students implements OnInit {

  students: Student[] = [];
  showAddForm: boolean = false;
  newStudent: Omit<Student, 'id'> = {
  name: '',
  email: '',
  age: 0
};

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.students = data;
        console.log(data);
      },
      error: (error) => {
        console.error('Error fetching students:', error);
      }
    });
  }

  addStudent(): void {

  this.studentService.addStudent(this.newStudent).subscribe({

    next: (data) => {
      this.students.push(data);

      this.newStudent = {
        name: '',
        email: '',
        age: 0
      };

      this.showAddForm = false;
      console.log('Student added successfully', data);
    },
    
    error: (error) => {
      console.error('Error adding student:', error);
    }

  });

}

}