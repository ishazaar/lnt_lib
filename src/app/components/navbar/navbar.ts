import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports:[
CommonModule,
RouterModule,
MatToolbarModule,
MatButtonModule,
MatIconModule,
MatMenuModule,
MatFormFieldModule,
MatInputModule
],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})

export class NavbarComponent {}