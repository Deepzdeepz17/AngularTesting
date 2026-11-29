import { TestBed } from '@angular/core/testing';
import { StudentService } from './student';

describe('StudentService', () => {
  let service: StudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all students', () => {
    const students = service.getStudents();

    expect(students.length).toBe(3);
    expect(students[0].name).toBe('Arun');
  });

  it('should return student count', () => {
    const count = service.getStudentCount();

    expect(count).toBe(3);
  });
});
