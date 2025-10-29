import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from '@app/app.component';
import { appConfig } from '@app/app.config';
import '@fortawesome/fontawesome-free/js/all.min.js';

bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error(err));
