import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Empleado {
  id?: number;
  nombre: string;
  apellido: string;
  correo: string;
  salario: number;
  created_at?: string;
  updated_at?: string;
}

export interface ApiResponse {
  success: boolean;
  data?: Empleado[];
  message?: string;
  errors?: any;
}

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {
  private apiUrl = 'http://localhost:8000/api/empleados';

  constructor(private http: HttpClient) { }

  getEmpleados(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.apiUrl);
  }

  createEmpleado(empleado: Empleado): Observable<ApiResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post<ApiResponse>(this.apiUrl, empleado, { headers });
  }
}