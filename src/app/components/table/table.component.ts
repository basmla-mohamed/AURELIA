import { Component, computed, inject, input, signal } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  imports: [FormsModule],
  selector: 'app-table',
  styleUrl: './table.component.scss',
  templateUrl: './table.component.html',
})
export class TableComponent {
  studentsService = inject(StudentService);
  search = input.required<any>();

  StudentsAfterFilter = computed(() => {
    return this.studentsService.students().filter((student) => {
      return (
        student.id.toString().toLocaleLowerCase().includes(this.search().toLocaleLowerCase()) ||
        student.age.toString().toLocaleLowerCase().includes(this.search().toLocaleLowerCase()) ||
        student.firstName.toLocaleLowerCase().includes(this.search().toLocaleLowerCase()) ||
        student.email.toLocaleLowerCase().includes(this.search().toLocaleLowerCase()) ||
        student.lastName.toLocaleLowerCase().includes(this.search().toLocaleLowerCase()) ||
        student.phone.toString().toLocaleLowerCase().includes(this.search().toLocaleLowerCase())
      );
    });
  });

  removeStudent(student: any) {
    Swal.fire({
      title: `Delete  ${student.firstName} ?`,
      text: `Are you sure you want to remove ${student.firstName} from your records?`,
      icon: 'warning',
      iconColor: '#720707',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#720707',
      cancelButtonColor: '#6c757d',
      background: '#1B1314',
      color: '#F5EBDD',
      customClass: {
        htmlContainer: 'des',
        popup: 'delete-popup',
        title: 'delete-title',
        cancelButton: 'delete-cancel',
        confirmButton: 'delete-confirm',
      },
    }).then((val) => {
      if (val.isConfirmed) {
        this.studentsService.deleteStudent(student.id);
      }
    });
  }
}
