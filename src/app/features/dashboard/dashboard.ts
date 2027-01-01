
import {
  Component,
  OnInit,
  ChangeDetectorRef,
  ElementRef,
  ViewChild,
  AfterViewInit
} from '@angular/core';

import { StudentService } from '../students/studentservice';
import { Student } from '../students/studentInterface';
import { Chart, registerables } from 'chart.js';

// Register Chart.js components
Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit, AfterViewInit {

  @ViewChild('ageChart')
  ageChart!: ElementRef<HTMLCanvasElement>;

  chart: Chart | undefined;

  totalStudents: number = 0;

  recentStudents: Student[] = [];

  ageGroups = ['18-20', '21-23', '24-26', '27+'];

  ageGroupCounts: number[] = [0, 0, 0, 0];

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  // Fetch student data
  ngOnInit(): void {

    this.studentService.getAllStudents().subscribe({

      next: (data) => {

        // Total student count
        this.totalStudents = data.length;

        // Latest 5 students
        this.recentStudents = [...data]
          .sort((a, b) => b.id - a.id)
          .slice(0, 5);

        // Calculate age groups
        this.ageGroupCounts = [
          data.filter(student =>
            student.age >= 18 && student.age <= 20
          ).length,

          data.filter(student =>
            student.age >= 21 && student.age <= 23
          ).length,

          data.filter(student =>
            student.age >= 24 && student.age <= 26
          ).length,

          data.filter(student =>
            student.age >= 27
          ).length
        ];

        console.log('Age groups:', this.ageGroups);
        console.log('Age counts:', this.ageGroupCounts);

        // Update chart if already initialized
        this.updateChart();

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Error fetching student data:', error);
      }

    });

  }

  // Initialize chart after HTML view is ready
  ngAfterViewInit(): void {

    this.chart = new Chart(this.ageChart.nativeElement, {

      type: 'bar',

      data: {
        labels: this.ageGroups,

        datasets: [{
          label: 'Number of Students',

          data: this.ageGroupCounts,

          backgroundColor: [
            '#0d6efd',
            '#198754',
            '#ffc107',
            '#dc3545'
          ],

          borderRadius: 6
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {
          y: {
            beginAtZero: true,

            ticks: {
              precision: 0
            }
          }
        }
      }

    });

    // Apply latest data if API already responded
    this.updateChart();

  }

  // Reusable chart update method
  updateChart(): void {

    if (this.chart) {

      this.chart.data.datasets[0].data = [
        ...this.ageGroupCounts
      ];

      this.chart.update();

    }

  }

}
