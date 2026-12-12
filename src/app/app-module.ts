import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { CommonModule } from '@angular/common';
import { ForgotPassword } from './auth/forgot-password/forgot-password';
import { Resetpassword } from './auth/resetpassword/resetpassword';
import { Signup } from './auth/signup/signup';
import { LoginPage } from './auth/login-page/login-page';

@NgModule({
  declarations: [App, ForgotPassword, Resetpassword, Signup, LoginPage],
  imports: [BrowserModule, AppRoutingModule, CommonModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
