import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { APIResponse } from '../model/car';

@Injectable({
  providedIn: 'root',
})
export class Service {
  constructor(private http: HttpClient) {}
  getAllBooking() {
    return this.http.get<APIResponse>(
      'https://freeapi.miniprojectideas.com/api/CarRentalApp/geAllBookings'
    );
  }
  getAllCar() {
    return this.http.get<APIResponse>(
      'https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCars'
    );
  }
  saveBookingCustomer(obj: any) {
    return this.http.post<APIResponse>(
      'https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewBooking',
      obj
    );
  }


}
