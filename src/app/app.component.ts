import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotFoundError } from 'rxjs';
// import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent  implements OnInit{
  isNewUser:boolean = false;
  userObj: User  = new User();
  userList : User [] = [];
  localKey : string = "licalstorageApp";

  ngOnInit(): void {
    
    
    const localDta = localStorage.getItem(this.localKey);
    if (localDta != null ){
      this.userList = JSON.parse(localDta)

    }
  }

  changeView (){
    this.isNewUser = !this.isNewUser;
  }
// la fonction pour editer la carte ou oe user 
  OnEdit(data: User){
      this.userObj  = data
      this.changeView()
  }

    onUpdate(){
    const record = this.userList.find(m =>m.UserId == this.userObj.UserId)
    if(record != undefined){
           record.city  = this.userObj.city
          record.fname =  this.userObj.fname
    }
    this.storeData()
    this.changeView();


  }

  storeData(){
       localStorage.setItem(this.localKey,JSON.stringify(this.userList))
  }


  OnDelete(userId: number){
    const Isdelete = confirm("Are you you want to Delete?")
    if(Isdelete){
      const index = this.userList.findIndex(m =>m.UserId == userId);
      this.userList.splice(index,1)
      this.storeData();
    }
  }

onSave(){
  this.userObj.UserId = this.userList.length + 1;
  this.userList.push({...this.userObj}); // copie les données
  this.storeData()
  this.userObj = new User(); // reset seulement après l'enregistrement
  this.changeView();
}

}

// ici on a cree une interface sans generer l'interface
//  du client apres on a initialiser ces models
class User {
  UserId:number;
  fname:string;
  lname:string;
  uName:string;
  city:string;
  state: string;
  zipCode:string;
  IsAgree:boolean;

  constructor (){
    this.UserId = 0;
    this.fname = "";
    this.lname ="";
    this.uName = "";
    this.IsAgree = false;
    this.state = "";
    this.zipCode = "";
    this.city = "";
  }

}