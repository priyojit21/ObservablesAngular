import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class ApiServiceService {

  constructor(private http:HttpClient) { }

  private baseUrl = "http://localhost:3000/users";

  //get api
  getUsers():Observable<User[]>{
    return this.http.get<User[]>(this.baseUrl);
  }

  //post api
  saveUsers(user:User):Observable<User>{
    return this.http.post<User>(this.baseUrl,user);
  }

  //delete api
  deleteUser(id:string):Observable<User>{
    return this.http.delete<User>(this.baseUrl+"/"+id);
  }



}
