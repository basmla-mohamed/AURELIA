import { TableComponent } from './../table/table.component';
import { StudentsFormComponent } from '../students-form/students-form.component';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';

@Component({
  imports: [StudentsFormComponent, TableComponent, FormsModule],
  selector: 'app-students-section',
  styleUrl: './students-section.component.scss',
  templateUrl: './students-section.component.html',
})
export class StudentsSectionComponent {
  studentService = inject(StudentService);
}
