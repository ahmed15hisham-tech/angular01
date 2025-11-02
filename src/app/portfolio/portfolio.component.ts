import { Component } from '@angular/core';
import { ShaklComponent } from "../shakl/shakl.component";

@Component({
  selector: 'app-portfolio',
  imports: [ShaklComponent],
  standalone: true,
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css',
})
export class PortfolioComponent {

  protimages=[
    '/image/poert1.png',
    '/image/port2.png',
    '/image/port3.png',
    '/image/poert1.png',
    '/image/port2.png',
    '/image/port3.png',
  ];

  isShown = false;
  selectedImage: any; 

  show(img: any) {
    this.selectedImage = img;
    this.isShown = true;
  }

  close() {
    this.isShown = false;
  }
}


