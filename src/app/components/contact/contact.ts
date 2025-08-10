import { Component } from '@angular/core';
import { Footer } from "../footer/footer";
import { Information } from "../information/information";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ Footer, Information,FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  
userText:string = ""
userText2:string = ""
userText3:string = ""
userText4:string = ""

check(){
  if (this.userText != "") {
    console.log("hello")
    window.document.querySelector('h6')?.classList.remove("z-n1")
    window.document.querySelector('h6')?.classList.add("z-1")
    window.document.querySelector('h6')?.classList.remove("active")
    window.document.querySelector('h6')?.classList.remove("pt-4")
  } else{
    console.log("not working");
    window.document.querySelector('h6')?.classList.add("z-n1")
    window.document.querySelector('h6')?.classList.remove("z-1")
    window.document.querySelector('h6')?.classList.add("active")
    window.document.querySelector('h6')?.classList.add("pt-4")
  }
}
check2(){
  if (this.userText2 != "") {
    console.log("hello")
    window.document.querySelector('#text2')?.classList.remove("z-n1")
    window.document.querySelector('#text2')?.classList.add("z-1")
    window.document.querySelector('#text2')?.classList.remove("active")
    window.document.querySelector('#text2')?.classList.remove("pt-4")
  } else{
    console.log("not working");
    window.document.querySelector('#text2')?.classList.add("z-n1")
    window.document.querySelector('#text2')?.classList.remove("z-1")
    window.document.querySelector('#text2')?.classList.add("active")
    window.document.querySelector('#text2')?.classList.add("pt-4")
  }
}
check3(){
  if (this.userText3 != "") {
    console.log("hello")
    window.document.querySelector('#text3')?.classList.remove("z-n1")
    window.document.querySelector('#text3')?.classList.add("z-1")
    window.document.querySelector('#text3')?.classList.remove("active")
    window.document.querySelector('#text3')?.classList.remove("pt-4")
  } else{
    console.log("not working");
    window.document.querySelector('#text3')?.classList.add("z-n1")
    window.document.querySelector('#text3')?.classList.remove("z-1")
    window.document.querySelector('#text3')?.classList.add("active")
    window.document.querySelector('#text3')?.classList.add("pt-4")
  }
}
check4(){
  if (this.userText4 != "") {
    console.log("hello")
    window.document.querySelector('#text4')?.classList.remove("z-n1")
    window.document.querySelector('#text4')?.classList.add("z-1")
    window.document.querySelector('#text4')?.classList.remove("active")
    window.document.querySelector('#text4')?.classList.remove("pt-4")
  } else{
    console.log("not working");
    window.document.querySelector('#text4')?.classList.add("z-n1")
    window.document.querySelector('#text4')?.classList.remove("z-1")
    window.document.querySelector('#text4')?.classList.add("active")
    window.document.querySelector('#text4')?.classList.add("pt-4")
  }
}
}
