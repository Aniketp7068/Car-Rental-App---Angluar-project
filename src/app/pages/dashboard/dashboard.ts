import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadCounts();
  }
  totalCustomers = 0;
  availableCars = 0;
  totalBookings = 0;
  bookingStatus = '';
  totalBookingName = ''
  loadCounts() {
    this.http
      .get<any[]>(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCustomers'
      )
      .subscribe({
        next: (response: any) => {
          this.totalCustomers = response.data.length;
        },
      });

    this.http
      .get<any[]>(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCars'
      )
      .subscribe({
        next: (Response: any) => {
          this.availableCars = Response.data.length;
        },
      });

    this.http
      .get<any[]>(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/geAllBookings'
      )
      .subscribe({
        next: (response: any) => {
          this.totalBookings = response.data.length;
          this.bookingStatus = response.result;
          this.totalBookingName = response.data.brand

        },
      });
  }
}
