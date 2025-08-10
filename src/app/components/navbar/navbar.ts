import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

    constructor() {
    window.addEventListener('scroll', () => {
      const nav = document.getElementById('NavBar');

      if (window.scrollY > 0) {
        nav?.classList.remove('py-4');
        nav?.classList.add('py-2');
      } else {
        nav?.classList.remove('py-2');
        nav?.classList.add('py-4');
      }
    });
  }

}
