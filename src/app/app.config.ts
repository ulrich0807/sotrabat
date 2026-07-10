import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // On l'ajoute ICI, comme deuxième argument de provideRouter
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
    ),
  ],
};
