import { Component ,AfterViewInit, QueryList, ViewChildren, ElementRef, OnInit} from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import gsap from 'gsap';
import * as AOS from 'aos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit  ,OnInit  {
  ngOnInit(): void {
    AOS.init(
      {
       duration: 2000,
      }
    );
  }


    ngAfterViewInit(): void {
 const els = this.letters.toArray().map(l => l.nativeElement);

  gsap.fromTo(els, 
    { y: 50, opacity: 0 },   // الحالة الابتدائية
    { y: 0, opacity: 1,      // الحالة النهائية
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.2
    }
  );


   const elss = this.icons.toArray().map(i => i.nativeElement);

    gsap.from(elss, {
      scale: 0,          // يبدأ صغير
      opacity: 0,        // يبدأ شفاف
      duration: 0.6,
      ease: "back.out(1.7)", // حركة bounce لطيفة
      stagger: 0.2       // كل أيقونة تتأخر عن اللي قبلها 0.2 ثانية
    });
}
  @ViewChildren('letter') letters!: QueryList<ElementRef>;
    @ViewChildren('icon', { read: ElementRef }) icons!: QueryList<ElementRef>;


  // title = 'Pankingdom_Real_Estate';
  
}
