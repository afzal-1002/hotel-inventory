import { AfterContentInit, Component, ContentChild, OnInit, ViewChild } from '@angular/core';
import { FooterComponent } from '../header-footer/footer/footer.component';

@Component({
  selector: 'app-container',
  imports: [],
  templateUrl: './container.component.html',
  styleUrl: './container.component.css'
})


export class ContainerComponent implements OnInit, AfterContentInit {

  @ContentChild(FooterComponent) footerComponent! : FooterComponent;


  ngAfterContentInit(): void {
    console.log("After Content Init!");
   this.footerComponent.title = 'Footer Title from Container';
   this.footerComponent.name = 'Footer Name from Container';
  }
  ngOnInit(): void {
  }

}
