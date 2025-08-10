import { Component } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { Footer } from "../footer/footer";
import { Information } from "../information/information";

@Component({
  selector: 'app-home',
  imports: [Footer, Information],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  homeimagePath:string = "./Images/avataaars.svg"
}

// const NavBar = ;

// if (window.scrollY > 0) {
//   document.querySelector('#NavBar')?.classList.remove('py-4');
//   console.log('hello world');
//   // NavBar?.classList.add("py-2")
// }
// if (window.scrollY == 0) {
//   console.log(document.querySelector('#NavBar'));
//   document.querySelector('#NavBar')?.classList.remove('py-4');
//   console.log('hello00000000000 world');
//   // NavBar?.classList.add("py-2")
// }
