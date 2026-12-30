import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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

showEditForm: boolean = false;

editStudent: Student = {
  id: 0,
  name: '',
  email: '',
  age: 0
};
searchText: string = '';

currentPage: number = 1;

pageSize: number = 5;

  constructor(private studentService: StudentService,private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.students = data;
        this.cdr.detectChanges(); // Trigger change detection after updating the students array
        console.log(data);
      },
      error: (error) => {
        console.error('Error fetching students:', error);
      }
    });
  }

  addStudent(): void {

  const name = this.newStudent.name.trim();
  const email = this.newStudent.email.trim();
  const age = Number(this.newStudent.age);

  // Prevent invalid data from being submitted
  if (!name || !email || !Number.isFinite(age) || age < 1) {
    alert('Please enter valid student details.');
    return;
  }

  const student = {
    name: name,
    email: email,
    age: age
  };

  this.studentService.addStudent(student).subscribe({

    next: (data) => {

  this.students.push(data);

  this.newStudent = {
    name: '',
    email: '',
    age: 0
  };

  alert('Student added successfully!');

  this.showAddForm = false;

  this.cdr.detectChanges();

  console.log('Student added successfully', data);
},

    error: (error) => {
      console.error('Error adding student:', error);
    }

  });
}
openEditForm(student: Student): void {

  this.editStudent = { ...student };

  this.showEditForm = true;

}
updateStudent(): void {

  console.log('Update button clicked');

  this.studentService.updateStudent(
    this.editStudent.id,
    this.editStudent
  ).subscribe({

    next: (data) => {

      const index = this.students.findIndex(
        student => student.id === data.id
      );

      if (index !== -1) {
        this.students[index] = data;
      }

      this.showEditForm = false;

      // Tell Angular to update the view
      this.cdr.detectChanges();

      console.log('Student updated successfully', data);
    },

    error: (error) => {
      console.error('Error updating student:', error);
    }

  });

}
deleteStudent(id: number): void {

  const confirmed = confirm(
    'Are you sure you want to delete this student?'
  );

  if (!confirmed) {
    return;
  }

  this.studentService.deleteStudent(id).subscribe({

    next: () => {

      this.students = this.students.filter(
        student => student.id !== id
      );

      this.cdr.detectChanges();

      console.log('Student deleted successfully');

    },

    error: (error) => {
      console.error('Error deleting student:', error);
    }

  });

}
get filteredStudents(): Student[] {

  return this.students.filter(student =>

    student.name.toLowerCase().includes(this.searchText.toLowerCase()) ||

    student.email.toLowerCase().includes(this.searchText.toLowerCase()) ||
    student.id.toString().includes(this.searchText)

  );

}

get paginatedStudents(): Student[] {
  const startIndex = (this.currentPage - 1) * this.pageSize;
  const endIndex = startIndex + this.pageSize;

  return this.sortedStudents.slice(startIndex, endIndex);
}
get totalPages(): number {
  return Math.ceil(this.filteredStudents.length / this.pageSize);
}
previousPage(): void {
  if (this.currentPage > 1) {
    this.currentPage--;
  }
}

nextPage(): void {
  if (this.currentPage < this.totalPages) {
    this.currentPage++;
  }
}

get sortedStudents(): Student[] {
  return [...this.filteredStudents].sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

}