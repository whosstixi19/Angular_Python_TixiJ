import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { GestionVehiculosService, Vehiculo } from './vehiculo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {
  vehiculos: Vehiculo[] = [];
  vehiculoForm: FormGroup;
  editingPlaca: string | null = null;


  constructor(

    private vehiculoService: GestionVehiculosService,
    private fb: FormBuilder
  ) {

    this.vehiculoForm= this.fb.group({
      placa:['', Validators.required],
      propietario:['', Validators.required],
      marca:['', Validators.required],
      fabricacion:['', Validators.required],
      valor_comercial:['', Validators.required],
      impuesto:['']
    })
  }

  ngOnInit(): void {
    this.loadVehiculos();
  }

  loadVehiculos(): void {
    this.vehiculoService.getVehiculos().subscribe((data: Vehiculo[]) => {
      this.vehiculos = data;
    });
  }

  onSubmit(): void{
    if(this.vehiculoForm.valid){
      if(this.editingPlaca){
        const vehiculo: Vehiculo={
          placa: this.editingPlaca,
          propietario: this.vehiculoForm.value.propietario,
          marca: this.vehiculoForm.value.marca,
          fabricacion: this.vehiculoForm.value.fabricacion,
          valor_comercial: this.vehiculoForm.value.valor_comercial
          // impuesto: this.vehiculoForm.value.impuesto

        };
        this.vehiculoService.updateVehiculo(vehiculo).subscribe(()=>{
          this.loadVehiculos();
          this.resetForm();
        });
      } else {
        this.vehiculoService.createVehiculo(this.vehiculoForm.value).subscribe(()=>{
          this.loadVehiculos();
          this.resetForm();
        });
      }
    }
  }

  editVehiculo(vehiculo: Vehiculo): void {
    this.editingPlaca = vehiculo.placa;
    this.vehiculoForm.setValue({
      placa: vehiculo.placa,
      propietario: vehiculo.propietario,
      marca: vehiculo.marca,
      fabricacion: vehiculo.fabricacion,
      valor_comercial: vehiculo.valor_comercial
      // impuesto: vehiculo.impuesto
    });
    this.vehiculoForm.get('placa')?.disable(); 
  }

  deleteVehiculo(placa: string): void {
    this.vehiculoService.deleteVehiculo(placa).subscribe(() => {
      this.loadVehiculos();
    });
  }

  resetForm(): void {
    this.vehiculoForm.reset();
    this.vehiculoForm.get('placa')?.enable();
    this.editingPlaca = null;
  }
}
