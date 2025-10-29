import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {MenuBarComponent} from '@app/components/menu-bar/menu-bar.component';
import {ConfirmPopupModule} from 'primeng/confirmpopup';
import {TranslateModule, TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    MenuBarComponent,
    ConfirmPopupModule,
    TranslateModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang('fr');
    this.translate.use('fr');
  }
}
