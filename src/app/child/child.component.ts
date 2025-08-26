import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { User } from '../models/user.model';
import { ApiServiceService } from '../services/api-service.service';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.scss'
})
export class ChildComponent {

@Input() message!:User;

@Output() idSelect = new EventEmitter<string>();

userService = inject(ApiServiceService)

deletedUser(id:string){
  this.userService.deleteUser(id).subscribe((data:User)=>{
    console.log("deleted user is ",data);
  })
}

sendData(id:string){
  this.deletedUser(id);
  this.idSelect.emit(id);
  console.log("my id ",id);
}

}
