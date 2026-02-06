import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { SimpleModalComponent } from 'ngx-simple-modal';

@Component({
  selector: 'ge-video050102002',
  templateUrl: './video.component.html',
  styleUrls: ['./video.component.scss']
})
export class Video050102002Component extends SimpleModalComponent<{ video: string, title: string }, any> implements OnInit {

  title!: string;
  video!: string;

  constructor(public sanitizer: DomSanitizer) {
    super();
  }

  ngOnInit(): void {

  }


  get url() {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.video);
  }
}

