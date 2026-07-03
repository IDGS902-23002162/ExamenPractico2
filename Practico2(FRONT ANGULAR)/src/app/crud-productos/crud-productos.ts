import { Component, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IProducto } from '../interfaces/productos';
import { Producto } from '../services/producto';

@Component({
  selector: 'app-crud-productos',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './crud-productos.html',
  styleUrl: './crud-productos.css',
})
export class CrudProductos implements OnInit {
  listaProductos = signal<IProducto[]>([]);
  isResultLoaded = signal<boolean>(false);

  nombre: string = "";
  descripcion: string = "";
  precio: number = 0;
  categoria: string = "";
  imagenUrl: string = "";

  idProductoActual: number = 0;

  constructor(private _productoService: Producto) {}

  ngOnInit() {
    this.obtenerProductos();
  }

  obtenerProductos() {
    this._productoService.getList().subscribe({
      next: (data) => {
        this.listaProductos.set(data);
        this.isResultLoaded.set(true);
      },
      error: (e) => { console.log(e); }
    });
  }

  agregarProducto() {
    const request: IProducto = {
      id: 0,
      nombre: this.nombre,
      descripcion: this.descripcion,
      precio: this.precio,
      categoria: this.categoria,
      imagenUrl: this.imagenUrl
    };

    this._productoService.add(request).subscribe({
      next: (data) => {
        this.limpiarFormulario();
        this.obtenerProductos();
      },
      error: (e) => { console.log(e); }
    });
  }

  obtenerProducto(data: IProducto) {
    this.idProductoActual = data.id;
    this.nombre = data.nombre;
    this.descripcion = data.descripcion;
    this.precio = data.precio;
    this.categoria = data.categoria;
    this.imagenUrl = data.imagenUrl;
  }

  modificarProducto() {
    const request: IProducto = {
      id: this.idProductoActual,
      nombre: this.nombre,
      descripcion: this.descripcion,
      precio: this.precio,
      categoria: this.categoria,
      imagenUrl: this.imagenUrl
    };

    this._productoService.update(request).subscribe({
      next: (data) => {
        this.limpiarFormulario();
        this.obtenerProductos();
      },
      error: (e) => { console.log(e); }
    });
  }

  guardar() {
    if (this.idProductoActual === 0) {
      this.agregarProducto();
    } else {
      this.modificarProducto();
    }
  }

  eliminarProducto(producto: IProducto) {
    if (confirm(`¿Estás seguro de que deseas eliminar el producto "${producto.nombre}" del inventario?`)) {
      this._productoService.delete(producto.id).subscribe({
        next: (data) => {
          this.obtenerProductos();
        },
        error: (e) => { console.log(e); }
      });
    }
  }

  limpiarFormulario() {
    this.idProductoActual = 0;
    this.nombre = "";
    this.descripcion = "";
    this.precio = 0;
    this.categoria = "";
    this.imagenUrl = "";
  }
}
