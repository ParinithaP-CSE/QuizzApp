import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from "../navbar/navbar";
import { Quizz } from '../quizz/quizz';
import { Router } from '@angular/router';
import { Quiz } from '../shared/quiz';
import { interval, Subscription } from 'rxjs';
@Component({
  selector: 'app-result',
  imports: [Navbar, CommonModule],
  templateUrl: './result.html',
  styleUrl: './result.css'
})
export class Result {
  constructor(public quizService: Quiz, private router: Router) { }

  ngOnInit() {
    
    if (parseInt(localStorage.getItem('qnProgress')!) == 10) {
      
      this.quizService.seconds = parseInt(localStorage.getItem('seconds')!);
      this.quizService.qnProgress = parseInt(localStorage.getItem('qnProgress')!);
      this.quizService.qns = JSON.parse(localStorage.getItem('qns')!);

      this.quizService.getAnswers().subscribe(
        (data: any) => {
          this.quizService.correctAnswerCount = 0;
          this.quizService.qns.forEach((e, i) => {
            if (e.Answer == data[i])
              this.quizService.correctAnswerCount++;
            e.correct = data[i];
          });
        }
      );
    } else {
      this.router.navigate(['/quiz']);
    }
  }
  
  onSubmit() {
    this.quizService.submitScore().subscribe(() => {
      this.router.navigate(['/thankyou']);
    });
  }

  restart() {
    localStorage.setItem('qnProgress', '0');
    localStorage.setItem('seconds', '0');
    localStorage.setItem('qns', '');
    this.router.navigate(['/quiz']);
  }
}
