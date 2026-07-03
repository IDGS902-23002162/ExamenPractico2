import { Injectable } from '@angular/core';
import { environment } from "../../environments/environment.development";
import { HttpClient } from "@angular/common/http";
import { Observable } from 'rxjs';
import { IProducto } from '../interfaces/productos';

@Injectable({
  providedIn: 'root',
})
export class Producto {
  private endPoint: string = environment.endPoint;
  private apiUrl: string = this.endPoint + "api/Productoes/";

  constructor(private http: HttpClient){}

  getList(): Observable<IProducto[]> {
    return this.http.get<IProducto[]>(this.apiUrl);
  }

  add(request: IProducto): Observable<IProducto> {
    return this.http.post<IProducto>(this.apiUrl, request);
  }

  update(request: IProducto): Observable<void>{
    return this.http.put<void>(`${this.apiUrl}${request.id}`, request);
  }

  delete(id: number): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}${id}`);
  }
}
