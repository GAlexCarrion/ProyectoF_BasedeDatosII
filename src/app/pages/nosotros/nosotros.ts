import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './nosotros.html',
  styleUrls: ['./nosotros.css']
})
export class Nosotros {
  // URL base del dashboard de comparativa de países
  baseUrl: string = "https://charts.mongodb.com/charts-taller-covid-izbijcu/embed/dashboards?id=67f9dec7-56a0-4543-b7a4-62c29e224cb6&theme=light&autoRefresh=true&maxDataAge=14400&showTitleAndDesc=false&scalingWidth=fixed&scalingHeight=fixed";
  
  urlChart: SafeResourceUrl;
  paisBusqueda: string = '';

  constructor(private sanitizer: DomSanitizer) {
    // Inicializamos el gráfico cargando la URL base al empezar (todos los países)
    this.urlChart = this.sanitizer.bypassSecurityTrustResourceUrl(this.baseUrl);
  }

  // Función para actualizar la URL con el filtro dinámico
  actualizarDashboard() {
    // Verificar si el input está vacío o contiene "Todos" (insensible a mayúsculas)
    const valor = this.paisBusqueda?.trim().toLowerCase();
    
    if (valor && valor !== '' && valor !== 'todos') {
      // Si hay un país válido, aplicar filtro
      const filtro = { "pais": this.paisBusqueda };
      const filtroEncoded = encodeURIComponent(JSON.stringify(filtro));
      const urlFinal = `${this.baseUrl}&filter=${filtroEncoded}`;
      console.log("Filtrando por país:", this.paisBusqueda);
      this.urlChart = this.sanitizer.bypassSecurityTrustResourceUrl(urlFinal);
    } else {
      // Si está vacío o es "Todos", mostrar todos los países
      console.log("Mostrando todos los países");
      this.urlChart = this.sanitizer.bypassSecurityTrustResourceUrl(this.baseUrl);
    }
  }
}