import { StudentsSectionComponent } from './components/students-section/students-section.component';
import { FooterComponent } from './components/footer/footer.component';
import { TableComponent } from './components/table/table.component';
import { StudentsFormComponent } from './components/students-form/students-form.component';
import { HomeComponent } from './components/home/home.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [
    FormsModule,
    NavbarComponent,
    HomeComponent,
    StudentsFormComponent,
    TableComponent,
    FooterComponent,
    StudentsSectionComponent,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-app-module');
}
