import {Component, inject, OnInit, signal} from '@angular/core';
import {CreateOrUpdateComponent} from '@app/components/create-or-update/create-or-update.component';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-edit-view',
  imports: [
    CreateOrUpdateComponent
  ],
  templateUrl: './edit-view.component.html',
})
export class EditViewComponent implements OnInit {

  private route = inject(ActivatedRoute);

  protected userId = signal<number>(0);

  public ngOnInit() {
    this.userId.set(Number(this.route.snapshot.paramMap.get('id')));
  }

}
