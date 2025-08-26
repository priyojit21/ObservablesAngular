import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApiServiceService } from './services/api-service.service';
import { User } from './models/user.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChildComponent } from "./child/child.component";

@Component({
  selector: 'app-root',
  standalone: true,  // ✅ mark component as standalone
  imports: [RouterOutlet, ReactiveFormsModule, CommonModule, ChildComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']   // ✅ fixed (plural, array)
})
export class AppComponent {
  title = 'angular_tut';
  // users: User[] = [];
users = signal<User[]>([])


  // ✅ inject FormBuilder properly
  private fb = inject(FormBuilder);
  apiser = inject(ApiServiceService);

  // ✅ initialize form after fb is available
  userForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [
      Validators.required,
      Validators.pattern(/^[6-9]\d{9}$/)   // ✅ Indian phone regex
    ]],
    username: ['', [
      Validators.required,
      Validators.pattern(/^[a-zA-Z0-9_]{5,15}$/)   // ✅ alphanumeric + underscore, 5–15 chars
    ]]
  });

  get f() {
    return this.userForm.controls;
  }

  ngOnInit() {
    this.apiser.getUsers().subscribe((data: User[]) => {
      this.users.set(data);
      console.log('my data', this.users);
    });
  }

  //removing users
  removeUser(id:string){
    const updated = this.users().filter(emp=>emp.id!==id);
    this.users.set(updated);
  }

  onSubmit() {
    if (this.userForm.valid) {
      console.log('Form submitted:', this.userForm.value);
      const user: User = this.userForm.value as User;
      this.apiser.saveUsers(user).subscribe((data:User)=>{
        console.log("added",user);
      })
    } else {
      // forces all validation errors to show
      this.userForm.markAllAsTouched();
    }
  }
}
