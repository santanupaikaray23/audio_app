
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MainLayoutComponent } from './main-layout-component';

import {homeComponent } from './home-component/home-component';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
        {
        path: 'homeComponent',
        component: homeComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainLayoutRoutingModule {}
