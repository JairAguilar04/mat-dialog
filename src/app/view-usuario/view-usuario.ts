import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogContent, MatDialogActions, MatDialogModule } from '@angular/material/dialog';
import { Usuario } from '../models/usuario';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-view-usuario',
  imports: [MatDialogContent, MatDialogActions, MatDialogModule, MatButtonModule, MatDividerModule, MatIconModule],
  templateUrl: './view-usuario.html',
  styleUrl: './view-usuario.css',
})
export class ViewUsuario {
  
  constructor(
    @Inject(MAT_DIALOG_DATA) public usuario: Usuario,
  ) {}
}
