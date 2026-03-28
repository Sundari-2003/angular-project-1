// This is a simple component to demonstrate the use of signals in Angular
// It randomly selects a user from a list of dummy users and displays their information

// **********************************************************************************************

// import { Component , signal , computed } from '@angular/core';

// import { DUMMY_USERS } from '../dummy-users';
// const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
// @Component({
//   selector: 'app-user',
//   standalone: true,
//   imports: [],
//   templateUrl: './user.component.html',
//   styleUrls: ['./user.component.css']
// })
// export class UserComponent {
//   selectedUser = signal(DUMMY_USERS[randomIndex]); 

//   // get ImagePath() {
//   //   return 'assets/users/' + this.selectedUser.avatar
//   // }  // This is a getter method to get the image path without signal


//   // Using computed to get the image path for Signal
//   imagePath = computed(() => 'assets/users/' + this.selectedUser().avatar);
//   onSelectUser(){
//     const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
//     this.selectedUser.set(DUMMY_USERS[randomIndex]);
//   }
// }

// **********************************************************************************************

// ----- Using the Angular Input and Output decorators to pass data and emit events ------------
import { Component, computed, EventEmitter, Input , input, Output , output } from '@angular/core';

// type User = {
//     id: string;
//     avatar : string;
//     name : string;
//   };

interface User {

    id: string;
    avatar : string;
    name : string;
  
}

import { DUMMY_USERS } from '../dummy-users';
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {

  // @Input({required: true}) id!: string ;
  // @Input({required: true}) avatar!: string;
  // @Input({required: true}) name!: string;

  // Now we are going to get as user object
  @Input({required: true}) user! : User;

  @Output() select = new EventEmitter();
  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }

  onSelectUser(){
    this.select.emit(this.user.id);
  }

  // Using signal and computed to get the image path
  // ************************************************ 
  // avatar = input.required<string>();
  // name = input.required<string>();

  // imagePath = computed(() => {
  //   return 'assets/users/' + this.avatar();

  // });

  // ************************************************ 

  
}


// **********************************************************************************************
// *  Using Output signal to emit events
// ***************************************************************************
  
// import { Component, computed, EventEmitter, Input , input, Output , output } from '@angular/core';

// import { DUMMY_USERS } from '../dummy-users';
// @Component({
//   selector: 'app-user',
//   standalone: true,
//   imports: [],
//   templateUrl: './user.component.html',
//   styleUrls: ['./user.component.css']
// })
// export class UserComponent {

//   @Input({required: true}) id!: string ;
//   @Input({required: true}) avatar!: string;
//   @Input({required: true}) name!: string;

// select = output<string>(); // This is not signal till now!

//   get imagePath() {
//     return 'assets/users/' + this.avatar;
//   }

//   onSelectUser(){
//     this.select.emit(this.id);
//   }
// }

// **********************************************************************************************