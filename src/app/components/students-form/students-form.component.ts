import { StudentService } from './../../services/student.service';
import { Component, computed, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import Swal from 'sweetalert2';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-students-form',
  imports: [FormsModule, NgClass],
  templateUrl: './students-form.component.html',
  styleUrl: './students-form.component.scss',
})
export class StudentsFormComponent {
  studentService = inject(StudentService);
  emailExists = false;
  phoneExists = false;
  formType = computed(() => (this.studentService.studentForEdit() ? 'Edit' : 'Add'));

  fireForm(form: NgForm) {
    this.checkEmail(form.value.email);
    this.checkPhone(form.value.phone);

    if (this.formType() == 'Add') {
      if (form.valid && this.isUnique(form)) {
        this.studentService.addStudent(form.value);

        form.reset();

        this.emailExists = false;
        this.phoneExists = false;

        Swal.fire({
          title: 'Student Added!',
          text: 'Student has been added successfully.',
          icon: 'success',
          background: '#1B1314',
          color: '#F5EBDD',
          iconColor: '#BF965E',
          confirmButtonText: 'Okay',
          confirmButtonColor: '#BF965E',
          customClass: {
            popup: 'add-popup',
            title: 'add-title',
            confirmButton: 'add-button',
          },
        });
      }
    } else {
      if (form.valid && this.isUnique(form)) {
        this.studentService.updateStudent(form.value);

        form.reset();

        this.emailExists = false;
        this.phoneExists = false;

        Swal.fire({
          title: 'Student Edited!',
          text: 'Student Edited successfully.',
          icon: 'success',
          background: '#1B1314',
          color: '#F5EBDD',
          iconColor: '#BF965E',
          confirmButtonText: 'Okay',
          confirmButtonColor: '#BF965E',
          customClass: {
            popup: 'add-popup',
            title: 'add-title',
            confirmButton: 'add-button',
          },
        });
      }
    }
  }

  isUnique(form: NgForm) {
    let currentStudent = this.studentService.studentForEdit();

    if (currentStudent) {
      return (
        (form.value.email === currentStudent.email && form.value.phone === currentStudent.phone) ||
        (this.studentService.isEmailUnique(form.value.email) &&
          this.studentService.isPhoneUnique(form.value.phone))
      );
    }

    return (
      this.studentService.isEmailUnique(form.value.email) &&
      this.studentService.isPhoneUnique(form.value.phone)
    );
  }

  checkEmail(email: string) {
    this.emailExists = !this.studentService.isEmailUnique(email);
  }

  checkPhone(phone: string) {
    this.phoneExists = !this.studentService.isPhoneUnique(phone);
  }
}
