import { Component } from '@angular/core';
import { Footer } from "../footer/footer";
import { Information } from "../information/information";

@Component({
  selector: 'app-about',
  imports: [Footer, Information],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

}
