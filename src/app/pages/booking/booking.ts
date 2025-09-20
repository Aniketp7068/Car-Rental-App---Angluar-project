import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { APIResponse } from '../../model/car';
import { Service } from '../../services/service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './booking.html',
  styleUrl: './booking.css',
})
export class Booking implements OnInit {
  BookingList: any[] = [];
  carList: any[] = [];
  bookingForm: FormGroup = new FormGroup({
    customerName: new FormControl(''),
    customerCity: new FormControl(''),
    mobileNo: new FormControl(''),
    email: new FormControl(''),
    bookingId: new FormControl(0),
    carId: new FormControl(0),
    bookingDate: new FormControl(''),
    discount: new FormControl(0),
    totalBillAmount: new FormControl(0),
  });
  ngOnInit(): void {
    this.getBooking();
    this.getCars();
  }

  http = inject(HttpClient);
  serviceCom = inject(Service);

  getBooking() {
    this.serviceCom.getAllBooking().subscribe({
      next: (response: APIResponse) => {
        console.log('BookingList:', response.data);
        this.BookingList = response.data;
      },
      error: (error) => {
        alert(error.error);
      },
    });
  }
  getCars() {
    this.serviceCom.getAllCar().subscribe({
      next: (response: APIResponse) => {
        this.carList = response.data;
      },
      error: (error) => {
        alert(error.error);
      },
    });
  }
  onSaveBooking() {
    const formValue = this.bookingForm.value;
    this.serviceCom.saveBookingCustomer(formValue).subscribe({
      next: (response: APIResponse) => {
        if (response.result == true) {
          alert('Booking Done');
          this.getBooking();
          this.bookingForm.reset();
        } else {
          alert(response.message);
        }
      },
      error: (error) => {
        alert(error.message);
      },
    });
  }
}
