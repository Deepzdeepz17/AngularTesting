import { Component } from '@angular/core';
import { StudentDetails } from '../student-details/student-details';

@Component({
  imports: [StudentDetails],
  selector: 'app-student',
  styleUrl: './student.css',
  templateUrl: './student.html',
})
export class Student {
  data = {
    id: 101,
    name: 'Arun',
    department: 'CSE',
  };

  selectedStudent: any;

  onStudentSelected(student: any) {
    this.selectedStudent = student;
  }
}
