import {ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection} from '@angular/core';
import {provideRouter} from '@angular/router';
import {routes} from './app.routes';
import {provideAnimationsAsync} from '@angular/platform-browser/animations/async';
import {providePrimeNG} from 'primeng/config';
import Aura from '@primeuix/themes/aura'; // Aura, Material, Lara and Nora
import {definePreset} from '@primeuix/themes';
import {MessageService} from 'primeng/api';

const MyPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{teal.50}',
      100: '{teal.100}',
      200: '{teal.200}',
      300: '{teal.300}',
      400: '{teal.400}',
      500: '{teal.500}',
      600: '{teal.600}',
      700: '{teal.700}',
      800: '{teal.800}',
      900: '{teal.900}',
      950: '{teal.950}'
    }
  }
});


export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAnimationsAsync(),
    MessageService,
    providePrimeNG({
      theme: {
        preset: MyPreset,
        options: {
          cssLayer: {
            name: 'primeng',
            order: 'properties, theme, base, primeng, components, utilities'
          }
        }
      },
      license: 'eyJpZCI6IjFjNGUzMzY1LWM3YWItNDJhZS1hOTMyLWI3N2E4OWVlZGU4MCIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTU5MTIzNDMsImV4cCI6MTgyNzQ0ODM0M30.FfA8c6uaQKuTW7PzWgTIEN9IGO9qp6owej3UZkGXEIFxfGZKqOHc4hgx9U73MUGgNi54TQfPAtvswEzYJf2rCg'
    })
  ]
};
