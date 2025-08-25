import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Quiz } from '../shared/quiz';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  standalone: true,
  styleUrl: './register.css'
})
export class Register {
  emailPattern = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$";
  
  constructor(private qService: Quiz, private route:Router) { }
  
  OnSubmit(name: string, email: string) {
    this.qService.insertParticipant(name, email).subscribe( //line no 19
      (data: any) => {
        localStorage.clear();
        localStorage.setItem('participant', JSON.stringify(data));
        this.route.navigate(['/quiz']);
      })
  }
}