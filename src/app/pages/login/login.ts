import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  userForm: FormGroup = new FormGroup({
    username: new FormControl(''),
    password: new FormControl(''),
  });
  route = inject(Router);
  onLogin() {
    const formValue = this.userForm.value;
    if (formValue.username === 'admin' && formValue.password === '1234') {
      this.route.navigateByUrl('/dashboard');
    } else {
      alert('username or password is incorrect');
    }
  }
}
