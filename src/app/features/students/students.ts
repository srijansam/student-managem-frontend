import { Component, OnInit } from '@angular/core';
import { StudentService } from './studentservice';
import { Student } from './studentInterface';
@Component({
  selector: 'app-students',
  imports: [],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students implements OnInit {

  students: Student[] = [];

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

}