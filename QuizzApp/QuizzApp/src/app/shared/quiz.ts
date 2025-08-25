import { Time } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class Quiz {
  //properties
  readonly rootURL = 'https://localhost:44383/';
  qns: any[];
  seconds: number;
  timer: any;
  qnProgress: number;
  correctAnswerCount: number = 0;

  //HelperMethods
  constructor(private http: HttpClient) {
    // Initialize properties if needed
  }
  //http methods
  insertParticipant(name: string, email: string) {
    var body =
    {
      Name: name,
      Email: email
    }
    return this.http.post(this.rootURL + 'api/InsertParticipant', body);
  }

  getQuestions() {
    return this.http.get(this.rootURL + 'api/Questions');
  }

  displayTimeElapsed() {
    if (!this.seconds && this.seconds !== 0) return '00:00:00';
    const hours = Math.floor(this.seconds / 3600);
    const minutes = Math.floor((this.seconds % 3600) / 60);
    const seconds = Math.floor(this.seconds % 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  getAnswers() {
    var body = this.qns.map(x => x.QnID);
    return this.http.post(this.rootURL + "api/Answers", body);
  }

  getParticipantName() {
    var participant = JSON.parse(localStorage.getItem('participant') || '{}');
    return participant.Name;
  }

  submitScore() {
    var body = JSON.parse(localStorage.getItem('participant') || '{}');
    body.Score = this.correctAnswerCount;
    body.TimeTaken = this.displayTimeElapsed();
    return this.http.post(this.rootURL + 'api/UpdateOutput', body);
  }
}
