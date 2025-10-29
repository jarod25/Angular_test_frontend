import {Component} from '@angular/core';
import {CreateOrUpdateComponent} from '@app/components/create-or-update/create-or-update.component';

@Component({
  selector: 'app-create-view',
  imports: [
    CreateOrUpdateComponent
  ],
  templateUrl: './create-view.component.html',
})
export class CreateViewComponent {

}
