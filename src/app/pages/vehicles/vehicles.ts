import { Component, inject, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Service } from '../../services/service';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { APIResponse, CarModel } from '../../model/car';

@Component({
  selector: 'app-vehicles',
  imports: [FormsModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.css',
})
export class Vehicles implements OnInit {
  newCarObj: CarModel;
  vehicles: CarModel[] = [];

  constructor() {
    this.newCarObj = new CarModel();
  }

  ngOnInit(): void {
    this.getAllCars();
  }
  http = inject(HttpClient);
  onSaveVehicle() {
    this.http
      .post<APIResponse>(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCar',
        this.newCarObj
      )
      .subscribe({
        next: (response: APIResponse) => {
          if (response.result === true) {
            alert('Car is successfully regrester');
            this.getAllCars();
          }
        },
        error: (error) => {
          alert(error.message);
        },
      });
  }
  getAllCars() {
    this.http
      .get<APIResponse>(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCars'
      )
      .subscribe({
        next: (response: APIResponse) => {
          this.vehicles = response.data;
        },
        error: (error) => {
          alert(error.message);
        },
      });
  }
  onUpdate(data: CarModel) {
    this.newCarObj = data;
    this.http.put(
      'https://freeapi.miniprojectideas.com/api/CarRentalApp/UpdateCar',
      this.newCarObj
    );
  }
  onUpdateVehicle() {
    this.http
      .put<APIResponse>(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/UpdateCar',
        this.newCarObj
      )
      .subscribe({
        next: (response: APIResponse) => {
          alert('Car updated successfully');
          this.getAllCars();
          this.newCarObj = new CarModel();
        },
        error: (error) => {
          alert(error.message);
        },
      });
  }
  onDelete(data: number) {
    const isDelete = confirm('are you sure to delete');
    if (isDelete) {
      this.http
        .delete<APIResponse>(
          `https://freeapi.miniprojectideas.com/api/CarRentalApp/DeleteCarbyCarId?carid=${data}`
        )
        .subscribe({
          next: (response: APIResponse) => {
            alert('API is Deleted');
            this.getAllCars();
          },
          error: (error) => {
            alert(error.message);
          },
        });
    }
  }
}
