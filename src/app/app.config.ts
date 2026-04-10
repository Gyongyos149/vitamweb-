/*
* File: app.config.ts
* Author: Szücs Gyöngyi
* Copyright: 2026, Szücs Gyöngyi
* Group: SzoftII-E
* Date: 2026-04-01
* Github: https://github.com/gyongyos149/
* Licenc: MIT
*/
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http'; // Ez kell!
import { route} from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(route),
    provideHttpClient() // Ez engedélyezi az API hívásokat
  ]
};