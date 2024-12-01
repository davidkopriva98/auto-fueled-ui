import { AppComponent } from './app/app.component';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, appConfig).catch((err) => {
	/*console.error(err)*/
	/* TODO add bootstrapApplication with empty page - check other project */
});
