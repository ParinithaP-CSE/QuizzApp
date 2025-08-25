import { Component } from '@angular/core';
import { Quiz } from '../shared/quiz';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  constructor(private quizService: Quiz, private router: Router) { }

  SignOut() {
    localStorage.removeItem("qnProgress");
    localStorage.removeItem("qns");
    localStorage.removeItem("seconds");
    localStorage.removeItem("participant");
    clearInterval(this.quizService.timer);
    this.router.navigate(["/register"]);

  }

}
