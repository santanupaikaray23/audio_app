import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/ssr';



const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering({
      maxResponseBodySize: 5 * 1024 * 1024
    })
  ]
};

export const config = mergeApplicationConfig(serverConfig);