import { Routes } from '@angular/router';
import { Register } from './register/register';
import { Quizz } from './quizz/quizz';
import { Result } from './result/result';
import { authGuard } from './auth/auth-guard';
import { Thankyou } from './thankyou/thankyou';

export const routes: Routes = [
    { path: 'register', component: Register },
    { path: 'quiz', component: Quizz, canActivate: [authGuard] },
    { path: 'result', component: Result, canActivate: [authGuard] },
    { path: '', redirectTo: '/register', pathMatch: 'full' },
    { path: 'thankyou', component: Thankyou }
];
