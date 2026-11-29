import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Student } from './student';

describe('Student', () => {
  let component: Student;
  let fixture: ComponentFixture<Student>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Student],
    }).compileComponents();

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

  it('should update selectedStudent when child button is clicked', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    button.click();

    fixture.detectChanges();

    expect(component.selectedStudent).toEqual(component.data);
  });
  
});
