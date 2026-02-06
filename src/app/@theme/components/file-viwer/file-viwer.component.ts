import { Component, Input, OnInit } from '@angular/core';
import { SimpleModalComponent } from 'ngx-simple-modal';
import { UtilsService } from 'src/app/@core/services/utils.service';

import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'ge-file-viwer',
  templateUrl: './file-viwer.component.html',
  styleUrls: ['./file-viwer.component.scss']
})
export class FileViwerComponent extends SimpleModalComponent<{ url: any, extension?: string, fromUrl?: boolean }, any> implements OnInit {

  @Input() url!: any;
  @Input() extension!: string;

  @Input() fromUrl?: boolean;

  type!: string;

  constructor(private utils: UtilsService, private sanitizer: DomSanitizer) {
    super();

  }

  ngOnInit(): void {
    if (!this.extension) {
      this.extension = this.utils.getExtensionFromUrl(this.url);
    }

    this.type = this.utils.getFileType(this.extension).type;

    console.warn('type', this.type)
    console.warn('extension', this.extension)
    console.warn('Link', this.url)
  }

  download(url: string) {
    if (!url.includes('http')) return;
    window.open(url);
  }

}
