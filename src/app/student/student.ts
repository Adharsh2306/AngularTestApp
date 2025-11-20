import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [CommonModule, FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {
  name: string = '';
  age: number | null = null;
  city: string = '';
  studs: { name: string; age: number | null; city: string }[] = [];
  msg: string = '';

  addStudent(): void {
    if (!(this.name && this.age !== null && this.city)) {
      this.msg = 'Please fill in all fields.';
      return;
    }
    let s = { name: this.name, age: this.age, city: this.city };

    this.studs.push(s);
    this.name = '';
    this.age = null;
    this.city = '';

    this.msg = 'Student details added successfully!';
  }

  showStudentDetails(): void {
    let details = this.studs
      .map((s) => `Name: ${s.name}, Age: ${s.age}, City: ${s.city}`)
      .join('<br />');
    this.msg = details ? details : 'No student details available.';
  }
}
