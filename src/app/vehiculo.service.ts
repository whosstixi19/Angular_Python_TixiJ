import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Vehiculo{
  placa: string;
  propietario: string;
  marca: string;
  fabricacion: number;
  valor_comercial: number
  // impuesto: number;
}

@Injectable({
  providedIn: 'root'
})
export class GestionVehiculosService {
  private apiUrl = 'http://localhost:8000/api/vehiculos';

  constructor(private http: HttpClient) { }

  getVehiculos(): Observable<Vehiculo[]> {
    return this.http.get<Vehiculo[]>(this.apiUrl);
  }

  getVehiculo(placa: string): Observable<Vehiculo> {
    return this.http.get<Vehiculo >(`${this.apiUrl}/${placa}`);
  }

  createVehiculo(vehiculo : Vehiculo): Observable<Vehiculo> {
    return this.http.post<Vehiculo>(this.apiUrl, vehiculo);
  }

  updateVehiculo(vehiculo: Vehiculo): Observable<Vehiculo> {
    return this.http.put<Vehiculo>(this.apiUrl, vehiculo);
  }

  deleteVehiculo(placa: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${placa}`);
  }

}
