import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { SimpleModalService } from 'ngx-simple-modal';
import { VideoComponent } from '../video/video.component';
import { Crumb } from 'src/app/@core/intefaces/breadcrumb-interface';

@Component({
  selector: 'ge-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']
})
export class BreadcrumbComponent implements OnInit {

  @Input() path!: Array<Crumb>;

  expanded: boolean = false;

  constructor(private modalService: SimpleModalService) { }

  ngOnInit(): void {
  }

  showVideo() {
    const tool = this.path[this.path.length - 1];

    this.modalService.addModal(VideoComponent, {
      title: tool.title.split(' - ')[1],
      video: tool.video
    })
  }

}
