import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Hero } from './components/hero/hero';
import { Series } from './components/series/series';
import { NewMovies } from './components/new-movies/new-movies';
import { Contact } from './components/contact/contact';

@NgModule({
  declarations: [App, Header, Footer, Hero, Series, NewMovies, Contact],
  imports: [BrowserModule, AppRoutingModule, RouterModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
