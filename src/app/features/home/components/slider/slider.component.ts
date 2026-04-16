import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-slider',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SliderComponent {
  @ViewChild('swiperContainer') swiperContainer!: ElementRef;

  nextSlide() {
    this.swiperContainer.nativeElement.swiper.slideNext();
  }

  prevSlide() {
    this.swiperContainer.nativeElement.swiper.slidePrev();
  }
}
