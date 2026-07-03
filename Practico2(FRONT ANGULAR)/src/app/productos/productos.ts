import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IProducto } from '../interfaces/productos';
import { Producto } from '../services/producto';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class ProductoComponent {
  listaProductos = signal<IProducto[]>([]);
  isResultLoaded = signal<boolean>(false);
  categoriaSeleccionada = signal<string>('');
  terminoBusqueda = signal<string>('');

  productosFiltrados = computed(() => {
    let filtrados = this.listaProductos();
    const categoria = this.categoriaSeleccionada();
    const busqueda = this.terminoBusqueda();

    if (categoria !== '') {
      filtrados = filtrados.filter(p => p.categoria === categoria);
    }

    if (busqueda !== '') {
      filtrados = filtrados.filter(p =>
        p.nombre.toLowerCase().includes(busqueda)
      );
    }

    return filtrados;
  });

  constructor(private _productoService: Producto) {
    this.obtenerProductos();
  }

  obtenerProductos() {
    this._productoService.getList().subscribe({
      next: (data) => {
        this.listaProductos.set(data);
        this.isResultLoaded.set(true);
      },
      error: (e) => {
        console.log(e);
      }
    });
  }

  onSearchChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.terminoBusqueda.set(inputElement.value.toLowerCase());
  }

  filtrarPorCategoria(categoria: string) {
    if (this.categoriaSeleccionada() === categoria) {
      this.categoriaSeleccionada.set('');
    } else {
      this.categoriaSeleccionada.set(categoria);
    }
  }
}
