import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MainLayoutRoutingModule } from './main-layout-routing-module';
import { MainLayoutComponent } from './main-layout-component';
import { UserHeader } from './user-header/user-header';
import { homeComponent } from './home-component/home-component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';


@NgModule({
  declarations: [MainLayoutComponent, UserHeader, homeComponent],
  imports: [CommonModule, MainLayoutRoutingModule, RouterModule,
      MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatListModule,
    MatButtonModule],
})
export class MainLayoutModule {}
