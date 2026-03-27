import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrls: ['./productos.css']
})
export class Productos {
  // 1. Definimos la variable para el input y la URL segura
  baseUrl: "https://charts.mongodb.com/charts-taller-covid-izbijcu/embed/dashboards?id=0abf573c-b26a-479e-a26f-a0a110ea28e3&theme=light&autoRefresh=true&maxDataAge=14400&showTitleAndDesc=false&scalingWidth=fixed&scalingHeight=fixed" = "https://charts.mongodb.com/charts-taller-covid-izbijcu/embed/dashboards?id=0abf573c-b26a-479e-a26f-a0a110ea28e3&theme=light&autoRefresh=true&maxDataAge=14400&showTitleAndDesc=false&scalingWidth=fixed&scalingHeight=fixed";
  urlChart: SafeResourceUrl;
  paisBusqueda: any;

  // 2. Tu URL base de EMBED (ID de tu Dashboard taller-covid)

  // 3. El constructor recibe el servicio 'DomSanitizer'
  constructor(private sanitizer: DomSanitizer) {
    // Inicializamos el gráfico cargando la URL base al empezar
    this.urlChart = this.sanitizer.bypassSecurityTrustResourceUrl(this.baseUrl);
  }

  // 4. Función para actualizar la URL con el filtro dinámico
  actualizarDashboard() {
    // Creamos el filtro JSON para el campo 'pais'
    const filtro = { "pais": this.paisBusqueda };
    const filtroEncoded = encodeURIComponent(JSON.stringify(filtro));

    // Construimos la URL completa con parámetros de estilo y el filtro
    const urlFinal = `${this.baseUrl}&theme=light&autoRefresh=true&maxDataAge=14400&showTitleAndDesc=false&scalingWidth=fixed&scalingHeight=fixed&filter=${filtroEncoded}`;

    console.log("Actualizando dashboard a:", this.paisBusqueda);

    // Autorizamos la nueva URL generada
    this.urlChart = this.sanitizer.bypassSecurityTrustResourceUrl(urlFinal);
  }
}