import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IProducto } from '../interfaces/productos';
import { Producto } from '../services/producto';

@Component({
  selector: 'app-landing',
  imports: [RouterLink],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing implements OnInit{

  listaProductos = signal<IProducto[]>([]);

  constructor(private _productoService: Producto) {}

  ngOnInit() {
    this.obtenerProductos();
  }

  obtenerProductos() {
    this._productoService.getList().subscribe({
      next: (data) => {
        this.listaProductos.set(data);
      },
      error: (e) => {
        console.log(e);
      }
    });
  }

}
