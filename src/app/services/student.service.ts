import { effect, Service, signal } from '@angular/core';
import { StudentModel } from '../models/student.model';

@Service()
export class StudentService {
  students = signal<StudentModel[]>([]);
  currentId = signal<number>(0);
  searchInput = signal<string>('');
  studentForEdit = signal<any>(null);

  constructor() {
    let data = localStorage.getItem('students');

    if (data) {
      this.students.set(JSON.parse(data));
    }

    this.currentId.set(this.students().length); //or save current id on localStorage

    effect(() => this.updateLocalStorage());
  }

  updateLocalStorage() {
    localStorage.setItem('students', JSON.stringify(this.students()));
  }

  addStudent(student: StudentModel) {
    this.currentId.update((val) => val + 1);
    this.students.update((val) => [...val, { ...student, id: this.currentId() }]);
  }

  isEmailUnique(email: string): boolean {
    return !this.students().some(
      (student) => student.email === email && student.id !== this.studentForEdit()?.id,
    );
  }

  isPhoneUnique(phone: string): boolean {
    return !this.students().some(
      (student) => student.phone === phone && student.id !== this.studentForEdit()?.id,
    );
  }

  deleteStudent(studentId: any) {
    this.students.update((val) => val.filter((student) => student.id != studentId));
    //we don't spreed the arr there because filter return new arr
  }

  getEditedStudent(student: any) {
    this.studentForEdit.set(student);
  }

  updateStudent(student: StudentModel) {
    this.students.update((val) =>
      val.map((std) => {
        if (std.id == student.id) {
          std = student;
          return { ...student };
        }
        return std;
      }),
    );
    this.studentForEdit.set(null);
  }
}
