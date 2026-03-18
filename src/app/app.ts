import { Component, inject, signal } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';
import { Usuarios } from '../../public/js/data';
import { Usuario } from './models/usuario';
import { MatDialog } from '@angular/material/dialog';
import { ViewUsuario } from "./view-usuario/view-usuario";

@Component({
  selector: 'app-root',
  imports: [MatButtonModule, MatDividerModule, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  usuarios: Usuario[] = Usuarios;

  constructor(private dialog: MatDialog) {}

  verDetalles(usuario: Usuario) {
  this.dialog.open(ViewUsuario, {
    width: '400px',
    data: usuario,
    disableClose: true
  });
}
}
