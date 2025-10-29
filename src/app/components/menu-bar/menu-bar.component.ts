import {Component, inject} from '@angular/core';
import {MenuItem} from 'primeng/api';
import {BadgeModule} from 'primeng/badge';
import {AvatarModule} from 'primeng/avatar';
import {InputTextModule} from 'primeng/inputtext';
import {CommonModule, NgOptimizedImage} from '@angular/common';
import {Menubar} from 'primeng/menubar';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-menu-bar',
  templateUrl: './menu-bar.component.html',
  standalone: true,
  imports: [BadgeModule, AvatarModule, InputTextModule, CommonModule, Menubar, NgOptimizedImage, TranslatePipe]
})
export class MenuBarComponent {
  private loginService = inject(LoginService);
  private translate = inject(TranslateService);

  protected items: MenuItem[] | undefined;
  protected isDarkMode = false;
  protected currentLang: string = 'fr';

  public constructor() {
    this.currentLang = this.translate.currentLang || this.translate.getDefaultLang() || 'fr';
  }

  protected logout() {
    this.loginService.logout();
  }

  protected toggleDarkMode() {
    const element = document.querySelector('html');
    if (!element) {
      console.warn('HTML element not found for toggling dark mode.');
      return;
    }
    element.classList.toggle('my-app-dark');
    this.isDarkMode = !this.isDarkMode;
  }

  protected switchLang(lang: string) {
    this.translate.use(lang);
    this.currentLang = lang;
  }
}
