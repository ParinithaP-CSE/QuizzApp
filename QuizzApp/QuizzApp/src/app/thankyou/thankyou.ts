import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-thankyou',
  imports: [],
  templateUrl: './thankyou.html',
  styleUrl: './thankyou.css'
})
export class Thankyou implements OnInit, OnDestroy {
  counter: number = 5;
  private subscription!: Subscription;

  constructor(private router: Router) { }

  ngOnInit(): void {
    // start countdown
    this.subscription = interval(1000).subscribe(() => {
      this.counter--;

      if (this.counter === 0) {
        this.router.navigate(['register']);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      localStorage.removeItem("qnProgress");
      localStorage.removeItem("qns");
      localStorage.removeItem("seconds");
      localStorage.removeItem("participant");
      this.subscription.unsubscribe();
    }
  }
}
