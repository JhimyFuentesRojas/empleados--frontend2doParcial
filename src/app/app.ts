import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmpleadosComponent } from './empleados/empleados';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, EmpleadosComponent], // ✅ agregado RouterOutlet
  templateUrl: './app.html',
  styleUrls: ['./app.css'] // ✅ corregido plural
})
export class App {
  title = 'empleados-frontend';
}
