import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Api } from '../service/api';

@Component({
  selector: 'app-visitas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './visitas.html',
  styleUrls: ['./visitas.css']
})
export class Visitas implements OnInit {
  data: any[] = [];
  loading = false;
  error: string | null = null;

  constructor(private apiservice: Api) {}

  ngOnInit(): void {
    this.llenarVisitas();
  }

  llenarVisitas(): void {
    this.loading = true;
    this.error = null;
    this.apiservice.getVisitas().subscribe({
      next: (resp: any) => {
        // API puede devolver un objeto paginado { results: [...] } o directamente un array
        this.data = Array.isArray(resp) ? resp : (resp.results ?? []);
        this.loading = false;
      },
      error: (err) => {
        this.error = 'No se pudieron cargar las visitas.';
        this.loading = false;
      }
    });

  }

}
