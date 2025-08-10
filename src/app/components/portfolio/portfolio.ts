import { Component } from '@angular/core';
import { Footer } from "../footer/footer";
import { Information } from "../information/information";

@Component({
  selector: 'app-portfolio',
  imports: [Footer, Information],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {
imagePath1:string ="./Images/imgi_1_port1.png"
imagePath2:string ="./Images/imgi_2_port2.png"
imagePath3:string ="./Images/imgi_3_port3.png"

constructor (){
  window.addEventListener('click', ()=> {
      const imgBtn1 = document.getElementById('ImageCard1');
      const bImg1 = document.querySelector('#BigImg1')
      imgBtn1?.addEventListener('click',function () {
        bImg1?.classList.remove("d-none")
        bImg1?.classList.add("d-flex")
      })
    })
  window.addEventListener('click', ()=> {
      const imgBtn4 = document.getElementById('ImageCard4');
      const bImg1 = document.querySelector('#BigImg1')
      imgBtn4?.addEventListener('click',function () {
        bImg1?.classList.remove("d-none")
        bImg1?.classList.add("d-flex")
      })
    })
  window.addEventListener('click', ()=> {
      const bImg1 = document.querySelector('#BigImg1')
      bImg1?.addEventListener('click',function (e) {
        if (e.target == e.currentTarget) {
          bImg1?.classList.remove("d-flex")
          bImg1?.classList.add("d-none")
        }
      })
    })
  window.addEventListener('click', ()=> {
      const imgBtn2 = document.getElementById('ImageCard2');
      const bImg2 = document.querySelector('#BigImg2')
      imgBtn2?.addEventListener('click',function () {
        bImg2?.classList.remove("d-none")
        bImg2?.classList.add("d-flex")
      })
    })
  window.addEventListener('click', ()=> {
      const imgBtn5 = document.getElementById('ImageCard5');
      const bImg2 = document.querySelector('#BigImg2')
      imgBtn5?.addEventListener('click',function () {
        bImg2?.classList.remove("d-none")
        bImg2?.classList.add("d-flex")
      })
    })
  window.addEventListener('click', ()=> {
      const bImg2 = document.querySelector('#BigImg2')
      bImg2?.addEventListener('click',function (e) {
        if (e.target == e.currentTarget) {
          bImg2?.classList.remove("d-flex")
          bImg2?.classList.add("d-none")
        }
      })
    })
  window.addEventListener('click', ()=> {
      const imgBtn3 = document.getElementById('ImageCard3');
      const bImg3 = document.querySelector('#BigImg3')
      imgBtn3?.addEventListener('click',function () {
        bImg3?.classList.remove("d-none")
        bImg3?.classList.add("d-flex")
      })
    })
  window.addEventListener('click', ()=> {
      const imgBtn6 = document.getElementById('ImageCard6');
      const bImg3 = document.querySelector('#BigImg3')
      imgBtn6?.addEventListener('click',function () {
        bImg3?.classList.remove("d-none")
        bImg3?.classList.add("d-flex")
      })
    })
  window.addEventListener('click', ()=> {
      // const imgBtn = document.getElementById('ImageCard');
      const bImg3 = document.querySelector('#BigImg3')
      bImg3?.addEventListener('click',function (e) {
        if (e.target == e.currentTarget) {
          bImg3?.classList.remove("d-flex")
          bImg3?.classList.add("d-none")
        }
      })
    })
  }
}
