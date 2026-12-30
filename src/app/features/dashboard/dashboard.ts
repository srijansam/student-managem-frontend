import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { StudentService } from '../students/studentservice';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  totalStudents: number = 0;

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.totalStudents = data.length;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error fetching student count:', error);
      }
    });
  }
}
