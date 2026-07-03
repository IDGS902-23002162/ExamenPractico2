import { Routes } from '@angular/router';
// Asegúrate de importar correctamente tus componentes según donde los hayas creado
import { Landing } from './landing/landing';
import { ProductoComponent } from './productos/productos';
import { CrudProductos} from './crud-productos/crud-productos';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: 'inicio',
    component: Landing
  },
  {
    path: 'catalogo',
    component: ProductoComponent
  },
  {
    path: 'productos',
    component: CrudProductos
  },
  {
    path: '**',
    redirectTo: 'inicio',
    pathMatch: 'full'
  }
];
