import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Student } from './student';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { StudentDetails } from '../student-details/student-details';
import { By } from '@angular/platform-browser';

@Component({
  selector: 'app-student-details',
  standalone: true,
  template: '',
})
class MockStudentDetails {
  @Input() student: any;
  @Output() studentSelected = new EventEmitter<any>();
}

describe('Student', () => {
  let component: Student;
  let fixture: ComponentFixture<Student>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Student],
    })
      .overrideComponent(Student, {
        remove: {
          imports: [StudentDetails],
        },
        add: {
          imports: [MockStudentDetails],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(Student);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should receive selected student from child component', () => {
    const student = {
      id: 101,
      name: 'Arun',
      department: 'CSE',
    };
    component.onStudentSelected(student);
    expect(component.selectedStudent).toEqual(student);
  });

  it('should pass student data to child component', () => {
    const child = fixture.debugElement.query(By.directive(MockStudentDetails)).componentInstance;

    expect(child.student).toEqual(component.data);
  });
});
