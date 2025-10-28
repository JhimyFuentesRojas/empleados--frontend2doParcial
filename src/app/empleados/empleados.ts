import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmpleadoService, Empleado } from '../services/empleado';

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './empleados.html',
  styleUrl: './empleados.css'
})
export class EmpleadosComponent implements OnInit {
  empleados: Empleado[] = [];
  nuevoEmpleado: Empleado = {
    nombre: '',
    apellido: '',
    correo: '',
    salario: 0
  };

  loading = false;
  mensaje = '';
  mensajeTipo: 'success' | 'error' = 'success';
  mostrarMensaje = false;

  constructor(private empleadoService: EmpleadoService) { }

  ngOnInit(): void {
    this.cargarEmpleados();
  }

  cargarEmpleados(): void {
    this.loading = true;
    this.empleadoService.getEmpleados().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.empleados = response.data;
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar empleados:', error);
        this.mostrarAlerta('Error al cargar empleados', 'error');
        this.loading = false;
      }
    });
  }

  agregarEmpleado(): void {
    if (!this.validarFormulario()) {
      return;
    }

    this.loading = true;
    this.empleadoService.createEmpleado(this.nuevoEmpleado).subscribe({
      next: (response) => {
        if (response.success) {
          this.mostrarAlerta('Empleado creado exitosamente', 'success');
          this.limpiarFormulario();
          this.cargarEmpleados();
        }
      },
      error: (error) => {
        console.error('Error al crear empleado:', error);
        let mensajeError = 'Error al crear empleado';

        if (error.error?.errors) {
          const errores = Object.values(error.error.errors).flat();
          mensajeError = errores.join(', ');
        } else if (error.error?.message) {
          mensajeError = error.error.message;
        }

        this.mostrarAlerta(mensajeError, 'error');
        this.loading = false;
      }
    });
  }

  validarFormulario(): boolean {
    if (!this.nuevoEmpleado.nombre.trim()) {
      this.mostrarAlerta('El nombre es obligatorio', 'error');
      return false;
    }
    if (!this.nuevoEmpleado.apellido.trim()) {
      this.mostrarAlerta('El apellido es obligatorio', 'error');
      return false;
    }
    if (!this.nuevoEmpleado.correo.trim()) {
      this.mostrarAlerta('El correo es obligatorio', 'error');
      return false;
    }
    if (!this.validarEmail(this.nuevoEmpleado.correo)) {
      this.mostrarAlerta('El correo no es válido', 'error');
      return false;
    }
    if (this.nuevoEmpleado.salario <= 0) {
      this.mostrarAlerta('El salario debe ser mayor a 0', 'error');
      return false;
    }
    return true;
  }

  validarEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  limpiarFormulario(): void {
    this.nuevoEmpleado = {
      nombre: '',
      apellido: '',
      correo: '',
      salario: 0
    };
  }

  mostrarAlerta(mensaje: string, tipo: 'success' | 'error'): void {
    this.mensaje = mensaje;
    this.mensajeTipo = tipo;
    this.mostrarMensaje = true;

    setTimeout(() => {
      this.mostrarMensaje = false;
    }, 4000);
  }
}