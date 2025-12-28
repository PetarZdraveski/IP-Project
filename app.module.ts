import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { AddProgressComponent } from './add-progress.component';
import { StatsComponent } from './stats.component';
import { ApiKeyInterceptor } from './api-key.interceptor';

const routes: Routes = [
  { path: '', redirectTo: '/add-progress', pathMatch: 'full' },
  { path: 'add-progress', component: AddProgressComponent },
  { path: 'stats', component: StatsComponent }
];

@NgModule({
  declarations: [
    AppComponent,
    AddProgressComponent,
    StatsComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: ApiKeyInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }