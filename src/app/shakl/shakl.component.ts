import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-shakl',
  imports: [],
  templateUrl: './shakl.component.html',
  styleUrl: './shakl.component.css',
})
export class ShaklComponent {
   @Input() color: string = 'black'; 

}
