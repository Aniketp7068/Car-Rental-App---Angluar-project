import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Service } from '../../services/service';
import { APIResponse } from '../../model/car';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer',
  imports: [ReactiveFormsModule],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer implements OnInit {
  constructor(private http: HttpClient) {}
  customerServices = inject(Service);
  customerList: any[] = [];
  ngOnInit(): void {
    this.getCustomer();
  }
  customerForm: FormGroup = new FormGroup({
    customerId: new FormControl(0),
    customerName: new FormControl(''),
    customerCity: new FormControl(''),
    mobileNo: new FormControl(''),
    email: new FormControl(''),
  });

  getCustomer() {
    this.http
      .get<APIResponse>(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCustomers'
      )
      .subscribe({
        next: (Response: APIResponse) => {
          this.customerList = Response.data;
        },
        error: (error) => {
          alert(error.message);
        },
      });
  }
  onCustomerSave() {
    const customerValue = this.customerForm.value;
    this.http
      .post<APIResponse>(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCustomer',
        customerValue
      )
      .subscribe({
        next: (response: APIResponse) => {
          alert('Customer Create Successfully');
          this.getCustomer();
        },
        error: (error) => {
          alert(error.message);
        },
      });
  }
  onDeleteCustomer(id: number) {
    const isDelete = confirm('Are you sure to delete');
    if (isDelete) {
      this.http
        .delete<APIResponse>(
          'https://freeapi.miniprojectideas.com/api/CarRentalApp/DeletCustomerById?id=' +
            id
        )
        .subscribe({
          next: (response: APIResponse) => {
            alert('Customer was deleted');
            this.getCustomer();
          },
          error: (error) => {
            alert(error.message);
          },
        });
    }
  }
  onEditCustomer(data: any) {
    this.customerForm.patchValue(data);
  }
  onCustomerUpdate() {
    this.http
      .put<APIResponse>(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/UpdateCustomer',
        this.customerForm.value
      )
      .subscribe({
        next: (response: APIResponse) => {
          alert('Customer is Updated');
          this.customerForm.reset();
          this.getCustomer();
        },
        error: (error) => {
          alert(error.message);
        },
      });
  }
}
