import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { Router } from '@angular/router';
import { Quiz } from '../shared/quiz';

@Component({
  selector: 'app-quizz',
  imports: [Navbar, CommonModule],
  templateUrl: './quizz.html',
  styleUrl: './quizz.css'
})
export class Quizz {


  constructor(private router: Router, public quizService: Quiz) { }

  ngOnInit() {
    if (parseInt(localStorage.getItem('seconds')!) > 0) {
      this.quizService.seconds = parseInt(localStorage.getItem('seconds')!);
      this.quizService.qnProgress = parseInt(localStorage.getItem('qnProgress')!);
      this.quizService.qns = JSON.parse(localStorage.getItem('qns')!);
      if (this.quizService.qnProgress == 10)
        this.router.navigate(['/result']);
      else
        this.startTimer();
    } else {
      
      this.quizService.seconds = 0;
      this.quizService.qnProgress = 0;
      this.quizService.getQuestions().subscribe(
        (data: any) => {
        this.quizService.qns = data;
        this.startTimer();
      }
    );
    }
  }
  
  startTimer() {
    this.quizService.timer = setInterval(() => {
      this.quizService.seconds++;
      localStorage.setItem('seconds', this.quizService.seconds.toString());
    }, 1000);
  }

  ngOnDestroy() {
    if (this.quizService.timer) {
      clearInterval(this.quizService.timer);
    }
  }

  Answer(_qid: number, _Choice: number) {
    this.quizService.qns[this.quizService.qnProgress].Answer = _Choice;
    localStorage.setItem('qns', JSON.stringify(this.quizService.qns));
    this.quizService.qnProgress++;
    localStorage.setItem('qnProgress', this.quizService.qnProgress.toString());
    if (this.quizService.qnProgress == 10) {
      clearInterval(this.quizService.timer);
      this.router.navigate(['/result']);
    }
  }

}
