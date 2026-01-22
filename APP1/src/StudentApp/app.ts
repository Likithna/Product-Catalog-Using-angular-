import { Component, signal } from '@angular/core';
import { Student } from '../models/model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})

export class StudentApp {

  students: Student[] = [
    {name:'Hemish', subject:'Math',grade:60},
    {name:'Krish', subject:'Science',grade:55},
    {name:'Joel', subject:'History',grade:36},
    {name:'IronMan', subject:'English',grade:20},
    {name:'HomeLander', subject:'Art',grade:95},
  ];

  filter: 'all' | 'pass' | 'fail' = 'all';
  sortAsc: boolean = true;

  get filteredStudents(): Student[] {
    return this.students.filter(student => {
      if (this.filter === 'pass') return student.grade >= 35;
      if (this.filter === 'fail') return student.grade < 35;
      return true;
  })
    .sort((a, b) => this.sortAsc ? a.grade - b.grade : b.grade - a.grade);
  }

  getClassForGrade(grade: number): string {
    return grade >= 35 ? 'pass' : 'fail';
  }

  getGradeCategory(grade: number): string {
    if (grade >= 75) return 'Distinction';
    if (grade >= 60) return 'First Class';
    if (grade >= 50) return 'Second Class';
    if (grade >= 35) return 'Pass';
    return 'Fail';
  }
}