import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [], // Eliminamos CarruselComponent
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  title: string = 'COVID-19 DATA ANALYSIS';
  welcomeMessage: string = 'Exploración avanzada de tendencias globales y métricas críticas mediante agregaciones en MongoDB.';
}